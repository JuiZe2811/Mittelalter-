import * as THREE from 'three';
import type { Player } from '../player/Player';
import type { InputState } from '../player/Input';
import type { Viewmodel } from './Viewmodel';
import type { Effects } from '../effects/Effects';
import type { LightPool } from '../render/Lighting';
import type { Ballistics, HitZone } from '../combat/Ballistics';
import type { EnemyManager } from '../enemies/EnemyManager';
import type { Enemy } from '../enemies/Enemy';
import { WEAPONS, WEAPON_IDS, type WeaponDef, type WeaponId } from './WeaponDefs';
import { Save } from '../systems/SaveSystem';
import { Surf, type SurfId } from '../arena/Collision';
import { clamp, damp, lerp, smoothstep, coneSpread, rnd, DEG } from '../core/math';

type WState = 'ready' | 'reload' | 'cycle' | 'draw' | 'holster' | 'shellStart' | 'shell' | 'shellEnd';

export interface HitInfo {
  /** Mindestens ein Treffer in diesem Schuss */
  zone: HitZone;
  killed: boolean;
  headshot: boolean;
  damage: number;
  enemy: Enemy;
  dist: number;
  weapon: WeaponId;
}

/** Zoomfaktoren der Visiere für das Sturmgewehr. */
// Moderates Heranzoomen: die Umgebung bleibt gut sichtbar
const OPTIC_FOV: Record<string, number> = { iron: 0.9, reddot: 0.87, holo: 0.85, acog: 0.6 };

export interface Ammo { mag: number; reserve: number }

const _o = new THREE.Vector3(), _d = new THREE.Vector3(), _fwd = new THREE.Vector3(), _right = new THREE.Vector3(), _up = new THREE.Vector3();
const _m = new THREE.Vector3(), _e = new THREE.Vector3(), _end = new THREE.Vector3(), _q = new THREE.Quaternion();

/**
 * Waffenlogik: Feuern, Munition, Nachladen, Wechsel, Streuung, Rückstoß, Treffer.
 * Die Munition kann nie negativ werden; jeder Zustandswechsel stellt Konsistenz sicher.
 */
export class WeaponSystem {
  current: WeaponId = 'ar';
  readonly ammo: Record<WeaponId, Ammo> = { ar: { mag: 30, reserve: 180 }, sg: { mag: 8, reserve: 48 }, sr: { mag: 5, reserve: 30 } };
  private st: WState = 'draw';
  private stT = 0; private stDur = 0.5;
  private fireCd = 0;
  private heat = 0;
  private prevFire = false;
  /** Schüsse der laufenden Salve (für das Rückstoßmuster) und Zeit seit dem letzten Schuss */
  private burstN = 0; private sinceShot = 9;
  private shotCount = 0;
  private pending: WeaponId | null = null;
  private last: WeaponId = 'sr';
  private shellInserted = false;
  private pendingCasing = false;
  private noiseT = 0;
  private adsT = 0;
  adsAmount = 0;
  private optic = 'reddot';
  private enabled = true;
  /** Fadenkreuz-Streuung für die HUD-Anzeige (Grad) */
  spreadDeg = 1;
  /** Sniper-Zielfernrohr aktiv (Overlay zeigen, Waffenmodell ausblenden) */
  scopeAmount = 0;
  /** Zielhilfe: Fadenkreuz liegt über einem Gegner */
  overEnemy = false;
  /** Wird dieses Frame geschossen (Taste, kurzer Tipp oder Auto-Feuer)? */
  firingNow = false;
  private overT = 0;

  // Sitzungsstatistik
  readonly stats = { shots: 0, hits: 0, headshots: 0, kills: 0, damage: 0, longestKill: 0 };

  // Rückmeldungen
  onShot: ((id: WeaponId, def: WeaponDef, origin: THREE.Vector3) => void) | null = null;
  onDry: ((id: WeaponId) => void) | null = null;
  onViewEvent: ((name: string, id: WeaponId) => void) | null = null;
  onHit: ((h: HitInfo) => void) | null = null;
  onImpact: ((surf: SurfId, x: number, y: number, z: number) => void) | null = null;
  onSwitch: ((id: WeaponId) => void) | null = null;
  onReloadStart: ((id: WeaponId) => void) | null = null;
  onKill: ((h: HitInfo) => void) | null = null;

  constructor(
    private player: Player,
    private input: InputState,
    private vm: Viewmodel,
    private fx: Effects,
    private lights: LightPool,
    private ballistics: Ballistics,
    private enemies: EnemyManager,
    private camera: THREE.PerspectiveCamera,
  ) {
    vm.onEvent = (name, id) => this.handleViewEvent(name, id);
    this.reset();
  }

  get def(): WeaponDef { return WEAPONS[this.cur]; }
  private get cur(): WeaponId { return this.current; }
  get state(): string { return this.st; }
  get isReloading(): boolean { return this.st === 'reload' || this.st === 'shellStart' || this.st === 'shell' || this.st === 'shellEnd'; }
  get reloadProgress(): number { return this.isReloading ? clamp(this.stT / Math.max(0.01, this.stDur), 0, 1) : 0; }
  get mag(): number { return this.ammo[this.current].mag; }
  get reserve(): number { return this.ammo[this.current].reserve; }
  get scoped(): boolean { return this.def.scope && this.scopeAmount > 0.5; }

  setOptic(optic: string): void { this.optic = optic; }
  setEnabled(on: boolean): void { this.enabled = on; }

  /** Neustart: volle Munition, Gewehr in der Hand. */
  reset(): void {
    for (const id of WEAPON_IDS) { const d = WEAPONS[id]; this.ammo[id].mag = d.mag; this.ammo[id].reserve = d.reserve; }
    this.current = 'ar'; this.last = 'sr'; this.pending = null;
    this.fireCd = 0; this.heat = 0; this.prevFire = false; this.burstN = 0; this.shotCount = 0; this.adsAmount = 0; this.scopeAmount = 0;
    this.pendingCasing = false; this.noiseT = 0;
    this.vm.equip('ar');
    this.beginDraw();
    this.stats.shots = this.stats.hits = this.stats.headshots = this.stats.kills = this.stats.damage = this.stats.longestKill = 0;
  }

  /** Munition aufnehmen (Anteil der Reserve). Gibt zurück, ob etwas aufgenommen wurde. */
  addAmmo(fraction: number): boolean {
    let any = false;
    for (const id of WEAPON_IDS) {
      const d = WEAPONS[id], a = this.ammo[id];
      const cap = Math.round(d.reserve * 1.5);
      const add = Math.max(1, Math.round(d.reserve * fraction));
      const before = a.reserve;
      a.reserve = Math.min(cap, a.reserve + add);
      if (a.reserve > before) any = true;
    }
    return any;
  }

  /** Gesamtanteil der Munition (für Nachschub-Entscheidungen) */
  ammoFraction(): number {
    let f = 0;
    for (const id of WEAPON_IDS) { const d = WEAPONS[id]; f += (this.ammo[id].reserve + this.ammo[id].mag) / (d.reserve + d.mag); }
    return f / WEAPON_IDS.length;
  }

  private beginDraw(): void {
    const d = this.def;
    this.st = 'draw'; this.stT = 0; this.stDur = d.drawTime;
    this.vm.play('draw', d.drawTime);
  }

  private handleViewEvent(name: string, id: WeaponId): void {
    this.onViewEvent?.(name, id);
    // Hülsen werden beim Repetieren ausgeworfen
    if ((name === 'pumpBack' || name === 'boltBack') && this.pendingCasing) {
      this.pendingCasing = false;
      this.ejectCasing(id === 'sg' ? 'shell' : 'sniper');
    }
  }

  private ejectCasing(kind: 'rifle' | 'shell' | 'sniper'): void {
    const g = this.vm.gun;
    this.vm.worldPoint(g.eject, this.camera, _m);
    this.camera.matrixWorld.extractBasis(_right, _up, _fwd);
    this.fx.casing(kind, _m, _right, _up);
  }

  /* ───────────────────────── Hauptschleife ───────────────────────── */
  update(dt: number): void {
    const p = this.player, inp = this.input, d = this.def;
    if (!this.enabled || !p.alive) {
      this.prevFire = inp.fire; this.firingNow = false;
      this.adsAmount = damp(this.adsAmount, 0, 12, dt);
      this.scopeAmount = damp(this.scopeAmount, 0, 14, dt);
      this.applyCamera();
      return;
    }
    this.fireCd -= dt;
    this.noiseT -= dt;
    this.sinceShot += dt;
    if (this.sinceShot > 0.4) this.burstN = 0;
    this.heat = Math.max(0, this.heat - dt * (d.id === 'ar' ? 4.2 : 3));
    this.stT += dt;

    // ── Eingaben: Wechsel / Nachladen
    let want: WeaponId | null = null;
    if (inp.switchTo >= 0 && inp.switchTo < WEAPON_IDS.length) want = WEAPON_IDS[inp.switchTo];
    else if (inp.switchDir !== 0) {
      const i = WEAPON_IDS.indexOf(this.current);
      want = WEAPON_IDS[(i + inp.switchDir + WEAPON_IDS.length) % WEAPON_IDS.length];
    } else if (inp.consume('lastWeapon')) want = this.last;
    if (want && want !== this.current && this.st !== 'holster' && this.st !== 'draw') this.startSwitch(want);
    if (inp.consume('reload')) this.tryReload();

    // ── Zustandsmaschine
    this.advanceState(dt);

    // ── Zielen
    const canAds = (this.st === 'ready' || this.st === 'cycle' && d.id !== 'sr') && !p.sprinting;
    const adsWant = inp.ads && canAds;
    this.adsT = adsWant ? 1 : 0;
    const rate = 1 / Math.max(0.08, d.adsTime);
    this.adsAmount = clamp(this.adsAmount + (this.adsT > 0.5 ? rate : -rate * 1.3) * dt, 0, 1);
    this.scopeAmount = d.scope ? smoothstep(0.78, 0.97, this.adsAmount) : 0;

    // ── Feuern
    // Auto-Feuer (Touch, optional): beim Zielen auf einen Gegner automatisch schießen (nicht beim Scharfschützengewehr)
    const autoF = inp.touchActive && Save.settings.autoFire && this.current !== 'sr' && this.adsAmount > 0.55 && this.overEnemy;
    // Ein sehr kurzer Tipp (Drücken + Loslassen zwischen zwei Frames) zählt trotzdem als Schuss
    const tap = inp.consume('fireTap');
    const firing = inp.fire || tap || autoF;
    this.firingNow = firing;
    const fireEdge = firing && !this.prevFire;
    this.prevFire = firing;
    if (firing) {
      // Schrotflinte unterbricht das Nachladen
      if (this.current === 'sg' && (this.st === 'shell' || this.st === 'shellEnd') && this.ammo.sg.mag > 0) { this.st = 'ready'; this.vm.stopAnim(); }
      const ready = this.st === 'ready' && this.fireCd <= 0 && !p.sprinting;
      if (ready && (d.auto || fireEdge)) {
        if (this.ammo[this.current].mag > 0) this.fireShot();
        else if (fireEdge) { this.onDry?.(this.current); this.fireCd = 0.25; if (!this.tryReload()) { /* keine Munition */ } }
        else if (d.auto) { this.fireCd = 0.2; this.tryReload(); }
      }
    }
    // Leeres Magazin: automatisch nachladen (Reserve vorhanden), sobald nichts anderes läuft
    if (this.st === 'ready' && this.ammo[this.current].mag === 0 && this.ammo[this.current].reserve > 0 && this.fireCd <= 0 && !firing) this.tryReload();

    this.applyCamera();
    this.aimTarget(dt);
    this.updateSpread();
  }

  private applyCamera(): void {
    const p = this.player, d = this.def;
    const optFov = this.current === 'ar' ? (OPTIC_FOV[this.optic] ?? d.adsFov) : d.adsFov;
    const a = this.adsAmount;
    const e = a * a * (3 - 2 * a);
    p.adsAmount = a;
    p.fovScale = lerp(1, optFov, e);
    p.sensScale = lerp(1, Save.settings.adsSens * (0.35 + 0.65 * optFov), e);
    if (this.overEnemy && this.input.touchActive && Save.settings.aimAssist) p.sensScale *= 0.7;
  }

  /* ───────────────────────── Zustände ───────────────────────── */
  private advanceState(dt: number): void {
    const d = this.def;
    void dt;
    switch (this.st) {
      case 'draw':
        if (this.stT >= this.stDur) this.st = 'ready';
        break;
      case 'holster':
        if (this.stT >= this.stDur && this.pending) {
          this.last = this.current;
          this.current = this.pending; this.pending = null;
          this.vm.equip(this.current);
          this.adsAmount = 0;
          this.fireCd = 0.05;
          this.onSwitch?.(this.current);
          this.beginDraw();
        }
        break;
      case 'cycle':
        if (this.stT >= this.stDur) this.st = 'ready';
        break;
      case 'reload':
        if (this.stT >= this.stDur) { this.completeReload(); this.st = 'ready'; }
        break;
      case 'shellStart':
        if (this.stT >= this.stDur) this.nextShellOrEnd();
        break;
      case 'shell': {
        const a = this.ammo.sg;
        if (!this.shellInserted && this.stT >= this.stDur * 0.64) {
          this.shellInserted = true;
          if (a.reserve > 0 && a.mag < d.mag) { a.mag++; a.reserve--; }
        }
        if (this.stT >= this.stDur) this.nextShellOrEnd();
        break;
      }
      case 'shellEnd':
        if (this.stT >= this.stDur) this.st = 'ready';
        break;
      default: break;
    }
  }

  private nextShellOrEnd(): void {
    const a = this.ammo.sg, d = WEAPONS.sg;
    if (a.mag < d.mag && a.reserve > 0) {
      this.st = 'shell'; this.stT = 0; this.stDur = d.shell!.per; this.shellInserted = false;
      this.vm.play('shell', this.stDur);
    } else {
      this.st = 'shellEnd'; this.stT = 0; this.stDur = d.shell!.end;
      this.vm.play('shellEnd', this.stDur);
    }
  }

  private startSwitch(id: WeaponId): void {
    // laufendes Nachladen wird abgebrochen (Munition bleibt unverändert)
    this.pending = id;
    this.st = 'holster'; this.stT = 0; this.stDur = 0.2;
    this.vm.play('holster', 0.2);
    this.pendingCasing = false;
  }

  tryReload(): boolean {
    const d = this.def, a = this.ammo[this.current];
    if (this.st !== 'ready' && !(this.st === 'cycle' && d.id !== 'sg' && false)) return false;
    if (a.mag >= d.mag || a.reserve <= 0) return false;
    this.onReloadStart?.(this.current);
    if (d.shell) {
      this.st = 'shellStart'; this.stT = 0; this.stDur = d.shell.start;
      this.vm.play('shellStart', this.stDur);
      return true;
    }
    const empty = a.mag === 0;
    this.st = 'reload'; this.stT = 0; this.stDur = empty ? d.reloadEmptyTime : d.reloadTime;
    this.vm.play(empty ? 'reloadEmpty' : 'reload', this.stDur);
    return true;
  }

  private completeReload(): void {
    const d = this.def, a = this.ammo[this.current];
    const need = d.mag - a.mag;
    const take = Math.max(0, Math.min(need, a.reserve));
    a.mag += take; a.reserve -= take;
  }

  /* ───────────────────────── Schuss ───────────────────────── */
  private currentSpreadDeg(): number {
    const p = this.player, d = this.def;
    const ads = this.adsAmount;
    let s = lerp(d.hipSpread, d.adsSpread, ads * ads * (3 - 2 * ads));
    const move = clamp(p.speed / 4.3, 0, 1.6);
    s += d.moveSpread * move * (1 - ads * 0.7);
    s += this.heat * d.perShotSpread * 6 * (1 - ads * 0.5);
    if (!p.onGround) s += d.moveSpread * 2.2;
    if (p.crouch > 0.5) s *= 0.75;
    return s;
  }

  private updateSpread(): void { this.spreadDeg = this.currentSpreadDeg(); }

  private fireShot(): void {
    const d = this.def, a = this.ammo[this.current], p = this.player;
    a.mag = Math.max(0, a.mag - 1);
    this.shotCount++;
    this.stats.shots++;
    this.fireCd = 60 / d.rpm;
    const spreadDeg = this.currentSpreadDeg();
    this.heat = Math.min(1.6, this.heat + 1);
    this.camera.updateMatrixWorld(true);
    this.camera.getWorldPosition(_o);
    this.camera.matrixWorld.extractBasis(_right, _up, _fwd);
    _fwd.negate(); // Blickrichtung (-Z der Kamera)
    // Mündung im Weltraum (für Tracer/Licht/Rauch)
    this.vm.worldPoint(this.vm.gun.muzzle, this.camera, _m);

    let bestHit: HitInfo | null = null;
    let anyHit = false, killedAny = false, totalDmg = 0;
    let farT = 0;
    const maxT = d.range[1] * 1.5;
    const pellets = d.pellets;
    for (let i = 0; i < pellets; i++) {
      coneSpread(_d, _fwd, spreadDeg * DEG, d.pellets > 1 ? 0.62 : 1.15);
      this.assist(_d);
      const r = this.ballistics.trace(_o.x, _o.y, _o.z, _d.x, _d.y, _d.z, maxT, 'enemies', d.damage);
      farT = Math.max(farT, r.t);
      _end.set(_o.x + _d.x * r.t, _o.y + _d.y * r.t, _o.z + _d.z * r.t);
      if (r.kind === 'enemy' && r.enemy) {
        const fall = lerp(1, d.farMul, smoothstep(d.range[0], d.range[1], r.t));
        const zm = r.zone === 'head' ? d.headMul : r.zone === 'limb' ? d.limbMul : 1;
        const dmg = d.damage * fall * zm;
        const e = r.enemy;
        const wasAlive = e.alive;
        const died = this.enemies.damageEnemy(e, dmg, r.zone, _d.x, _d.z);
        if (wasAlive) {
          anyHit = true; totalDmg += dmg;
          this.fx.blood(r.x, r.y, r.z, _d.x, _d.y, _d.z, r.zone === 'head' ? 1.6 : d.pellets > 1 ? 0.5 : 1, r.zone === 'head');
          const info: HitInfo = { zone: r.zone, killed: died, headshot: r.zone === 'head', damage: dmg, enemy: e, dist: r.t, weapon: d.id };
          if (!bestHit || (info.killed && !bestHit.killed) || (info.headshot && !bestHit.headshot && !bestHit.killed)) bestHit = info;
          if (died) { killedAny = true; this.stats.kills++; this.stats.longestKill = Math.max(this.stats.longestKill, r.t); }
        }
      } else if (r.kind === 'world') {
        this.fx.impact({ x: r.x, y: r.y, z: r.z, nx: r.nx, ny: r.ny, nz: r.nz, surf: r.surf }, _d.x, _d.y, _d.z, d.pellets > 1 ? 0.6 : 1);
        if (i === 0 || d.pellets === 1) this.onImpact?.(r.surf, r.x, r.y, r.z);
      } else if (r.glass > 0) {
        this.onImpact?.(Surf.Glass, r.x, r.y, r.z);
      }
      // Tracer
      if (d.tracerEvery > 0 && (this.shotCount % d.tracerEvery === 0) && i === 0) {
        const len = Math.min(r.t, 140);
        _e.set(_o.x + _d.x * len, _o.y + _d.y * len, _o.z + _d.z * len);
        this.fx.tracer(_m, _e, false);
      } else if (d.pellets > 1 && i < 3 && r.t > 3) {
        // Schrot: wenige kurze Spuren
        _e.set(_o.x + _d.x * Math.min(r.t, 30), _o.y + _d.y * Math.min(r.t, 30), _o.z + _d.z * Math.min(r.t, 30));
        this.fx.tracer(_m, _e, false);
      }
    }
    if (anyHit) this.stats.hits++;
    if (bestHit) {
      if (killedAny) bestHit.killed = true;
      bestHit.damage = totalDmg;
      if (bestHit.headshot) this.stats.headshots++;
      this.stats.damage += totalDmg;
      this.onHit?.(bestHit);
      if (killedAny) this.onKill?.(bestHit);
    }

    // Rückstoß
    const adsMul = lerp(1, d.adsRecoilMul, this.adsAmount);
    const cm = p.crouch > 0.5 ? 0.85 : 1;
    // Rückstoß: bei Dauerfeuer ein wiederholbares Muster (lernbar) mit kleiner Streuung; sonst Zufall im Bereich
    const n = this.burstN++; this.sinceShot = 0;
    let pitch: number, yaw: number;
    if (d.recoilPattern) {
      const ramp = Math.min(1, n / 8); // Hochschlagen baut sich über die ersten Schüsse auf
      pitch = lerp(d.recoilPitch[0], d.recoilPitch[1], ramp) * (0.92 + Math.random() * 0.16) * DEG * adsMul * cm;
      const pm = d.recoilPattern[n % d.recoilPattern.length];
      yaw = (pm * d.recoilYaw[1] + (Math.random() - 0.5) * 0.08) * DEG * adsMul * cm;
    } else {
      pitch = rnd(d.recoilPitch[0], d.recoilPitch[1]) * DEG * adsMul * cm;
      yaw = rnd(d.recoilYaw[0], d.recoilYaw[1]) * DEG * adsMul * cm;
    }
    p.addRecoil(pitch, yaw);
    p.camKick.pitch += d.kick * 0.5 * adsMul;
    p.addShake(d.id === 'sg' ? 0.35 : d.id === 'sr' ? 0.3 : 0.06);
    this.vm.kick(d.kick * (1 - this.adsAmount * 0.35), (Math.random() - 0.5) * 0.02);
    this.vm.muzzleFlash(d.flash * (this.adsAmount > 0.5 ? 0.75 : 1));

    // Licht & Rauch an der Mündung
    this.lights.flash(_m, 0xffb36a, d.id === 'sg' ? 55 : d.id === 'sr' ? 60 : 38, 0.06, d.id === 'ar' ? 14 : 18);
    this.fx.muzzleSmoke(_m, _fwd, d.id === 'ar' ? 0.8 : 1.4, d.id !== 'ar');
    if (d.casing === 'rifle') this.ejectCasing('rifle');
    else this.pendingCasing = true;

    // Zustandswechsel nach dem Schuss
    if (d.id === 'sg') { this.st = 'cycle'; this.stT = 0; this.stDur = d.cycleTime; this.vm.play('pump', d.cycleTime); }
    else if (d.id === 'sr') { this.st = 'cycle'; this.stT = 0; this.stDur = d.cycleTime; this.vm.play('bolt', d.cycleTime); }
    this.fireCd = Math.max(this.fireCd, d.cycleTime > 0 ? d.cycleTime : 0);

    // Lärm: Gegner in Hörweite werden aufmerksam
    if (this.noiseT <= 0) {
      this.noiseT = 0.3;
      this.enemies.noise(p.pos.x, p.pos.y, p.pos.z, d.id === 'ar' ? 62 : 78, true);
    }
    this.onShot?.(this.current, d, _m);
    void farT;
  }

  /** Zielhilfe (Touch): Kugel wird leicht zum nächsten Gegner im Fadenkreuz gezogen. */
  private assist(dir: THREE.Vector3): void {
    if (!this.input.touchActive || !Save.settings.aimAssist) return;
    const target = this.nearestTargetInCone(dir, 3.2 * DEG);
    if (!target) return;
    const e = target.enemy;
    // Zielpunkt: Brust (Kopf bei sehr präziser Visierung)
    _e.set(e.pos.x, e.pos.y + (target.err < 1.2 * DEG ? 1.55 : 1.25), e.pos.z).sub(_o).normalize();
    dir.lerp(_e, 0.45).normalize();
  }

  private nearestTargetInCone(dir: THREE.Vector3, maxAng: number): { enemy: Enemy; err: number } | null {
    let best: { enemy: Enemy; err: number } | null = null;
    for (const e of this.enemies.enemies) {
      if (!e.alive) continue;
      _e.set(e.pos.x - _o.x, e.pos.y + 1.3 - _o.y, e.pos.z - _o.z);
      const dist = _e.length();
      if (dist < 2 || dist > 70) continue;
      _e.divideScalar(dist);
      const ang = Math.acos(clamp(_e.dot(dir), -1, 1));
      if (ang < maxAng && (!best || ang < best.err)) best = { enemy: e, err: ang };
    }
    return best;
  }

  /** Prüft (selten) ob das Fadenkreuz auf einem Gegner liegt: Aim-Slowdown + Fadenkreuzfarbe. */
  private aimTarget(dt: number): void {
    this.overT -= dt;
    if (this.overT > 0) return;
    this.overT = 0.08;
    this.camera.getWorldPosition(_o);
    this.camera.getWorldDirection(_fwd);
    const t = this.nearestTargetInCone(_fwd, 2.2 * DEG);
    let over = false;
    if (t) {
      const e = t.enemy;
      over = this.ballistics !== null && this.enemies.ctx.world.los(_o.x, _o.y, _o.z, e.pos.x, e.pos.y + 1.3, e.pos.z);
    }
    this.overEnemy = over;
    void _q;
  }

  /** Waffen-Eingaben für das Viewmodel */
  get vmFiring(): boolean { return this.firingNow && this.st === 'ready' && this.ammo[this.current].mag > 0; }
}

import * as THREE from 'three';
import { EnemyModel, type EnemyType, type HitVolume } from './EnemyModel';
import { Enemy, ENEMY_DEFS } from './Enemy';
import type { World } from '../arena/Collision';
import type { NavGrid, CoverPoint } from '../arena/Nav';
import type { Player } from '../player/Player';
import type { Effects } from '../effects/Effects';
import type { LightPool } from '../render/Lighting';
import type { MaterialLib } from '../render/Materials';
import type { Ballistics, HitZone } from '../combat/Ballistics';
import { rayCapsule, raySphere } from '../combat/Ballistics';
import { coneSpread, clamp, lerp, rnd } from '../core/math';

export interface EnemyCtx {
  world: World;
  nav: NavGrid;
  player: Player;
  fx: Effects;
  lights: LightPool;
  lib: MaterialLib;
  ballistics: Ballistics;
  /** Sichtweiten-Faktor der Umgebung (Nebel/Nacht < 1) */
  visibility: number;
}

export interface Difficulty { acc: number; react: number; hp: number }

export interface RayHit { enemy: Enemy; t: number; zone: HitZone }

const _o = new THREE.Vector3(), _d = new THREE.Vector3(), _e = new THREE.Vector3(), _t = new THREE.Vector3(), _m = new THREE.Vector3();
const _cov: CoverPoint[] = [];

/**
 * Verwaltet alle Gegner: Modell-Pool, Gruppentaktik (Rollen, Deckung, Flanken),
 * Gegnerschüsse, Treffertests und Geräuschmeldungen.
 */
export class EnemyManager {
  readonly group = new THREE.Group();
  readonly enemies: Enemy[] = [];
  frame = 0;
  time = 0;
  private free: Record<EnemyType, EnemyModel[]> = { assault: [], tactical: [], heavy: [] };
  private pathBudget = 3;
  private squadT = 0;
  private reportT = -9;
  private rayRes: RayHit = { enemy: null as unknown as Enemy, t: 0, zone: 'torso' };
  private shadows = true;
  private muzzleLightT = 0;

  // Rückmeldungen ans Spiel (Audio, Statistik, HUD)
  onEnemyShoot: ((e: Enemy, origin: THREE.Vector3, dist: number) => void) | null = null;
  onEnemyReload: ((e: Enemy) => void) | null = null;
  onEnemyReloadDone: ((e: Enemy) => void) | null = null;
  onEnemyKilled: ((e: Enemy, headshot: boolean) => void) | null = null;
  onPlayerShot: ((e: Enemy, hit: boolean, damage: number) => void) | null = null;
  onWhiz: ((e: Enemy, x: number, y: number, z: number, d: number) => void) | null = null;
  onSpotted: ((e: Enemy) => void) | null = null;
  /** Gegner hängt fest: Spiel soll ihn versetzen (true = erledigt) */
  onStuck: ((e: Enemy) => boolean) | null = null;

  constructor(readonly ctx: EnemyCtx, shadows: boolean) {
    this.shadows = shadows;
    ctx.ballistics.enemyRay = (ox, oy, oz, dx, dy, dz, maxT) => this.rayTest(ox, oy, oz, dx, dy, dz, maxT);
    ctx.ballistics.playerRay = (ox, oy, oz, dx, dy, dz, maxT) => this.playerRay(ox, oy, oz, dx, dy, dz, maxT);
  }

  setShadows(on: boolean): void {
    this.shadows = on;
    for (const e of this.enemies) e.model.setShadows(on);
    for (const k of Object.keys(this.free) as EnemyType[]) for (const m of this.free[k]) m.setShadows(on);
  }

  get aliveCount(): number { let n = 0; for (const e of this.enemies) if (e.alive) n++; return n; }

  /** Bereits vorab Modelle anlegen (Shader-Kompilierung, kein Ruckeln beim ersten Spawn). */
  prewarm(): void {
    for (const t of ['assault', 'tactical', 'heavy'] as EnemyType[]) {
      const m = new EnemyModel(this.ctx.lib, t);
      m.setShadows(this.shadows);
      m.root.visible = false;
      this.group.add(m.root);
      this.free[t].push(m);
    }
  }

  spawn(type: EnemyType, x: number, z: number, yaw: number, diff: Difficulty, state: 'patrol' | 'alert' = 'patrol', y?: number): Enemy {
    let model = this.free[type].pop();
    if (!model) {
      model = new EnemyModel(this.ctx.lib, type);
      model.setShadows(this.shadows);
      this.group.add(model.root);
    }
    const e = new Enemy(type, model, this);
    e.init(x, z, yaw, diff, state, y);
    e.mag = ENEMY_DEFS[type].mag;
    this.enemies.push(e);
    model.root.updateMatrixWorld(true);
    return e;
  }

  private release(e: Enemy): void {
    e.model.root.visible = false;
    e.model.flash.visible = false;
    this.free[e.type].push(e.model);
  }

  /** Alles entfernen (Neustart). */
  clear(): void {
    for (const e of this.enemies) this.release(e);
    this.enemies.length = 0;
    this.squadT = 0;
  }

  update(dt: number, time: number): void {
    this.frame++;
    this.time = time;
    this.pathBudget = 3;
    // Rollen & Taktik alle 0.4 s
    this.squadT -= dt;
    if (this.squadT <= 0) { this.squadT = 0.4; this.squadUpdate(); }
    this.muzzleLightT -= dt;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.update(dt, time);
      if (e.alive && e.idleT > 14) { e.idleT = 0; this.onStuck?.(e); }
      if (!e.alive && e.deadT > 8.6) { this.release(e); this.enemies.splice(i, 1); }
    }
  }

  /* ───────────────────────── Gruppentaktik ───────────────────────── */
  private squadUpdate(): void {
    const p = this.ctx.player.pos;
    const eng: Enemy[] = [];
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (e.isEngaged) eng.push(e);
    }
    if (eng.length === 0) return;
    eng.sort((a, b) => Math.hypot(a.pos.x - p.x, a.pos.z - p.z) - Math.hypot(b.pos.x - p.x, b.pos.z - p.z));
    let flankers = 0;
    for (const e of eng) if (e.role === 'flanker') flankers++;
    const maxFlank = eng.length >= 6 ? 2 : eng.length >= 3 ? 1 : 0;
    for (let i = 0; i < eng.length; i++) {
      const e = eng[i];
      if (e.role === 'flanker') {
        // Flanke abgeschlossen oder nicht mehr sinnvoll
        if (flankers > maxFlank) { e.role = 'pusher'; flankers--; }
        continue;
      }
      const d = e.def;
      if (flankers < maxFlank && i >= 1 && d.flankBias > 0 && e.type !== 'heavy' && Math.random() < d.flankBias * 0.55 && Math.hypot(e.pos.x - p.x, e.pos.z - p.z) > 12) {
        e.role = 'flanker'; flankers++; continue;
      }
      // Vordere Hälfte rückt vor, hintere sucht Deckung und gibt Feuerschutz
      if (e.type === 'heavy') e.role = 'pusher';
      else if (Math.random() < d.coverBias * (i >= eng.length / 2 ? 1.0 : 0.55)) e.role = 'cover';
      else if (e.role === 'cover' && Math.random() < 0.3) e.role = 'pusher';
    }
  }

  /** Ein Gegner hat den Spieler entdeckt: Kameraden in der Nähe informieren. */
  reportSighting(e: Enemy): void {
    const p = this.ctx.player.pos;
    this.onSpotted?.(e);
    if (this.time - this.reportT < 0.8) return;
    this.reportT = this.time;
    for (const o of this.enemies) {
      if (o === e || !o.alive) continue;
      const d = Math.hypot(o.pos.x - e.pos.x, o.pos.z - e.pos.z);
      if (d < 45 && !o.isEngaged) o.tellSighting(p.x, p.y, p.z);
    }
  }

  /** Zielpunkt für Patrouille/Vorrücken: ein Punkt im Ring um den Spieler. */
  huntTarget(e: Enemy, out: THREE.Vector3): THREE.Vector3 | null {
    const p = this.ctx.player.pos;
    const [lo, hi] = e.def.prefer;
    const dist = Math.hypot(e.pos.x - p.x, e.pos.z - p.z);
    // Schon im Wunschring: seitlich versetzt weiterlaufen, damit nicht alle stehen bleiben
    const rMin = dist < hi ? Math.max(4, lo * 0.6) : lo;
    const rMax = dist < hi ? hi : hi + 4;
    if (this.ctx.nav.randomNear(p.x, p.z, rMin, rMax, out, 10)) return out;
    return null;
  }

  /** Wird nach der Reaktionszeit aufgerufen: Kampfverhalten festlegen. */
  chooseTactic(e: Enemy, dist: number): void {
    const d = e.def;
    if (e.role === 'flanker' && dist > 10 && this.assignFlank(e)) { e.setState('flank'); return; }
    if (e.type !== 'heavy' && dist > 7 && Math.random() < d.coverBias * (e.role === 'cover' ? 1.0 : 0.6)) {
      if (this.assignCover(e)) { e.setState('cover'); return; }
    }
    e.setState('attack');
  }

  /* ───────────────────────── Deckung ───────────────────────── */
  assignCover(e: Enemy, retreat = false): boolean {
    const { nav, world, player } = this.ctx;
    const px = player.pos.x, pz = player.pos.z;
    nav.coversNear(e.pos.x, e.pos.z, retreat ? 20 : 15, _cov);
    if (_cov.length === 0) return false;
    const chestY = player.pos.y + 1.2;
    interface Cand { c: CoverPoint; s: number }
    const cands: Cand[] = [];
    for (const c of _cov) {
      if (Math.abs(c.y - e.pos.y) > 1.6) continue;
      // Schutz nur, wenn das Hindernis zwischen Deckung und Spieler liegt
      const tx = px - c.x, tz = pz - c.z, tl = Math.hypot(tx, tz) || 1;
      const facing = (tx / tl) * c.dx + (tz / tl) * c.dz;
      if (facing < 0.45) continue;
      // belegt?
      let taken = false;
      for (const o of this.enemies) { if (o !== e && o.alive && o.cover && Math.abs(o.cover.x - c.x) < 1.6 && Math.abs(o.cover.z - c.z) < 1.6) { taken = true; break; } }
      if (taken) continue;
      const dE = Math.hypot(c.x - e.pos.x, c.z - e.pos.z);
      const dP = tl;
      if (dP < 4.5) continue;
      let s = -dE * 0.9 + facing * 3;
      if (!retreat) {
        const [lo, hi] = e.def.prefer;
        s -= Math.abs(dP - (lo + hi) * 0.5) * 0.25;
        if (dP > e.def.prefer[1] + 8) s -= 6;
      } else {
        s += dP * 0.25 - dE * 0.4;
      }
      if (c.high) s -= retreat ? 0 : 2;
      cands.push({ c, s });
    }
    if (cands.length === 0) return false;
    cands.sort((a, b) => b.s - a.s);
    let pick: CoverPoint | null = null;
    const n = Math.min(cands.length, 8);
    for (let i = 0; i < n; i++) {
      const c = cands[i].c;
      // verdeckt in der Hocke?
      const hideY = c.y + (c.high ? 1.55 : 0.9);
      const hidden = !world.los(c.x, hideY, c.z, px, chestY, pz);
      if (!hidden) continue;
      if (!retreat && !c.high) {
        // zum Feuern muss man stehend Sicht haben
        if (!world.los(c.x, c.y + 1.55, c.z, px, chestY, pz)) continue;
      }
      pick = c; break;
    }
    if (!pick) return false;
    e.cover = pick;
    e.coverPhase = 'move';
    e.stateT = 0;
    e.peeks = 0;
    e.path = []; e.pathIdx = 0;
    return true;
  }

  /** Flankierposition seitlich/hinter dem Spieler mit Sicht auf ihn. */
  assignFlank(e: Enemy): boolean {
    const { nav, world, player } = this.ctx;
    let fl = 0;
    for (const o of this.enemies) if (o !== e && o.alive && (o.state === 'flank' || o.flankTarget)) fl++;
    if (fl >= 2) return false;
    const px = player.pos.x, pz = player.pos.z;
    const base = Math.atan2(e.pos.z - pz, e.pos.x - px);
    const side = Math.random() < 0.5 ? 1 : -1;
    const [lo, hi] = e.def.prefer;
    for (let k = 0; k < 8; k++) {
      const ang = base + side * (rnd(1.0, 1.9)) + (k > 4 ? Math.PI * 0.2 * side : 0);
      const r = rnd(lo, hi);
      const x = px + Math.cos(ang) * r, z = pz + Math.sin(ang) * r;
      const n = nav.nearest(x, player.pos.y, z, 3);
      if (n < 0) continue;
      const nx = nav.nx[n], ny = nav.ny[n], nz = nav.nz[n];
      if (Math.abs(ny - e.pos.y) > 4.5 && Math.abs(ny - player.pos.y) > 4.5) continue;
      if (!world.los(nx, ny + 1.5, nz, px, player.pos.y + 1.2, pz)) continue;
      if (Math.hypot(nx - e.pos.x, nz - e.pos.z) < 6) continue;
      if (!e.flankTarget) e.flankTarget = new THREE.Vector3();
      e.flankTarget.set(nx, ny, nz);
      e.path = []; e.pathIdx = 0; e.stateT = 0;
      return true;
    }
    return false;
  }

  takePathBudget(): boolean { return this.pathBudget-- > 0; }

  nav_hasGround(x: number, y: number, z: number): boolean {
    return this.ctx.nav.nearest(x, y, z, 1) >= 0;
  }

  /** Abstoßung von anderen Gegnern (und dem Spieler). */
  separation(e: Enemy, out: THREE.Vector3): THREE.Vector3 {
    out.set(0, 0, 0);
    for (const o of this.enemies) {
      if (o === e || !o.alive) continue;
      const dx = e.pos.x - o.pos.x, dz = e.pos.z - o.pos.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < 1.44 && d2 > 1e-4 && Math.abs(e.pos.y - o.pos.y) < 1.5) {
        const d = Math.sqrt(d2), k = (1.2 - d) / 1.2;
        out.x += (dx / d) * k; out.z += (dz / d) * k;
      }
    }
    const p = this.ctx.player.pos;
    const dx = e.pos.x - p.x, dz = e.pos.z - p.z, d2 = dx * dx + dz * dz;
    if (d2 < 1.0 && d2 > 1e-4) { const d = Math.sqrt(d2); out.x += dx / d; out.z += dz / d; }
    return out;
  }

  /* ───────────────────────── Geräusche ───────────────────────── */
  /** Lautes Ereignis: Gegner in Hörweite werden aufmerksam. */
  noise(x: number, y: number, z: number, radius: number, strong: boolean): void {
    const w = this.ctx.world;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = Math.hypot(e.pos.x - x, e.pos.z - z);
      if (d > radius) continue;
      // durch Wände gedämpft
      const open = w.los(x, y + 0.5, z, e.pos.x, e.pos.y + 1.4, e.pos.z);
      if (!open && d > radius * 0.55) continue;
      e.hear(x, y, z, strong);
    }
  }

  /* ───────────────────────── Schüsse der Gegner ───────────────────────── */
  enemyShoot(e: Enemy, dist: number): void {
    const { player, ballistics, fx, world } = this.ctx;
    const def = e.def;
    // Mündungsposition
    e.model.muzzle.getWorldPosition(_o);
    const eye = e.eyePos;
    if (!world.los(eye.x, eye.y, eye.z, _o.x, _o.y, _o.z)) _o.copy(eye);
    // Ziel: überwiegend Brust, manchmal Kopf
    const tgtHead = Math.random() < 0.12;
    _t.set(player.pos.x, player.pos.y + player.height * (tgtHead ? 0.92 : 0.62), player.pos.z);
    _d.subVectors(_t, _o);
    const len = _d.length() || 1;
    _d.divideScalar(len);
    // Streuung in Grad: bewegtes Ziel & hohe Zielunsicherheit → größerer Kegel
    const move = clamp(player.speed / 5.5, 0, 1.2);
    const deg = def.spread * (0.45 + e.aimErr * 1.15 + move * 0.55) / Math.max(0.3, e.diff.acc) * (player.isCrouching ? 0.85 : 1);
    const distFactor = clamp(0.7 + len / 60, 0.7, 1.6);
    coneSpread(_e, _d, (deg * distFactor * Math.PI) / 180, 0.8);
    const dmgBase = def.dmg * (len > 30 ? lerp(1, 0.55, clamp((len - 30) / 50, 0, 1)) : 1);
    const maxT = 95;
    const r = ballistics.trace(_o.x, _o.y, _o.z, _e.x, _e.y, _e.z, maxT, 'player', dmgBase);
    e.model.fire();
    // Flackerlicht begrenzen
    if (this.muzzleLightT <= 0 && len < 45) {
      this.muzzleLightT = 0.07;
      _m.copy(_o).addScaledVector(_e, 0.25);
      this.ctx.lights.flash(_m, 0xffa060, 2.2, 0.05, 9);
    }
    // Tracer: jeder zweite bis dritte Schuss
    const hitT = r.kind === 'miss' ? Math.min(maxT, 70) : r.t;
    if (Math.random() < 0.55) {
      _m.set(_o.x + _e.x * hitT, _o.y + _e.y * hitT, _o.z + _e.z * hitT);
      fx.tracer(_o, _m, true);
    }
    if (r.kind === 'player') {
      player.damage(dmgBase * (tgtHead ? 1.0 : 1), e.pos.x, e.pos.z);
      this.onPlayerShot?.(e, true, dmgBase);
    } else {
      if (r.kind === 'world') fx.impact({ x: r.x, y: r.y, z: r.z, nx: r.nx, ny: r.ny, nz: r.nz, surf: r.surf }, _e.x, _e.y, _e.z, 0.8);
      // Vorbeizischen: Abstand der Flugbahn zum Kopf des Spielers
      const hx = player.pos.x - _o.x, hy = player.pos.y + player.height * 0.9 - _o.y, hz = player.pos.z - _o.z;
      const tp = hx * _e.x + hy * _e.y + hz * _e.z;
      if (tp > 2 && tp < hitT) {
        const cx = _o.x + _e.x * tp - player.pos.x, cy = _o.y + _e.y * tp - (player.pos.y + player.height * 0.9), cz = _o.z + _e.z * tp - player.pos.z;
        const dd = Math.hypot(cx, cy, cz);
        if (dd < 1.6) this.onWhiz?.(e, _o.x + _e.x * tp, _o.y + _e.y * tp, _o.z + _e.z * tp, dd);
      }
      this.onPlayerShot?.(e, false, 0);
    }
    this.onEnemyShoot?.(e, _o, len);
    // Kleine Geräuschwirkung auf Kameraden (sie hören den Kampf ohnehin)
    void dist;
  }

  /* ───────────────────────── Treffertests ───────────────────────── */
  /** Strahl gegen alle lebenden Gegner (Kopf bevorzugt). */
  rayTest(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number): RayHit | null {
    let best: Enemy | null = null, bestT = maxT, bestZone: HitZone = 'torso';
    for (const e of this.enemies) {
      if (!e.alive || !e.model.root.visible) continue;
      // Grobtest: Abstand des Strahls zur Körpermitte
      const cx = e.pos.x - ox, cy = e.pos.y + 0.95 - oy, cz = e.pos.z - oz;
      const tc = cx * dx + cy * dy + cz * dz;
      if (tc < -1.5 || tc > maxT + 1.5) continue;
      const px = ox + dx * tc - e.pos.x, py = oy + dy * tc - (e.pos.y + 0.95), pz = oz + dz * tc - e.pos.z;
      if (px * px + py * py + pz * pz > 1.5 * 1.5) continue;
      const vols: HitVolume[] = e.getVolumes();
      let t = Infinity, zone: HitZone = 'torso', headT = Infinity;
      for (let i = 0; i < vols.length; i++) {
        const v = vols[i];
        const tt = v.kind === 'sphere' ? raySphere(ox, oy, oz, dx, dy, dz, v.a, v.r) : rayCapsule(ox, oy, oz, dx, dy, dz, v.a, v.b, v.r);
        if (tt < 0) continue;
        if (v.zone === 'head') headT = Math.min(headT, tt);
        if (tt < t) { t = tt; zone = v.zone; }
      }
      // Kopf hat Vorrang, wenn er nahezu gleichzeitig getroffen wird (Helm/Schulter überlappen)
      if (headT < Infinity && headT <= t + 0.12) { t = headT; zone = 'head'; }
      if (t < bestT) { bestT = t; best = e; bestZone = zone; }
    }
    if (!best) return null;
    const r = this.rayRes;
    r.enemy = best; r.t = bestT; r.zone = bestZone;
    return r;
  }

  /** Strahl gegen die Kapsel des Spielers. */
  playerRay(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number): number {
    const p = this.ctx.player;
    if (!p.alive) return -1;
    _t.set(p.pos.x, p.pos.y + 0.32, p.pos.z);
    _m.set(p.pos.x, p.pos.y + Math.max(0.5, p.height - 0.28), p.pos.z);
    const t = rayCapsule(ox, oy, oz, dx, dy, dz, _t, _m, 0.3);
    return t >= 0 && t <= maxT ? t : -1;
  }

  /** Schaden auf einen Gegner anwenden und Tod melden. */
  damageEnemy(e: Enemy, amount: number, zone: HitZone, dirX: number, dirZ: number): boolean {
    const died = e.damage(amount, zone, dirX, dirZ);
    if (died) {
      this.onEnemyKilled?.(e, zone === 'head');
      // Kameraden bemerken den Tod
      const p = this.ctx.player.pos;
      for (const o of this.enemies) {
        if (o === e || !o.alive || o.isEngaged) continue;
        if (Math.hypot(o.pos.x - e.pos.x, o.pos.z - e.pos.z) < 30) o.tellSighting(p.x, p.y, p.z);
      }
    }
    return died;
  }

  /** Flächenschaden (Explosion) auf Gegner mit Sichtlinien-Abschirmung. */
  radialDamage(x: number, y: number, z: number, radius: number, maxDmg: number, onKill?: (e: Enemy) => void): number {
    let hits = 0;
    const w = this.ctx.world;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const cy = e.pos.y + 1.0;
      const d = Math.hypot(e.pos.x - x, cy - y, e.pos.z - z);
      if (d > radius) continue;
      let k = 1 - d / radius;
      if (!w.los(x, y + 0.2, z, e.pos.x, cy, e.pos.z)) k *= 0.25;
      const dmg = maxDmg * k * k * 1.4;
      if (dmg < 4) continue;
      const dl = Math.hypot(e.pos.x - x, e.pos.z - z) || 1;
      const died = this.damageEnemy(e, dmg, 'torso', (e.pos.x - x) / dl, (e.pos.z - z) / dl);
      hits++;
      if (died) onKill?.(e);
    }
    return hits;
  }
}

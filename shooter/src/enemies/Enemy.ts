import * as THREE from 'three';
import { EnemyModel, type EnemyType, type HitVolume, type AnimInput } from './EnemyModel';
import type { EnemyManager } from './EnemyManager';
import type { CoverPoint } from '../arena/Nav';
import { F } from '../arena/Collision';
import { clamp, damp, dampAngle, wrapAngle, rnd, lerp } from '../core/math';

export type AIState = 'patrol' | 'spot' | 'alert' | 'attack' | 'cover' | 'flank' | 'retreat' | 'lost' | 'search' | 'dead';

export interface EnemyDef {
  hp: number; walk: number; run: number; dmg: number;
  burst: [number, number]; pause: [number, number]; rpm: number;
  prefer: [number, number]; spread: number; reload: number; mag: number;
  coverBias: number; flankBias: number; bodyMul: number; headMul: number;
  score: number; sight: number; reaction: [number, number]; label: string;
}

export const ENEMY_DEFS: Record<EnemyType, EnemyDef> = {
  assault: { hp: 100, walk: 1.9, run: 4.6, dmg: 5.5, burst: [3, 6], pause: [0.5, 1.1], rpm: 620, prefer: [9, 24], spread: 2.4, reload: 2.3, mag: 30, coverBias: 0.35, flankBias: 0.3, bodyMul: 1, headMul: 1, score: 100, sight: 60, reaction: [0.45, 0.85], label: 'Sturmsoldat' },
  tactical: { hp: 120, walk: 2.1, run: 5.1, dmg: 6.5, burst: [2, 4], pause: [0.6, 1.5], rpm: 780, prefer: [8, 20], spread: 1.7, reload: 2.0, mag: 28, coverBias: 0.85, flankBias: 0.6, bodyMul: 1, headMul: 1, score: 160, sight: 65, reaction: [0.35, 0.7], label: 'Taktiker' },
  heavy: { hp: 340, walk: 1.35, run: 2.8, dmg: 4.6, burst: [10, 22], pause: [0.7, 1.5], rpm: 680, prefer: [12, 30], spread: 3.0, reload: 4.6, mag: 90, coverBias: 0.1, flankBias: 0, bodyMul: 0.68, headMul: 0.85, score: 420, sight: 60, reaction: [0.6, 1.1], label: 'Schwerer Schütze' },
};

const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3();
let nextId = 1;
const RADIUS = 0.34;

/** Ein einzelner Gegner mit Wahrnehmung, Zustandsmaschine und Bewegung. */
export class Enemy {
  readonly id = nextId++;
  readonly pos = new THREE.Vector3();
  readonly vel = new THREE.Vector3();
  yaw = 0;
  hp = 100; maxHp = 100;
  state: AIState = 'patrol';
  stateT = 0;
  alive = true;
  deadT = 0;
  def: EnemyDef;
  model: EnemyModel;
  // Wahrnehmung
  awareness = 0;
  canSee = false;
  seeT = 0; lostT = 0;
  readonly lastKnown = new THREE.Vector3();
  hasLK = false;
  private perceiveT = Math.random() * 0.2;
  // Bewegung
  path: THREE.Vector3[] = [];
  pathIdx = 0;
  private repathT = 0;
  private stuckT = 0;
  /** Sekunden ohne nennenswerte Bewegung außerhalb des Kampfes (Festhänger-Erkennung) */
  idleT = 0;
  private idleSample = 1;
  private idlePos = new THREE.Vector3();
  private lastPos = new THREE.Vector3();
  private speedTarget = 0;
  crouch = 0; crouchTarget = 0;
  // Kampf
  burstLeft = 0; shotT = 0; pauseT = 0.5; mag = 30; reloadT = -1; reloadDur = 2;
  private strafeDir = 1; private strafeT = 0;
  aimYaw = 0; aimPitch = 0;
  aimErr = 1; // Zielfehler (verringert sich, solange der Spieler sichtbar ist)
  private reactT = 0;
  // Deckung
  cover: CoverPoint | null = null;
  coverPhase: 'move' | 'hide' | 'peek' = 'move';
  coverT = 0; peeks = 0;
  // Flanke
  flankTarget: THREE.Vector3 | null = null;
  // Sonstiges
  role: 'pusher' | 'cover' | 'flanker' | 'suppress' = 'pusher';
  patrolIdx = 0;
  stagger = 0;
  lookYaw = 0; lookT = 0; lookTarget = 0;
  diff = { acc: 1, react: 1, hp: 1 };
  killedByHead = false;
  lastHitT = -9;
  private hitFlash = 0;
  alertedT = 0;
  searchPts = 0;
  fireSoundT = 0;
  walkMul = 0.9 + Math.random() * 0.2;
  private yawTarget = 0;
  deathFade = 0;
  lastDamageDir = new THREE.Vector3();
  private volumes: HitVolume[] = [];
  volumesT = -1;

  constructor(readonly type: EnemyType, model: EnemyModel, readonly mgr: EnemyManager) {
    this.def = ENEMY_DEFS[type];
    this.model = model;
  }

  /** (Neu-)Initialisierung beim Spawn. */
  init(x: number, z: number, yaw: number, diff: { acc: number; react: number; hp: number }, state: AIState = 'patrol', y?: number): void {
    this.diff = diff;
    this.maxHp = Math.round(this.def.hp * diff.hp); this.hp = this.maxHp;
    this.alive = true; this.deadT = 0;
    this.pos.set(x, y !== undefined ? this.mgr.ctx.world.groundAt(x, z, y + 0.35, RADIUS, 0.6) : this.mgr.ctx.world.groundAt(x, z, 2, RADIUS, 2.2), z);
    this.vel.set(0, 0, 0);
    this.yaw = yaw; this.yawTarget = yaw;
    this.state = state; this.stateT = 0;
    this.awareness = 0; this.canSee = false; this.seeT = 0; this.lostT = 0; this.hasLK = false;
    this.path = []; this.pathIdx = 0; this.repathT = 0;
    this.crouch = this.crouchTarget = 0;
    this.burstLeft = 0; this.shotT = 0; this.pauseT = 0.5; this.mag = this.def.mag; this.reloadT = -1;
    this.cover = null; this.flankTarget = null; this.peeks = 0;
    this.stagger = 0; this.aimErr = 1; this.reactT = 0;
    this.role = 'pusher';
    this.model.root.visible = true;
    this.model.deathT = -1;
    this.model.root.rotation.set(0, yaw, 0);
    this.model.root.position.copy(this.pos);
    this.deathFade = 0;
    this.killedByHead = false;
    this.alertedT = 0;
    this.volumesT = -1;
    this.idleT = 0; this.idleSample = 1; this.idlePos.copy(this.pos);
  }

  get isEngaged(): boolean { return this.state === 'attack' || this.state === 'cover' || this.state === 'flank' || this.state === 'retreat' || this.state === 'spot'; }
  get eyePos(): THREE.Vector3 { return _v.set(this.pos.x, this.pos.y + (1.62 - this.crouch * 0.6) * this.model.scale, this.pos.z); }

  setState(s: AIState): void {
    if (this.state === s) return;
    this.state = s; this.stateT = 0;
    if (s !== 'cover') this.cover = null;
  }

  /** Trefferzonen (pro Frame zwischengespeichert). */
  getVolumes(): HitVolume[] {
    if (this.volumesT !== this.mgr.frame) {
      this.model.getVolumes(this.volumes);
      this.volumesT = this.mgr.frame;
    }
    return this.volumes;
  }

  /** Schaden nehmen. Gibt true zurück, wenn dadurch gestorben. */
  damage(amount: number, zone: 'head' | 'torso' | 'limb', dirX: number, dirZ: number): boolean {
    if (!this.alive) return false;
    const mul = zone === 'head' ? this.def.headMul : this.def.bodyMul;
    const dmg = amount * mul;
    this.hp -= dmg;
    this.lastHitT = this.mgr.time;
    this.lastDamageDir.set(dirX, 0, dirZ);
    this.hitFlash = 1;
    this.model.hitReact(dirX, dirZ, clamp(dmg / 40, 0.25, 1.4), this.yaw);
    if (this.hp <= 0) { this.die(zone === 'head', dirX, dirZ); return true; }
    // Betäubung bei hohem Treffer
    if (dmg > 40 && this.type !== 'heavy') this.stagger = 0.25;
    // Verwundet → Spieler bemerken
    if (!this.isEngaged) { this.lastKnown.copy(this.mgr.ctx.player.pos); this.hasLK = true; this.setState('spot'); this.reactT = rnd(0.15, 0.3); }
    return false;
  }

  die(head: boolean, dirX: number, dirZ: number): void {
    this.alive = false; this.state = 'dead'; this.stateT = 0; this.deadT = 0; this.killedByHead = head;
    this.model.startDeath(Math.floor(Math.random() * 3), dirX, dirZ, this.yaw);
    this.vel.set(0, 0, 0);
    this.cover = null;
  }

  /** Geräusch gehört */
  hear(x: number, y: number, z: number, strong: boolean): void {
    if (!this.alive || this.state === 'attack' || this.state === 'spot') return;
    if (this.state === 'patrol' || this.state === 'search' || this.state === 'lost' || this.state === 'alert') {
      this.lastKnown.set(x + rnd(-2.5, 2.5), y, z + rnd(-2.5, 2.5)); this.hasLK = true;
      if (this.state !== 'alert') { this.setState('alert'); this.reactT = 0; }
      else this.stateT = 0;
      this.alertedT = strong ? 6 : 3.5;
      this.path = []; this.repathT = 0;
    }
  }

  /** Von einem Kameraden gemeldet */
  tellSighting(x: number, y: number, z: number): void {
    if (!this.alive) return;
    this.lastKnown.set(x, y, z); this.hasLK = true;
    if (this.state === 'patrol' || this.state === 'search' || this.state === 'lost') { this.setState('alert'); this.alertedT = 5; this.path = []; this.repathT = 0; }
  }

  update(dt: number, time: number): void {
    const ctx = this.mgr.ctx;
    if (!this.alive) {
      this.deadT += dt;
      this.model.update(dt, DEAD_ANIM, time);
      this.model.root.position.set(this.pos.x, this.pos.y + (this.model.deathT > 0.5 ? 0.16 : 0), this.pos.z);
      this.model.root.rotation.y = this.yaw;
      // Nach einiger Zeit im Boden versinken
      if (this.deadT > 7) { this.deathFade = clamp((this.deadT - 7) / 1.5, 0, 1); this.model.root.position.y -= this.deathFade * 0.5; }
      return;
    }
    this.stateT += dt;
    this.hitFlash = Math.max(0, this.hitFlash - dt * 6);
    this.stagger = Math.max(0, this.stagger - dt);
    this.alertedT = Math.max(0, this.alertedT - dt);
    this.fireSoundT -= dt;

    this.perceive(dt);
    this.think(dt, time);
    this.move(dt);
    this.animate(dt, time);
    void ctx;
  }

  /* ───────────────────────── Wahrnehmung ───────────────────────── */
  private perceive(dt: number): void {
    const ctx = this.mgr.ctx;
    const p = ctx.player;
    this.perceiveT -= dt;
    if (this.perceiveT > 0) return;
    this.perceiveT = 0.1 + Math.random() * 0.06;
    if (!p.alive) { this.canSee = false; return; }
    const eye = this.eyePos;
    const dx = p.pos.x - eye.x, dz = p.pos.z - eye.z, dy = p.pos.y + p.height * 0.7 - eye.y;
    const dist = Math.hypot(dx, dz);
    let visible = false;
    const sightRange = this.def.sight * ctx.visibility * (p.crouch > 0.5 ? 0.78 : 1) * (p.sprinting ? 1.15 : 1);
    if (dist < sightRange) {
      // Sichtkegel
      const ang = Math.abs(wrapAngle(Math.atan2(-dx, -dz) - this.yaw));
      const fov = this.state === 'patrol' ? 1.25 : 1.9;
      if (ang < fov || dist < 4) {
        // Sichtlinie auf Brust oder Kopf
        const chest = p.chest, head = p.head;
        visible = ctx.world.los(eye.x, eye.y, eye.z, chest.x, chest.y, chest.z) || ctx.world.los(eye.x, eye.y, eye.z, head.x, head.y, head.z);
      }
    }
    void dy;
    if (visible) {
      const rate = clamp(1.6 - dist / 45, 0.35, 1.6) * (this.state === 'patrol' ? 1.3 : 3) * (dist < 10 ? 3 : 1);
      this.awareness = Math.min(1.5, this.awareness + rate * 0.13);
      this.seeT += 0.13; this.lostT = 0;
      if (this.awareness >= 1) {
        if (!this.canSee) this.mgr.reportSighting(this);
        this.canSee = true;
        this.lastKnown.copy(p.pos); this.hasLK = true;
        this.aimErr = Math.max(0, this.aimErr - 0.12);
      }
    } else {
      this.lostT += 0.13; this.seeT = 0;
      this.awareness = Math.max(0, this.awareness - 0.1);
      if (this.lostT > 0.45) this.canSee = false;
    }
    // Geräusche des Spielers (Sprinten in der Nähe, Landen)
    if (!this.canSee && p.sprinting && dist < 14 && !this.isEngaged) this.hear(p.pos.x, p.pos.y, p.pos.z, false);
  }

  /* ───────────────────────── Entscheidungen ───────────────────────── */
  private think(dt: number, time: number): void {
    const ctx = this.mgr.ctx;
    const p = ctx.player;
    // Direkte Bedrohung: Spieler gesehen → Kampf
    if (this.canSee && this.state !== 'attack' && this.state !== 'spot' && this.state !== 'cover' && this.state !== 'flank' && this.state !== 'retreat') {
      this.setState('spot');
      this.reactT = rnd(this.def.reaction[0], this.def.reaction[1]) * this.diff.react;
      this.path = [];
    }
    // Nachladen
    if (this.reloadT >= 0) {
      this.reloadT += dt;
      if (this.reloadT >= this.reloadDur) { this.reloadT = -1; this.mag = this.def.mag; this.mgr.onEnemyReloadDone?.(this); }
    }
    const dist = Math.hypot(p.pos.x - this.pos.x, p.pos.z - this.pos.z);

    switch (this.state) {
      case 'patrol': this.doPatrol(dt); break;
      case 'alert': this.doAlert(dt); break;
      case 'spot': this.doSpot(dt, dist); break;
      case 'attack': this.doAttack(dt, dist, time); break;
      case 'cover': this.doCover(dt, dist, time); break;
      case 'flank': this.doFlank(dt, dist, time); break;
      case 'retreat': this.doRetreat(dt, dist, time); break;
      case 'lost': this.doLost(dt); break;
      case 'search': this.doSearch(dt); break;
    }
    // Rückzug bei geringer Gesundheit
    if (this.alive && this.hp < this.maxHp * 0.28 && this.type !== 'heavy' && (this.state === 'attack' || this.state === 'cover') && this.stateT > 1) {
      if (Math.random() < dt * 0.6) { this.setState('retreat'); this.cover = null; this.path = []; }
    }
  }

  private face(x: number, z: number): void { this.yawTarget = Math.atan2(-(x - this.pos.x), -(z - this.pos.z)); }

  private doPatrol(dt: number): void {
    const ctx = this.mgr.ctx;
    this.crouchTarget = 0;
    // Zielvorgabe der Wellenleitung: auf den Spieler zu vorrücken ("Jagdbefehl")
    if (this.path.length === 0 || this.pathIdx >= this.path.length) {
      this.repathT -= dt;
      if (this.repathT <= 0) {
        const dest = this.mgr.huntTarget(this, _v2);
        if (dest) this.setPath(dest.x, dest.y, dest.z);
        this.repathT = 1.5 + Math.random();
      }
    }
    // Vorrücken: weit entfernt im Laufschritt, in Nähe des Spielers vorsichtiger
    const pp = ctx.player.pos;
    const dd = Math.hypot(pp.x - this.pos.x, pp.z - this.pos.z);
    const hunt = dd > 28 ? this.def.run * 0.66 : dd > 14 ? this.def.walk * 1.55 : this.def.walk * 1.15;
    this.speedTarget = hunt * this.walkMul;
    if (this.path.length === 0) this.speedTarget = 0;
    this.lookAround(dt);
  }

  private doAlert(dt: number): void {
    // Geräuschquelle untersuchen, Waffe oben
    this.crouchTarget = 0;
    if (this.path.length === 0 || this.pathIdx >= this.path.length) {
      this.repathT -= dt;
      if (this.repathT <= 0) { this.setPath(this.lastKnown.x, this.lastKnown.y, this.lastKnown.z); this.repathT = 1.2; }
    }
    this.speedTarget = this.def.walk * 1.35;
    if (this.path.length && this.pathIdx >= this.path.length - 1 && _v.copy(this.pos).sub(this.lastKnown).setY(0).length() < 2) this.setState('search');
    if (this.stateT > 12) this.setState('patrol');
    this.lookAround(dt);
  }

  private doSpot(dt: number, dist: number): void {
    const p = this.mgr.ctx.player;
    this.face(p.pos.x, p.pos.z);
    this.speedTarget = 0;
    this.crouchTarget = this.type === 'tactical' ? 0.0 : 0;
    this.reactT -= dt;
    if (this.reactT <= 0) {
      this.mgr.chooseTactic(this, dist);
    }
  }

  private shootGate(dt: number, dist: number, standing: boolean): void {
    const p = this.mgr.ctx.player;
    const d = this.def;
    if (this.reloadT >= 0) return;
    if (this.mag <= 0) { this.startReload(); return; }
    if (!this.canSee || this.stagger > 0) return;
    if (this.burstLeft <= 0) {
      this.pauseT -= dt;
      if (this.pauseT <= 0 && standing && this.aimErr < 0.5) {
        this.burstLeft = Math.round(rnd(d.burst[0], d.burst[1]));
        this.shotT = 0;
      }
      return;
    }
    this.shotT -= dt;
    if (this.shotT <= 0) {
      this.shotT += 60 / d.rpm;
      this.burstLeft--; this.mag--;
      this.mgr.enemyShoot(this, dist);
      if (this.burstLeft <= 0) this.pauseT = rnd(d.pause[0], d.pause[1]) * (0.8 + 0.4 * (1 / this.diff.react));
    }
    void p;
  }

  startReload(): void {
    if (this.reloadT >= 0) return;
    this.reloadT = 0; this.reloadDur = this.def.reload; this.burstLeft = 0;
    this.mgr.onEnemyReload?.(this);
  }

  private doAttack(dt: number, dist: number, time: number): void {
    const p = this.mgr.ctx.player;
    const d = this.def;
    if (!this.canSee) {
      // Spieler nicht sichtbar: kurz warten, dann zur letzten bekannten Position
      this.lookAtLK();
      this.speedTarget = 0;
      if (this.lostT > 1.1) { this.setState('lost'); this.path = []; this.repathT = 0; }
      return;
    }
    this.face(p.pos.x, p.pos.z);
    // Ziel-Fehler baut sich auf, wenn der Spieler sich schnell bewegt
    this.aimErr = clamp(this.aimErr + dt * (0.04 + Math.min(1, p.speed / 6) * 0.25) - dt * 0.15, 0, 1);
    this.strafeT -= dt;
    const [near, far] = d.prefer;
    let moveDir = 0; // +1 näher, -1 weiter weg
    if (dist > far) moveDir = 1; else if (dist < near * 0.7 && this.type !== 'heavy') moveDir = -1;
    const shooting = this.burstLeft > 0;
    // Pfad bei Annäherung
    if (moveDir > 0) {
      this.repathT -= dt;
      if (this.repathT <= 0 || this.pathIdx >= this.path.length) { this.setPath(p.pos.x, p.pos.y, p.pos.z, 12); this.repathT = 0.8 + Math.random() * 0.4; }
      this.speedTarget = (this.type === 'heavy' ? d.walk : d.run * 0.75) * (shooting ? 0.55 : 1);
    } else if (moveDir < 0) {
      // zurückweichen
      this.path = [];
      _v2.set(this.pos.x - p.pos.x, 0, this.pos.z - p.pos.z).normalize();
      this.setDesiredVel(_v2.x, _v2.z, d.walk * 0.9);
    } else {
      this.path = [];
      // seitlich ausweichen (nur wenn Platz)
      if (this.strafeT <= 0) { this.strafeT = rnd(0.8, 2.0); this.strafeDir = Math.random() < 0.5 ? -1 : 1; if (Math.random() < 0.3) this.strafeDir = 0; }
      if (this.type !== 'heavy' && this.strafeDir !== 0) {
        const rx = -(p.pos.z - this.pos.z), rz = p.pos.x - this.pos.x; const rl = Math.hypot(rx, rz) || 1;
        const sx = (rx / rl) * this.strafeDir, sz = (rz / rl) * this.strafeDir;
        if (this.mgr.ctx.world.isFree(this.pos.x + sx * 0.9, this.pos.y, this.pos.z + sz * 0.9, RADIUS, 1.7, 0.5) && this.mgr.nav_hasGround(this.pos.x + sx * 1.5, this.pos.y, this.pos.z + sz * 1.5)) {
          this.setDesiredVel(sx, sz, d.walk * 1.1);
        } else { this.strafeDir = -this.strafeDir; this.speedTarget = 0; this.desiredVelOverride = false; }
      } else { this.speedTarget = 0; this.desiredVelOverride = false; }
    }
    // Deckung suchen: Taktiker oft, andere nach Beschuss
    this.crouchTarget = (this.type === 'tactical' && !shooting && moveDir === 0) ? 0.5 : 0;
    this.shootGate(dt, dist, true);
    // Rolle: Deckung
    if (this.role === 'cover' && this.stateT > 1.5 && Math.random() < dt * 0.8 && this.mag > 0) { if (this.mgr.assignCover(this)) this.setState('cover'); }
    if (this.role === 'flanker' && this.stateT > 1 && this.mgr.assignFlank(this)) this.setState('flank');
    void time;
  }

  private lookAtLK(): void { if (this.hasLK) this.face(this.lastKnown.x, this.lastKnown.z); }

  private doCover(dt: number, dist: number, time: number): void {
    const p = this.mgr.ctx.player;
    const c = this.cover;
    if (!c) { this.setState('attack'); return; }
    const dToCover = Math.hypot(c.x - this.pos.x, c.z - this.pos.z);
    if (this.coverPhase === 'move') {
      this.crouchTarget = 0;
      this.repathT -= dt;
      if (this.path.length === 0 || this.pathIdx >= this.path.length) { if (dToCover > 0.8 && this.repathT <= 0) { this.setPath(c.x, c.y, c.z); this.repathT = 1; } }
      this.speedTarget = this.def.run * 0.95;
      if (this.canSee && this.reloadT < 0 && this.burstLeft > 0) this.face(p.pos.x, p.pos.z);
      if (dToCover < 0.7 || (this.stateT > 9)) { this.coverPhase = 'hide'; this.coverT = rnd(0.8, 2.0); this.path = []; this.speedTarget = 0; }
      return;
    }
    this.speedTarget = 0;
    this.path = [];
    if (this.hasLK) this.face(this.lastKnown.x, this.lastKnown.z);
    if (this.coverPhase === 'hide') {
      this.crouchTarget = 1;
      this.coverT -= dt;
      if (this.mag < this.def.mag * 0.5 && this.reloadT < 0 && this.mag < 8) this.startReload();
      if (this.coverT <= 0 && this.reloadT < 0) { this.coverPhase = 'peek'; this.coverT = rnd(1.4, 2.6); this.peeks++; this.pauseT = 0.1; }
      return;
    }
    // peek: aufstehen und feuern
    this.crouchTarget = 0.05;
    this.coverT -= dt;
    if (this.canSee) {
      this.face(p.pos.x, p.pos.z);
      this.aimErr = clamp(this.aimErr - dt * 0.4, 0, 1);
      this.shootGate(dt, dist, this.crouch < 0.3);
    } else if (this.coverT < 0.9) {
      // keine Sicht aus der Deckung → Position wechseln
      this.coverT = 0;
    }
    if (this.coverT <= 0 && this.burstLeft <= 0) {
      this.coverPhase = 'hide'; this.coverT = rnd(0.9, 2.2);
      if (this.peeks >= 3 + Math.floor(Math.random() * 2) || !this.canSee) {
        this.peeks = 0;
        // Position wechseln oder angreifen
        if (this.role === 'flanker' && this.mgr.assignFlank(this)) this.setState('flank');
        else if (Math.random() < 0.5 && this.mgr.assignCover(this)) { /* neue Deckung */ }
        else { this.setState(this.canSee ? 'attack' : 'lost'); this.path = []; this.repathT = 0; }
      }
    }
    void time;
  }

  private doFlank(dt: number, dist: number, time: number): void {
    const p = this.mgr.ctx.player;
    const t = this.flankTarget;
    if (!t) { this.setState('attack'); return; }
    this.crouchTarget = 0;
    this.repathT -= dt;
    if ((this.path.length === 0 || this.pathIdx >= this.path.length) && this.repathT <= 0) { this.setPath(t.x, t.y, t.z); this.repathT = 1.2; }
    this.speedTarget = this.def.run * 0.95;
    const dt2 = Math.hypot(t.x - this.pos.x, t.z - this.pos.z);
    // unterwegs sehen und schießen, wenn nah genug
    if (this.canSee) {
      this.face(p.pos.x, p.pos.z);
      if (dist < 16) { this.speedTarget *= 0.5; this.shootGate(dt, dist, true); }
    }
    if (dt2 < 1.6 || this.stateT > 14) { this.flankTarget = null; this.role = 'pusher'; this.setState(this.canSee ? 'attack' : 'lost'); this.path = []; this.repathT = 0; }
    void time;
  }

  private doRetreat(dt: number, dist: number, time: number): void {
    const p = this.mgr.ctx.player;
    this.crouchTarget = 0;
    if (!this.cover || this.coverPhase !== 'move') {
      if (!this.mgr.assignCover(this, true)) { this.setState('attack'); return; }
    }
    const c = this.cover!;
    this.repathT -= dt;
    if ((this.path.length === 0 || this.pathIdx >= this.path.length) && this.repathT <= 0) { this.setPath(c.x, c.y, c.z); this.repathT = 1; }
    this.speedTarget = this.def.run;
    if (this.canSee) this.face(p.pos.x, p.pos.z);
    if (Math.hypot(c.x - this.pos.x, c.z - this.pos.z) < 0.8 || this.stateT > 8) {
      // in Sicherheit: durchatmen / nachladen, dann zurück in den Kampf
      this.speedTarget = 0; this.crouchTarget = 1; this.path = [];
      if (this.mag < this.def.mag) this.startReload();
      if (this.stateT > 6.5 || (this.stateT > 4 && this.reloadT < 0)) { this.setState('cover'); this.coverPhase = 'hide'; this.coverT = 0.8; }
    }
    void dist; void time;
  }

  private doLost(dt: number): void {
    // Zur letzten bekannten Position vorrücken
    this.crouchTarget = 0;
    if (!this.hasLK) { this.setState('patrol'); return; }
    this.repathT -= dt;
    if ((this.path.length === 0 || this.pathIdx >= this.path.length) && this.repathT <= 0) { this.setPath(this.lastKnown.x, this.lastKnown.y, this.lastKnown.z); this.repathT = 1.2; }
    this.speedTarget = this.def.run * 0.8;
    this.lookAround(dt, true);
    if (Math.hypot(this.lastKnown.x - this.pos.x, this.lastKnown.z - this.pos.z) < 2.5 || this.stateT > 10) { this.setState('search'); this.searchPts = 3; this.path = []; this.repathT = 0; }
  }

  private doSearch(dt: number): void {
    this.crouchTarget = 0;
    this.repathT -= dt;
    if (this.path.length === 0 || this.pathIdx >= this.path.length) {
      this.speedTarget = 0;
      this.lookAround(dt, true);
      if (this.repathT <= 0) {
        if (this.searchPts-- <= 0) { this.setState('patrol'); this.repathT = 0; return; }
        const c = this.mgr.ctx.nav;
        if (c.randomNear(this.lastKnown.x, this.lastKnown.z, 3, 12, _v3)) this.setPath(_v3.x, _v3.y, _v3.z);
        this.repathT = rnd(1.5, 3);
      }
    } else this.speedTarget = this.def.walk * 1.2;
  }

  private lookAround(dt: number, active = false): void {
    this.lookT -= dt;
    if (this.lookT <= 0) { this.lookT = rnd(active ? 0.8 : 1.5, active ? 1.8 : 3.5); this.lookTarget = rnd(-1.0, 1.0); }
    this.lookYaw = damp(this.lookYaw, this.lookTarget, 4, dt);
  }

  /* ───────────────────────── Bewegung ───────────────────────── */
  desiredVelOverride = false;
  private dvx = 0; private dvz = 0;
  private setDesiredVel(x: number, z: number, speed: number): void { this.dvx = x * speed; this.dvz = z * speed; this.desiredVelOverride = true; this.speedTarget = speed; }

  setPath(x: number, y: number, z: number, minDist = 0): void {
    const nav = this.mgr.ctx.nav;
    const tmp: THREE.Vector3[] = [];
    if (minDist > 0 && Math.hypot(x - this.pos.x, z - this.pos.z) < minDist) { this.path = []; this.pathIdx = 0; return; }
    if (this.mgr.takePathBudget() && nav.findPath(this.pos.x, this.pos.y, this.pos.z, x, y, z, tmp, undefined, 5000)) {
      this.path = tmp; this.pathIdx = tmp.length > 1 ? 1 : 0;
    } else { this.path = []; this.pathIdx = 0; this.repathT = Math.max(this.repathT, 0.25); }
  }

  private move(dt: number): void {
    const ctx = this.mgr.ctx;
    const d = this.def;
    this.crouch = damp(this.crouch, this.crouchTarget, 8, dt);
    // Wunschgeschwindigkeit
    let tx = 0, tz = 0;
    if (this.desiredVelOverride) { tx = this.dvx; tz = this.dvz; this.desiredVelOverride = false; }
    else if (this.path.length && this.pathIdx < this.path.length && this.speedTarget > 0 && this.stagger <= 0) {
      const w = this.path[this.pathIdx];
      let dx = w.x - this.pos.x, dz = w.z - this.pos.z;
      let dl = Math.hypot(dx, dz);
      if (dl < 0.5 && this.pathIdx < this.path.length) { this.pathIdx++; if (this.pathIdx >= this.path.length) { /* Ziel erreicht */ } }
      if (this.pathIdx < this.path.length) {
        const w2 = this.path[this.pathIdx]; dx = w2.x - this.pos.x; dz = w2.z - this.pos.z; dl = Math.hypot(dx, dz) || 1;
        tx = dx / dl * this.speedTarget; tz = dz / dl * this.speedTarget;
      }
    }
    if (this.stagger > 0 || this.reloadT >= 0 && this.state === 'patrol') { tx *= 0.2; tz *= 0.2; }
    if (this.crouch > 0.6) { tx *= 0.4; tz *= 0.4; }
    // Abstand zu anderen Gegnern
    const sep = this.mgr.separation(this, _v3);
    tx += sep.x * 2.2; tz += sep.z * 2.2;
    const acc = 14;
    this.vel.x = damp(this.vel.x, tx, acc * 0.5, dt); this.vel.z = damp(this.vel.z, tz, acc * 0.5, dt);
    const sp = Math.hypot(this.vel.x, this.vel.z);
    // Drehung
    if (!this.isEngaged || this.state === 'retreat') {
      if (sp > 0.4) this.yawTarget = Math.atan2(-this.vel.x, -this.vel.z);
    } else if (sp > 1.0 && (this.state === 'flank' || this.state === 'cover') && !this.canSee) {
      this.yawTarget = Math.atan2(-this.vel.x, -this.vel.z);
    } else if (sp > 1.0 && this.state === 'attack' && !this.canSee) {
      this.yawTarget = Math.atan2(-this.vel.x, -this.vel.z);
    }
    this.yaw = dampAngle(this.yaw, this.yawTarget, 9, dt);
    // Kollision
    const h = lerp(1.8, 1.15, this.crouch);
    const ox = this.pos.x, oz = this.pos.z;
    ctx.world.moveXZ(this.pos, this.vel.x * dt, this.vel.z * dt, RADIUS, h, 0.5);
    // Feststecken erkennen
    this.stuckT += dt;
    if (this.stuckT > 0.6) {
      const moved = Math.hypot(this.pos.x - this.lastPos.x, this.pos.z - this.lastPos.z);
      if (moved < 0.15 && this.speedTarget > 0.5 && this.path.length) { this.path = []; this.repathT = 0; this.pathIdx = 0; this.vel.multiplyScalar(0.3); }
      this.lastPos.copy(this.pos); this.stuckT = 0;
    }
    void ox; void oz; void d;
    this.idleSample -= dt;
    if (this.idleSample <= 0) {
      this.idleSample = 1;
      const moved = Math.hypot(this.pos.x - this.idlePos.x, this.pos.z - this.idlePos.z);
      this.idlePos.copy(this.pos);
      this.idleT = moved < 1.0 && !this.isEngaged && !this.canSee && this.reloadT < 0 ? this.idleT + 1 : 0;
    }
    // Boden
    const g = ctx.world.groundAt(this.pos.x, this.pos.z, this.pos.y, RADIUS * 0.8, 0.55);
    const dy = g - this.pos.y;
    if (dy > 0) this.pos.y = dy < 0.6 ? this.pos.y + Math.min(dy, 6 * dt + dy * 0.3) : g;
    else this.pos.y = Math.max(g, this.pos.y - 9 * dt);
    ctx.world.clampToBounds(this.pos, 0.6);
  }

  /* ───────────────────────── Animation ───────────────────────── */
  private anim: AnimInput = { vx: 0, vz: 0, runSpeed: 4.5, crouch: 0, aimYaw: 0, aimPitch: 0, aiming: 0, reload: -1, lookYaw: 0, lookPitch: 0 };
  private aimingA = 0;

  private animate(dt: number, time: number): void {
    const p = this.mgr.ctx.player;
    const a = this.anim;
    // Geschwindigkeit in lokalen Koordinaten (vorwärts = -Z der Figur)
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    // Vorwärtsvektor f = (-s, -c), rechts r = (c, -s)
    a.vz = this.vel.x * -s + this.vel.z * -c;
    a.vx = this.vel.x * c + this.vel.z * -s;
    a.runSpeed = this.def.run;
    a.crouch = this.crouch;
    const eng = this.isEngaged || this.alertedT > 0 || this.state === 'lost' || this.state === 'search';
    this.aimingA = damp(this.aimingA, eng ? 1 : 0, 6, dt);
    a.aiming = this.aimingA;
    // Zielrichtung relativ zum Körper
    let ay = 0, ap = 0;
    if (this.isEngaged && p.alive) {
      const tgt = this.canSee ? p.chest : this.lastKnown;
      const dx = tgt.x - this.pos.x, dz = tgt.z - this.pos.z;
      ay = wrapAngle(Math.atan2(-dx, -dz) - this.yaw);
      ap = Math.atan2(tgt.y - (this.pos.y + 1.4), Math.hypot(dx, dz));
    }
    this.aimYaw = damp(this.aimYaw, clamp(ay, -1.3, 1.3), 12, dt);
    this.aimPitch = damp(this.aimPitch, clamp(ap, -0.7, 0.7), 10, dt);
    a.aimYaw = this.aimYaw; a.aimPitch = this.aimPitch;
    a.reload = this.reloadT >= 0 ? this.reloadT / this.reloadDur : -1;
    a.lookYaw = this.aimYaw + (this.isEngaged ? 0 : this.lookYaw); a.lookPitch = this.aimPitch;
    // Modell positionieren
    this.model.root.position.copy(this.pos);
    this.model.root.rotation.y = this.yaw;
    this.model.update(dt, a, time);
    this.model.root.updateMatrixWorld(true);
  }
}

const DEAD_ANIM: AnimInput = { vx: 0, vz: 0, runSpeed: 4, crouch: 0, aimYaw: 0, aimPitch: 0, aiming: 0, reload: -1, lookYaw: 0, lookPitch: 0 };
export { F };

import * as THREE from 'three';
import type { EnemyManager, Difficulty } from './EnemyManager';
import type { EnemyType } from './EnemyModel';
import type { Arena } from '../arena/Arena';
import type { Player } from '../player/Player';
import { clamp, rnd } from '../core/math';

export type WavePhase = 'idle' | 'intermission' | 'active';

export interface WaveCfg { wave: number; total: number; assault: number; tactical: number; heavy: number }

/** Wellenlogik: steigende Schwierigkeit, Zusammensetzung, Spawn-Orte mit Erreichbarkeits- und Sichtprüfung. */
export class WaveManager {
  wave = 0;
  phase: WavePhase = 'idle';
  timer = 0;
  private queue: EnemyType[] = [];
  private spawnT = 0;
  private cap = 4;
  total = 0;
  private spawned = 0;
  private maxAlive = 9;
  private valid: { x: number; z: number; zone: string; y: number }[] = [];
  private groupZone = '';
  private groupLeft = 0;
  private groupPos: { x: number; z: number } | null = null;
  private lastSpawnT = -9;
  private time = 0;

  onWaveStart: ((cfg: WaveCfg) => void) | null = null;
  onWaveClear: ((wave: number) => void) | null = null;
  onIntermission: ((seconds: number, next: number) => void) | null = null;
  onSpawn: ((type: EnemyType) => void) | null = null;

  constructor(private enemies: EnemyManager, private arena: Arena, private player: Player) {}

  setMaxAlive(n: number): void { this.maxAlive = n; }

  /** Erreichbare Spawn-Punkte bestimmen (Flutfüllung ab dem Spielerstart). */
  prepare(): void {
    const nav = this.arena.nav;
    const sp = this.arena.info.playerSpawn;
    const flood = nav.reach ? { reach: nav.reach } : null;
    this.valid.length = 0;
    const w = this.arena.world;
    for (const s of this.arena.info.spawns) {
      const n = nav.nearest(s.x, s.y ?? 0, s.z, 3, true);
      if (n < 0) continue;
      // nicht in Wänden: Knoten muss frei begehbar sein
      if (!w.isFree(nav.nx[n], nav.ny[n], nav.nz[n], 0.34, 1.7, 0.5)) continue;
      this.valid.push({ x: nav.nx[n], z: nav.nz[n], y: nav.ny[n], zone: s.zone });
    }
    // zusätzliche Punkte aus dem Gitter (Randbereiche), falls zu wenig vorhanden
    if (this.valid.length < 10 && flood) {
      for (let i = 0; i < 400 && this.valid.length < 18; i++) {
        const n = Math.floor(Math.random() * nav.count);
        if (!flood.reach[n]) continue;
        const x = nav.nx[n], z = nav.nz[n];
        if (Math.hypot(x - sp.x, z - sp.z) < 30) continue;
        this.valid.push({ x, z, y: nav.ny[n], zone: 'grid' });
      }
    }
  }

  get validSpawns(): number { return this.valid.length; }
  get remaining(): number { return this.queue.length + this.enemies.aliveCount; }
  get alive(): number { return this.enemies.aliveCount; }

  reset(): void {
    this.wave = 0; this.phase = 'idle'; this.queue.length = 0; this.timer = 0; this.spawned = 0; this.total = 0; this.groupLeft = 0;
    this.time = 0; this.lastSpawnT = -9;
  }

  start(): void {
    this.reset();
    this.beginIntermission(3.5);
  }

  private beginIntermission(sec: number): void {
    this.phase = 'intermission'; this.timer = sec;
    this.onIntermission?.(sec, this.wave + 1);
  }

  config(wave: number): WaveCfg {
    const total = Math.min(44, 5 + Math.round(wave * 2.1) + Math.floor(wave / 3));
    const heavyGuaranteed = wave % 5 === 0 ? 1 + Math.floor(wave / 10) : 0;
    const heavyP = wave < 4 ? 0 : Math.min(0.2, (wave - 3) * 0.035);
    const tacP = wave < 2 ? 0 : Math.min(0.55, 0.1 + wave * 0.05);
    let a = 0, t = 0, h = heavyGuaranteed;
    for (let i = heavyGuaranteed; i < total; i++) {
      const r = Math.random();
      if (r < heavyP) h++; else if (r < heavyP + tacP) t++; else a++;
    }
    return { wave, total, assault: a, tactical: t, heavy: h };
  }

  difficulty(): Difficulty {
    const w = this.wave;
    return { acc: clamp(0.75 + w * 0.045, 0.75, 1.7), react: clamp(1.15 - w * 0.035, 0.55, 1.15), hp: 1 + Math.min(0.6, w * 0.025) };
  }

  private startWave(): void {
    this.wave++;
    const cfg = this.config(this.wave);
    this.queue.length = 0;
    for (let i = 0; i < cfg.assault; i++) this.queue.push('assault');
    for (let i = 0; i < cfg.tactical; i++) this.queue.push('tactical');
    const heavies: EnemyType[] = [];
    for (let i = 0; i < cfg.heavy; i++) heavies.push('heavy');
    // mischen; schwere Schützen kommen etwas später
    for (let i = this.queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.queue[i], this.queue[j]] = [this.queue[j], this.queue[i]]; }
    const pos = Math.floor(this.queue.length * 0.4);
    this.queue.splice(pos, 0, ...heavies);
    this.total = this.queue.length; this.spawned = 0;
    this.cap = Math.min(this.maxAlive, 3 + Math.ceil(this.wave * 0.9));
    this.phase = 'active'; this.spawnT = 0.6; this.groupLeft = 0;
    this.onWaveStart?.(cfg);
  }

  update(dt: number): void {
    this.time += dt;
    if (this.phase === 'idle') return;
    if (this.phase === 'intermission') {
      this.timer -= dt;
      if (this.timer <= 0) this.startWave();
      return;
    }
    // aktiv
    this.spawnT -= dt;
    if (this.queue.length && this.spawnT <= 0 && this.enemies.aliveCount < this.cap) {
      if (this.spawnOne()) this.spawnT = this.groupLeft > 0 ? rnd(0.35, 0.8) : clamp(2.6 - this.wave * 0.11, 1.0, 2.6) * rnd(0.8, 1.3);
      else this.spawnT = 0.5;
    }
    if (this.queue.length === 0 && this.enemies.aliveCount === 0) {
      const w = this.wave;
      this.onWaveClear?.(w);
      this.beginIntermission(7);
    }
  }

  /** Setzt einen Gegner an einem geeigneten Punkt ein. */
  private spawnOne(): boolean {
    const p = this.player.pos;
    const type = this.queue[0];
    let pick: { x: number; z: number; y: number; zone: string } | null = null;
    if (this.groupLeft > 0 && this.groupPos) {
      // Gruppe: nahe am vorherigen Punkt
      const nav = this.arena.nav;
      const v = _tmp;
      if (nav.randomNear(this.groupPos.x, this.groupPos.z, 1.5, 4.5, v) && this.spawnOk(v.x, v.y, v.z)) pick = { x: v.x, z: v.z, y: v.y, zone: this.groupZone };
      this.groupLeft--;
    }
    if (!pick) {
      let best = -1e9;
      const w = this.arena.world;
      for (let tries = 0; tries < 8; tries++) {
        const s = this.valid[Math.floor(Math.random() * this.valid.length)];
        if (!s) break;
        const d = Math.hypot(s.x - p.x, s.z - p.z);
        if (d < 18) continue;
        if (!this.spawnOk(s.x, s.y, s.z)) continue;
        // bevorzugt außerhalb der Sicht und weit entfernt
        const seen = w.los(s.x, s.y + 1.6, s.z, p.x, p.y + 1.5, p.z);
        const score = Math.min(d, 55) * 0.6 + (seen ? -40 : 18) + Math.random() * 12;
        if (score > best) { best = score; pick = s; }
      }
    }
    if (!pick) return false;
    const yaw = Math.atan2(-(p.x - pick.x), -(p.z - pick.z));
    this.queue.shift();
    this.spawned++;
    this.enemies.spawn(type, pick.x, pick.z, yaw, this.difficulty(), 'patrol', pick.y);
    this.onSpawn?.(type);
    this.lastSpawnT = this.time;
    if (this.groupLeft <= 0 && this.queue.length > 1 && type !== 'heavy' && Math.random() < 0.55) {
      this.groupLeft = 1 + Math.floor(Math.random() * 2); this.groupPos = { x: pick.x, z: pick.z }; this.groupZone = pick.zone;
    }
    return true;
  }

  /** Festhängenden Gegner an einen freien, nicht einsehbaren Punkt versetzen. */
  relocate(e: { pos: THREE.Vector3; path: THREE.Vector3[]; pathIdx: number }): boolean {
    const p = this.player.pos, w = this.arena.world;
    for (let tries = 0; tries < 10; tries++) {
      const s = this.valid[Math.floor(Math.random() * this.valid.length)];
      if (!s || Math.hypot(s.x - p.x, s.z - p.z) < 22) continue;
      if (!this.spawnOk(s.x, s.y, s.z) || w.los(s.x, s.y + 1.6, s.z, p.x, p.y + 1.5, p.z)) continue;
      e.pos.set(s.x, s.y, s.z); e.path = []; e.pathIdx = 0;
      return true;
    }
    return false;
  }

  private spawnOk(x: number, y: number, z: number): boolean {
    for (const e of this.enemies.enemies) {
      if (e.alive && Math.hypot(e.pos.x - x, e.pos.z - z) < 1.6) return false;
    }
    return this.arena.world.isFree(x, y, z, 0.34, 1.7, 0.5);
  }
}

const _tmp = new THREE.Vector3();

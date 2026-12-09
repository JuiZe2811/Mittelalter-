import type * as THREE from 'three';
import type { Arena } from '../arena/Arena';
import type { Effects } from '../effects/Effects';
import type { Player } from '../player/Player';
import type { EnemyManager } from '../enemies/EnemyManager';
import type { Enemy } from '../enemies/Enemy';
import type { ExplosiveDef } from '../arena/Props';
import { clamp } from '../core/math';

const RADIUS = 7.5;

/** Explosive Fässer: Treffer, Kettenreaktion, Flächenschaden an Gegnern und Spieler. */
export class Hazards {
  private queue: { def: ExplosiveDef; t: number }[] = [];
  /** Wird für jede Explosion aufgerufen (Statistik, Erfolge) */
  onExplode: ((x: number, y: number, z: number, killed: number, playerHit: boolean) => void) | null = null;
  onKill: ((e: Enemy) => void) | null = null;

  constructor(private arena: Arena, private enemies: EnemyManager, private player: Player, private fx: Effects) {}

  reset(): void { this.queue.length = 0; }

  /** Ein Fass wurde getroffen. */
  hit(def: ExplosiveDef, dmg: number): void {
    if (!def.alive) return;
    def.hp -= Math.max(10, dmg);
    if (def.hp <= 0) this.schedule(def, 0.05);
    else this.fx.sparkShower(def.pos.x, def.pos.y + 0.6, def.pos.z, 6);
  }

  private schedule(def: ExplosiveDef, delay: number): void {
    for (const q of this.queue) if (q.def === def) return;
    def.hp = Math.min(def.hp, 0);
    this.queue.push({ def, t: delay });
  }

  update(dt: number): void {
    for (let i = this.queue.length - 1; i >= 0; i--) {
      const q = this.queue[i];
      q.t -= dt;
      if (q.t <= 0) { this.queue.splice(i, 1); this.explode(q.def); }
    }
  }

  private explode(def: ExplosiveDef): void {
    if (!def.alive) return;
    this.arena.killBarrel(def);
    const { x, y, z } = def.pos as THREE.Vector3;
    const cy = y + 0.5;
    this.fx.explosion(x, cy, z, 5.5);
    let killed = 0;
    this.enemies.radialDamage(x, cy, z, RADIUS, 150, (e) => { killed++; this.onKill?.(e); });
    // Spieler
    const p = this.player;
    const d = Math.hypot(p.pos.x - x, p.pos.y + 1 - cy, p.pos.z - z);
    let playerHit = false;
    if (d < RADIUS + 3) {
      p.addShake(clamp(1.2 - d / 14, 0.15, 1));
      if (d < RADIUS && p.alive) {
        const open = this.arena.world.los(x, cy, z, p.pos.x, p.pos.y + 1.2, p.pos.z);
        const k = Math.pow(1 - d / RADIUS, 1.2) * (open ? 1 : 0.2);
        const dmg = 75 * k;
        if (dmg >= 3) { p.damage(dmg, x, z); playerHit = true; }
      }
    }
    // Kettenreaktion
    for (const o of this.arena.explosives) {
      if (!o.alive || o === def) continue;
      const od = Math.hypot(o.pos.x - x, o.pos.z - z);
      if (od < 4.2) this.schedule(o, 0.1 + od * 0.07 + Math.random() * 0.08);
    }
    // Lärm
    this.enemies.noise(x, y, z, 70, true);
    this.onExplode?.(x, cy, z, killed, playerHit);
  }
}

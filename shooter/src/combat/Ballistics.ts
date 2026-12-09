import * as THREE from 'three';
import { F, Surf, type Box, type SurfId, type World } from '../arena/Collision';
import type { Arena } from '../arena/Arena';
import type { Effects } from '../effects/Effects';
import type { Enemy } from '../enemies/Enemy';
import type { ExplosiveDef, GlassPane } from '../arena/Props';

export type HitZone = 'head' | 'torso' | 'limb';

export interface ShotResult {
  kind: 'miss' | 'world' | 'enemy' | 'player';
  /** Strecke bis zum Treffer */
  t: number;
  x: number; y: number; z: number;
  nx: number; ny: number; nz: number;
  surf: SurfId;
  enemy: Enemy | null;
  zone: HitZone;
  /** Anzahl durchschlagenes Glas (für Geräusche) */
  glass: number;
  barrel: ExplosiveDef | null;
}

/** Strahl vs. Kapsel (Inigo Quilez). Gibt t oder -1 zurück. rd muss normalisiert sein. */
export function rayCapsule(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, a: THREE.Vector3, b: THREE.Vector3, r: number): number {
  const bax = b.x - a.x, bay = b.y - a.y, baz = b.z - a.z;
  const oax = ox - a.x, oay = oy - a.y, oaz = oz - a.z;
  const baba = bax * bax + bay * bay + baz * baz;
  const bard = bax * dx + bay * dy + baz * dz;
  const baoa = bax * oax + bay * oay + baz * oaz;
  const rdoa = dx * oax + dy * oay + dz * oaz;
  const oaoa = oax * oax + oay * oay + oaz * oaz;
  const A = baba - bard * bard;
  const B = baba * rdoa - baoa * bard;
  const C = baba * oaoa - baoa * baoa - r * r * baba;
  const sphere = (cx: number, cy: number, cz: number): number => {
    const ocx = ox - cx, ocy = oy - cy, ocz = oz - cz;
    const bb = dx * ocx + dy * ocy + dz * ocz;
    const cc = ocx * ocx + ocy * ocy + ocz * ocz - r * r;
    const h = bb * bb - cc;
    if (h < 0) return -1;
    const t = -bb - Math.sqrt(h);
    return t >= 0 ? t : (-bb + Math.sqrt(h) >= 0 ? 0 : -1);
  };
  if (A < 1e-8 || baba < 1e-10) {
    const t1 = sphere(a.x, a.y, a.z), t2 = sphere(b.x, b.y, b.z);
    if (t1 < 0) return t2; if (t2 < 0) return t1; return Math.min(t1, t2);
  }
  const h = B * B - A * C;
  if (h >= 0) {
    const t = (-B - Math.sqrt(h)) / A;
    const y = baoa + t * bard;
    if (y > 0 && y < baba) return t >= 0 ? t : -1;
    // Kappen
    const ts = y <= 0 ? sphere(a.x, a.y, a.z) : sphere(b.x, b.y, b.z);
    return ts;
  }
  return -1;
}

export function raySphere(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, c: THREE.Vector3, r: number): number {
  const ocx = ox - c.x, ocy = oy - c.y, ocz = oz - c.z;
  const bb = dx * ocx + dy * ocy + dz * ocz;
  const cc = ocx * ocx + ocy * ocy + ocz * ocz - r * r;
  const h = bb * bb - cc;
  if (h < 0) return -1;
  const t = -bb - Math.sqrt(h);
  return t >= 0 ? t : -1;
}

/**
 * Gemeinsame Schusslogik für Spieler und Gegner: Welttreffer, Glas, Fässer, Ziele.
 */
export class Ballistics {
  onGlassBreak: ((p: GlassPane) => void) | null = null;
  onBarrelHit: ((d: ExplosiveDef, dmg: number) => void) | null = null;
  /** Ziele (Gegner) – wird vom Spiel gesetzt */
  enemyRay: ((ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number, out: { enemy: Enemy; t: number; zone: HitZone } | null) => { enemy: Enemy; t: number; zone: HitZone } | null) | null = null;
  playerRay: ((ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number) => number) | null = null;
  private res: ShotResult = { kind: 'miss', t: 0, x: 0, y: 0, z: 0, nx: 0, ny: 1, nz: 0, surf: Surf.Concrete, enemy: null, zone: 'torso', glass: 0, barrel: null };

  constructor(private world: World, private arena: Arena, private fx: Effects) {}

  /**
   * Verfolgt einen Strahl. target: 'enemies' (Spielerschuss) oder 'player' (Gegnerschuss).
   * Gibt eine wiederverwendete Struktur zurück.
   */
  trace(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number, target: 'enemies' | 'player', damage = 0): ShotResult {
    const r = this.res;
    r.kind = 'miss'; r.enemy = null; r.glass = 0; r.barrel = null; r.t = maxT;
    r.x = ox + dx * maxT; r.y = oy + dy * maxT; r.z = oz + dz * maxT;
    let travelled = 0;
    let ignore: Box | null = null;
    for (let iter = 0; iter < 4; iter++) {
      const remaining = maxT - travelled;
      const hw = this.world.raycast(ox, oy, oz, dx, dy, dz, remaining, F.BULLET | F.GLASS, true, ignore);
      const tW = hw ? hw.t : remaining;
      // Ziele vor der Wand?
      if (target === 'enemies' && this.enemyRay) {
        const e = this.enemyRay(ox, oy, oz, dx, dy, dz, tW, null);
        if (e) {
          r.kind = 'enemy'; r.enemy = e.enemy; r.zone = e.zone; r.t = travelled + e.t;
          r.x = ox + dx * e.t; r.y = oy + dy * e.t; r.z = oz + dz * e.t;
          r.nx = -dx; r.ny = -dy; r.nz = -dz; r.surf = Surf.Flesh;
          return r;
        }
      } else if (target === 'player' && this.playerRay) {
        const t = this.playerRay(ox, oy, oz, dx, dy, dz, tW);
        if (t >= 0) {
          r.kind = 'player'; r.t = travelled + t;
          r.x = ox + dx * t; r.y = oy + dy * t; r.z = oz + dz * t; r.nx = -dx; r.ny = -dy; r.nz = -dz; r.surf = Surf.Flesh;
          return r;
        }
      }
      if (!hw) { r.kind = 'miss'; r.t = maxT; r.x = ox + dx * remaining; r.y = oy + dy * remaining; r.z = oz + dz * remaining; return r; }
      const box = hw.box;
      // Glas: zerbricht, Kugel fliegt weiter
      if (box && (box.flags & F.GLASS) && box.ref) {
        const pane = box.ref as GlassPane;
        if (!pane.broken) {
          this.arena.breakGlass(pane);
          this.onGlassBreak?.(pane);
          this.fx.glassBreak(hw.x, hw.y, hw.z, hw.nx, hw.nz, 1.2, 1.0);
          r.glass++;
        }
        ox = hw.x + dx * 0.02; oy = hw.y + dy * 0.02; oz = hw.z + dz * 0.02;
        travelled += hw.t + 0.02;
        ignore = box;
        continue;
      }
      r.kind = 'world'; r.t = travelled + hw.t;
      r.x = hw.x; r.y = hw.y; r.z = hw.z; r.nx = hw.nx; r.ny = hw.ny; r.nz = hw.nz;
      r.surf = hw.ground ? Surf.Concrete : (box ? box.surf : Surf.Concrete);
      if (box && box.tag === 'explosive' && box.ref) {
        r.barrel = box.ref as ExplosiveDef;
        this.onBarrelHit?.(r.barrel, damage);
      }
      return r;
    }
    return r;
  }
}

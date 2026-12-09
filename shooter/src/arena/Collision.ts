import * as THREE from 'three';

/** Oberflächenarten (Treffer-Effekte, Schritt-Sounds) */
export const Surf = { Concrete: 0, Metal: 1, Wood: 2, Glass: 3, Dirt: 4, Sand: 5, Flesh: 6, Water: 7 } as const;
export type SurfId = (typeof Surf)[keyof typeof Surf];

/** Blockier-Flags */
export const F = { MOVE: 1, BULLET: 2, SIGHT: 4, GLASS: 8, ALL: 7 } as const;

export interface Box {
  id: number;
  x0: number; y0: number; z0: number; x1: number; y1: number; z1: number;
  flags: number;
  surf: SurfId;
  enabled: boolean;
  tag?: string;
  /** frei nutzbar (z. B. Fass-Referenz, Fenster-Mesh) */
  ref?: unknown;
}

export interface RayHit { t: number; nx: number; ny: number; nz: number; box: Box | null; x: number; y: number; z: number; ground: boolean }

const CELL = 8;

/**
 * AABB-Kollisionswelt mit Raster-Broadphase. Alle Bewegungen und Treffer laufen hierüber.
 */
export class World {
  readonly boxes: Box[] = [];
  minX = -64; minZ = -56; maxX = 72; maxZ = 56;
  private gw = 0; private gh = 0;
  private grid: Box[][] = [];
  private stamp = new Int32Array(0);
  private stampN = 0;
  /** Höhe des Bodens (Standard-Ebene) */
  floorY = 0;
  private built = false;

  add(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, flags: number = F.ALL, surf: SurfId = Surf.Concrete, tag?: string): Box {
    const b: Box = { id: this.boxes.length, x0: Math.min(x0, x1), y0: Math.min(y0, y1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), y1: Math.max(y0, y1), z1: Math.max(z0, z1), flags, surf, enabled: true, tag };
    this.boxes.push(b);
    if (this.built) this.insert(b);
    return b;
  }

  addCenter(cx: number, cy: number, cz: number, w: number, h: number, d: number, flags: number = F.ALL, surf: SurfId = Surf.Concrete, tag?: string): Box {
    return this.add(cx - w / 2, cy - h / 2, cz - d / 2, cx + w / 2, cy + h / 2, cz + d / 2, flags, surf, tag);
  }

  build(): void {
    this.gw = Math.ceil((this.maxX - this.minX) / CELL); this.gh = Math.ceil((this.maxZ - this.minZ) / CELL);
    this.grid = Array.from({ length: this.gw * this.gh }, () => []);
    this.built = true;
    for (const b of this.boxes) this.insert(b);
    this.stamp = new Int32Array(this.boxes.length + 4096);
  }

  private insert(b: Box): void {
    const cx0 = Math.max(0, Math.floor((b.x0 - this.minX) / CELL)), cx1 = Math.min(this.gw - 1, Math.floor((b.x1 - this.minX) / CELL));
    const cz0 = Math.max(0, Math.floor((b.z0 - this.minZ) / CELL)), cz1 = Math.min(this.gh - 1, Math.floor((b.z1 - this.minZ) / CELL));
    for (let z = cz0; z <= cz1; z++) for (let x = cx0; x <= cx1; x++) this.grid[z * this.gw + x].push(b);
    if (this.stamp.length < this.boxes.length) this.stamp = new Int32Array(this.boxes.length + 4096);
  }

  /** Alle aktiven Boxen, die das XZ-Rechteck berühren. */
  query(x0: number, z0: number, x1: number, z1: number, out: Box[]): Box[] {
    out.length = 0;
    const cx0 = Math.max(0, Math.floor((x0 - this.minX) / CELL)), cx1 = Math.min(this.gw - 1, Math.floor((x1 - this.minX) / CELL));
    const cz0 = Math.max(0, Math.floor((z0 - this.minZ) / CELL)), cz1 = Math.min(this.gh - 1, Math.floor((z1 - this.minZ) / CELL));
    this.stampN++;
    for (let z = cz0; z <= cz1; z++) {
      for (let x = cx0; x <= cx1; x++) {
        for (const b of this.grid[z * this.gw + x]) {
          if (this.stamp[b.id] === this.stampN || !b.enabled) continue;
          this.stamp[b.id] = this.stampN;
          if (b.x1 > x0 && b.x0 < x1 && b.z1 > z0 && b.z0 < z1) out.push(b);
        }
      }
    }
    return out;
  }

  private tmp: Box[] = [];

  /**
   * Bewegt eine Kapsel-Näherung (Quadrat der Halbbreite r) horizontal und löst Kollisionen achsenweise.
   * pos = Fußpunkt. Boxen, deren Oberkante ≤ y+stepH ist, blockieren nicht (Stufen).
   * Gibt Bitmaske zurück: 1 = X blockiert, 2 = Z blockiert.
   */
  moveXZ(pos: { x: number; y: number; z: number }, dx: number, dz: number, r: number, h: number, stepH: number, flagMask: number = F.MOVE): number {
    let blocked = 0;
    const dist = Math.hypot(dx, dz);
    const n = Math.max(1, Math.ceil(dist / (r * 0.8)));
    const sx = dx / n, sz = dz / n;
    for (let i = 0; i < n; i++) {
      if (sx !== 0) { pos.x += sx; if (this.pushOut(pos, r, h, stepH, 0, flagMask)) { blocked |= 1; } }
      if (sz !== 0) { pos.z += sz; if (this.pushOut(pos, r, h, stepH, 1, flagMask)) { blocked |= 2; } }
    }
    return blocked;
  }

  private pushOut(pos: { x: number; y: number; z: number }, r: number, h: number, stepH: number, axis: 0 | 1, flagMask: number): boolean {
    const list = this.query(pos.x - r, pos.z - r, pos.x + r, pos.z + r, this.tmp);
    let hit = false;
    const yLo = pos.y + stepH + 0.001, yHi = pos.y + h - 0.02;
    for (const b of list) {
      if (!(b.flags & flagMask)) continue;
      if (b.y1 <= yLo || b.y0 >= yHi) continue;
      // Überlappung?
      const ox0 = pos.x + r - b.x0, ox1 = b.x1 - (pos.x - r);
      const oz0 = pos.z + r - b.z0, oz1 = b.z1 - (pos.z - r);
      if (ox0 <= 0 || ox1 <= 0 || oz0 <= 0 || oz1 <= 0) continue;
      if (axis === 0) pos.x += ox0 < ox1 ? -ox0 : ox1;
      else pos.z += oz0 < oz1 ? -oz0 : oz1;
      hit = true;
    }
    return hit;
  }

  /** Höhe der höchsten Standfläche unter dem Fußpunkt (innerhalb stepH nach oben). */
  groundAt(x: number, z: number, y: number, r: number, stepH: number): number {
    let g = this.floorY;
    const list = this.query(x - r, z - r, x + r, z + r, this.tmp);
    const lim = y + stepH + 0.001;
    for (const b of list) {
      if (!(b.flags & F.MOVE)) continue;
      if (b.y1 <= lim && b.y1 > g) g = b.y1;
    }
    return g;
  }

  /** Niedrigste Unterkante über dem Kopf (Deckenprüfung). Gibt Infinity zurück, wenn frei. */
  ceilingAt(x: number, z: number, yTop: number, r: number): number {
    let c = Infinity;
    const list = this.query(x - r, z - r, x + r, z + r, this.tmp);
    for (const b of list) {
      if (!(b.flags & F.MOVE)) continue;
      if (b.y0 >= yTop - 0.02 && b.y0 < c) c = b.y0;
    }
    return c;
  }

  /** Prüft, ob der Quader (Spieler-Hülle) frei von blockierenden Boxen ist. */
  isFree(x: number, y: number, z: number, r: number, h: number, stepH: number, flagMask: number = F.MOVE): boolean {
    const list = this.query(x - r, z - r, x + r, z + r, this.tmp);
    for (const b of list) {
      if (!(b.flags & flagMask)) continue;
      if (b.y1 <= y + stepH + 0.001 || b.y0 >= y + h - 0.02) continue;
      return false;
    }
    return true;
  }

  private _hit: RayHit = { t: 0, nx: 0, ny: 0, nz: 0, box: null, x: 0, y: 0, z: 0, ground: false };

  /**
   * Strahl gegen alle Boxen mit passendem Flag (+ Bodenebene optional).
   * Gibt eine geteilte RayHit-Struktur zurück (nicht aufbewahren!) oder null.
   */
  raycast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number, mask: number = F.BULLET, ground = true, ignore?: Box | null): RayHit | null {
    let bestT = maxT, best: Box | null = null, bnx = 0, bny = 0, bnz = 0;
    // Gitter-Traversierung in XZ
    const ex = ox + dx * maxT, ez = oz + dz * maxT;
    let cx = Math.floor((ox - this.minX) / CELL), cz = Math.floor((oz - this.minZ) / CELL);
    const cex = Math.floor((ex - this.minX) / CELL), cez = Math.floor((ez - this.minZ) / CELL);
    const stepX = dx > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
    const tDX = dx !== 0 ? Math.abs(CELL / dx) : Infinity, tDZ = dz !== 0 ? Math.abs(CELL / dz) : Infinity;
    let tMX = dx !== 0 ? ((dx > 0 ? (cx + 1) * CELL + this.minX - ox : cx * CELL + this.minX - ox) / dx) : Infinity;
    let tMZ = dz !== 0 ? ((dz > 0 ? (cz + 1) * CELL + this.minZ - oz : cz * CELL + this.minZ - oz) / dz) : Infinity;
    this.stampN++;
    let guard = 0;
    for (;;) {
      if (cx >= 0 && cx < this.gw && cz >= 0 && cz < this.gh) {
        for (const b of this.grid[cz * this.gw + cx]) {
          if (this.stamp[b.id] === this.stampN || !b.enabled || !(b.flags & mask) || b === ignore) continue;
          this.stamp[b.id] = this.stampN;
          // Slab-Test
          let tmin = 0, tmax = bestT, nx = 0, ny = 0, nz = 0, ok = true;
          // X
          if (dx !== 0) {
            const inv = 1 / dx; let t1 = (b.x0 - ox) * inv, t2 = (b.x1 - ox) * inv, n = -1;
            if (t1 > t2) { const s = t1; t1 = t2; t2 = s; n = 1; }
            if (t1 > tmin) { tmin = t1; nx = n; ny = 0; nz = 0; }
            if (t2 < tmax) tmax = t2;
            if (tmin > tmax) ok = false;
          } else if (ox < b.x0 || ox > b.x1) ok = false;
          if (ok) {
            if (dy !== 0) {
              const inv = 1 / dy; let t1 = (b.y0 - oy) * inv, t2 = (b.y1 - oy) * inv, n = -1;
              if (t1 > t2) { const s = t1; t1 = t2; t2 = s; n = 1; }
              if (t1 > tmin) { tmin = t1; nx = 0; ny = n; nz = 0; }
              if (t2 < tmax) tmax = t2;
              if (tmin > tmax) ok = false;
            } else if (oy < b.y0 || oy > b.y1) ok = false;
          }
          if (ok) {
            if (dz !== 0) {
              const inv = 1 / dz; let t1 = (b.z0 - oz) * inv, t2 = (b.z1 - oz) * inv, n = -1;
              if (t1 > t2) { const s = t1; t1 = t2; t2 = s; n = 1; }
              if (t1 > tmin) { tmin = t1; nx = 0; ny = 0; nz = n; }
              if (t2 < tmax) tmax = t2;
              if (tmin > tmax) ok = false;
            } else if (oz < b.z0 || oz > b.z1) ok = false;
          }
          if (ok && tmin < bestT && tmax >= 0) {
            if (tmin >= 0 && (nx !== 0 || ny !== 0 || nz !== 0)) { bestT = tmin; best = b; bnx = nx; bny = ny; bnz = nz; }
          }
        }
      }
      if ((cx === cex && cz === cez) || ++guard > 512) break;
      if (tMX < tMZ) { if (tMX > bestT) break; cx += stepX; tMX += tDX; }
      else { if (tMZ > bestT) break; cz += stepZ; tMZ += tDZ; }
    }
    let ground0 = false;
    if (ground && dy < 0) {
      const tg = (this.floorY - oy) / dy;
      if (tg >= 0 && tg < bestT) { bestT = tg; best = null; bnx = 0; bny = 1; bnz = 0; ground0 = true; }
    }
    if (!best && !ground0) return null;
    const h = this._hit;
    h.t = bestT; h.nx = bnx; h.ny = bny; h.nz = bnz; h.box = best; h.ground = ground0;
    h.x = ox + dx * bestT; h.y = oy + dy * bestT; h.z = oz + dz * bestT;
    return h;
  }

  /** Sichtlinie (nur SIGHT-Flag, Glas blockiert nicht). */
  lineOfSight(a: THREE.Vector3, b: THREE.Vector3): boolean {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const d = Math.hypot(dx, dy, dz);
    if (d < 1e-4) return true;
    const h = this.raycast(a.x, a.y, a.z, dx / d, dy / d, dz / d, d - 0.05, F.SIGHT, true);
    return h === null;
  }

  los(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const d = Math.hypot(dx, dy, dz);
    if (d < 1e-4) return true;
    return this.raycast(ax, ay, az, dx / d, dy / d, dz / d, d - 0.05, F.SIGHT, true) === null;
  }

  /** Nächster Punkt innerhalb des Spielfelds (verhindert Verlassen der Karte). */
  clampToBounds(p: { x: number; z: number }, margin = 0.5): void {
    p.x = Math.min(this.maxX - margin, Math.max(this.minX + margin, p.x));
    p.z = Math.min(this.maxZ - margin, Math.max(this.minZ + margin, p.z));
  }
}

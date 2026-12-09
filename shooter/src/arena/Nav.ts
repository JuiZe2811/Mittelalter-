import * as THREE from 'three';
import { World, F, type Box } from './Collision';

export interface CoverPoint { node: number; x: number; y: number; z: number; dx: number; dz: number; high: boolean }

const MAXL = 4;
const STEP = 0.55;
/** Höhentoleranz auf Treppen (Stufen steigen ~0,62 m pro Rasterzelle) */
const STEP_STAIRS = 0.8;
const BODY = 1.75;

/**
 * Begehbarkeits-Raster (1 m) mit mehreren Ebenen (Boden, Mezzanine, Containerdächer …).
 * A*-Pfadsuche mit Pfadglättung und vorberechneten Deckungspunkten.
 */
export class NavGrid {
  readonly cell = 1;
  minX = -42; minZ = -44;
  w = 102; h = 90;
  count = 0;
  nx: Float32Array = new Float32Array(0);
  ny: Float32Array = new Float32Array(0);
  nz: Float32Array = new Float32Array(0);
  nbr: Int32Array = new Int32Array(0);
  /** Zusatzkosten (Nähe zu Wänden) */
  cost: Float32Array = new Float32Array(0);
  private cellNodes: Int32Array = new Int32Array(0);
  private cellCount: Uint8Array = new Uint8Array(0);
  covers: CoverPoint[] = [];
  private coverBuckets = new Map<number, CoverPoint[]>();
  // A*-Arbeitsspeicher
  private g: Float32Array = new Float32Array(0);
  private parent: Int32Array = new Int32Array(0);
  private stampArr: Uint32Array = new Uint32Array(0);
  private closed: Uint32Array = new Uint32Array(0);
  private stampN = 0;
  private heapF: number[] = [];
  private heapN: number[] = [];
  /** Gesperrte Knoten (z. B. kurzzeitig durch Fässer o. Ä.) */
  blocked: Uint8Array = new Uint8Array(0);
  /** Knoten auf Treppen */
  stair: Uint8Array = new Uint8Array(0);
  /** Von der Hauptfläche (Spielerstart) erreichbare Knoten */
  reach: Uint8Array | null = null;

  constructor(private world: World) {}

  build(): void {
    const { w, h, cell } = this;
    const nodesX: number[] = [], nodesY: number[] = [], nodesZ: number[] = [];
    const stairIdx: number[] = [];
    this.cellNodes = new Int32Array(w * h * MAXL).fill(-1);
    this.cellCount = new Uint8Array(w * h);
    const hr = 0.46;
    const tmp: Box[] = [];
    for (let iz = 0; iz < h; iz++) {
      for (let ix = 0; ix < w; ix++) {
        const cx = this.minX + (ix + 0.5) * cell, cz = this.minZ + (iz + 0.5) * cell;
        const boxes = this.world.query(cx - hr, cz - hr, cx + hr, cz + hr, tmp).filter((b) => b.flags & F.MOVE);
        const cands: number[] = [0];
        const stairH: number[] = [];
        for (const b of boxes) {
          if (b.tag === 'fence' || b.tag === 'railing' || b.tag === 'glass') continue;
          const isStairs = b.tag === 'stairs';
          if (!isStairs && (b.x1 - b.x0 < 0.8 || b.z1 - b.z0 < 0.8)) continue;
          if (cx < b.x0 || cx > b.x1 || cz < b.z0 || cz > b.z1) continue;
          if (b.y1 > 0.05 && b.y1 < 9) { cands.push(b.y1); if (isStairs) stairH.push(b.y1); }
        }
        cands.sort((a, b) => a - b);
        const used: number[] = [];
        for (const hgt of cands) {
          if (used.some((u) => Math.abs(u - hgt) < 0.05)) continue;
          let ok = true;
          for (const b of boxes) {
            if (b.y1 > hgt + STEP && b.y0 < hgt + BODY) { ok = false; break; }
          }
          // Ist der Mittelpunkt von einer Box überdeckt, die den Standpunkt umschließt?
          if (ok && hgt === 0) {
            for (const b of boxes) { if (cx >= b.x0 && cx <= b.x1 && cz >= b.z0 && cz <= b.z1 && b.y0 <= 0.05 && b.y1 > 0.05) { ok = false; break; } }
          }
          if (!ok) continue;
          used.push(hgt);
          const l = this.cellCount[iz * w + ix];
          if (l >= MAXL) continue;
          this.cellNodes[(iz * w + ix) * MAXL + l] = nodesX.length;
          this.cellCount[iz * w + ix] = l + 1;
          if (stairH.some((sh) => Math.abs(sh - hgt) < 0.01)) stairIdx.push(nodesX.length);
          nodesX.push(cx); nodesY.push(hgt); nodesZ.push(cz);
        }
      }
    }
    this.count = nodesX.length;
    this.nx = Float32Array.from(nodesX); this.ny = Float32Array.from(nodesY); this.nz = Float32Array.from(nodesZ);
    this.nbr = new Int32Array(this.count * 8).fill(-1);
    this.cost = new Float32Array(this.count);
    this.blocked = new Uint8Array(this.count);
    this.stair = new Uint8Array(this.count);
    for (const i of stairIdx) this.stair[i] = 1;
    this.g = new Float32Array(this.count); this.parent = new Int32Array(this.count);
    this.stampArr = new Uint32Array(this.count); this.closed = new Uint32Array(this.count);
    // Kanten
    const DIRS: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (let n = 0; n < this.count; n++) {
      const ix = Math.floor((this.nx[n] - this.minX) / cell), iz = Math.floor((this.nz[n] - this.minZ) / cell);
      const y = this.ny[n];
      let near = 0;
      const tol = this.stair[n] ? STEP_STAIRS : STEP;
      for (let d = 0; d < 8; d++) {
        const [dx, dz] = DIRS[d];
        const m = this.nodeAt(ix + dx, iz + dz, y, tol);
        if (m < 0) { near++; continue; }
        if (dx !== 0 && dz !== 0) {
          const a = this.nodeAt(ix + dx, iz, y, tol), b = this.nodeAt(ix, iz + dz, y, tol);
          if (a < 0 || b < 0) continue;
        }
        // Sichtprüfung (dünne Wände zwischen Zellen)
        const ax = this.nx[n], az = this.nz[n], bx = this.nx[m], bz = this.nz[m];
        const hy = Math.max(y, this.ny[m]) + 0.9;
        const len = Math.hypot(bx - ax, bz - az);
        if (this.world.raycast(ax, hy, az, (bx - ax) / len, 0, (bz - az) / len, len, F.MOVE, false)) { near++; continue; }
        this.nbr[n * 8 + d] = m;
      }
      this.cost[n] = near > 0 ? 0.35 + near * 0.05 : 0;
    }
    this.buildCovers();
  }

  /** Knoten in Zelle (ix,iz), dessen Höhe am besten zu y passt (max. STEP Abstand). */
  nodeAt(ix: number, iz: number, y: number, tol = STEP): number {
    if (ix < 0 || iz < 0 || ix >= this.w || iz >= this.h) return -1;
    const base = (iz * this.w + ix) * MAXL;
    let best = -1, bd = tol + 0.001;
    for (let l = 0; l < this.cellCount[iz * this.w + ix]; l++) {
      const id = this.cellNodes[base + l];
      const d = Math.abs(this.ny[id] - y);
      if (d <= bd) { bd = d; best = id; }
    }
    return best;
  }

  /** Nächstgelegener Knoten (spiralförmige Suche). */
  nearest(x: number, y: number, z: number, maxR = 8, onlyReach = false): number {
    const ix = Math.floor((x - this.minX) / this.cell), iz = Math.floor((z - this.minZ) / this.cell);
    let best = -1, bd = Infinity;
    for (let r = 0; r <= maxR; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
          const cx = ix + dx, cz = iz + dz;
          if (cx < 0 || cz < 0 || cx >= this.w || cz >= this.h) continue;
          const base = (cz * this.w + cx) * MAXL;
          for (let l = 0; l < this.cellCount[cz * this.w + cx]; l++) {
            const id = this.cellNodes[base + l];
            if (this.blocked[id]) continue;
            if (onlyReach && this.reach && !this.reach[id]) continue;
            const ddx = this.nx[id] - x, ddz = this.nz[id] - z, ddy = (this.ny[id] - y) * 2.0;
            const d = ddx * ddx + ddz * ddz + ddy * ddy;
            if (d < bd) { bd = d; best = id; }
          }
        }
      }
      if (best >= 0 && bd < (r * 0.8) ** 2) break;
    }
    return best;
  }

  // ───────── A* ─────────
  private heapPush(f: number, n: number): void {
    const F = this.heapF, N = this.heapN;
    let i = F.length;
    F.push(f); N.push(n);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (F[p] <= F[i]) break;
      [F[p], F[i]] = [F[i], F[p]]; [N[p], N[i]] = [N[i], N[p]];
      i = p;
    }
  }
  private heapPop(): number {
    const F = this.heapF, N = this.heapN;
    const top = N[0];
    const lf = F.pop()!, ln = N.pop()!;
    if (F.length) {
      F[0] = lf; N[0] = ln;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1, r = l + 1;
        let m = i;
        if (l < F.length && F[l] < F[m]) m = l;
        if (r < F.length && F[r] < F[m]) m = r;
        if (m === i) break;
        [F[m], F[i]] = [F[i], F[m]]; [N[m], N[i]] = [N[i], N[m]];
        i = m;
      }
    }
    return top;
  }

  /** Pfad von A nach B. Liefert Wegpunkte (ohne Start) oder null. avoid = optionaler Zusatzkosten-Callback je Knoten. */
  findPath(ax: number, ay: number, az: number, bx: number, by: number, bz: number, out: THREE.Vector3[], avoid?: (node: number) => number, maxExpand = 6000): boolean {
    out.length = 0;
    const s = this.nearest(ax, ay, az, 4, true), e = this.nearest(bx, by, bz, 8, true);
    if (s < 0 || e < 0) return false;
    if (s === e) { out.push(new THREE.Vector3(this.nx[e], this.ny[e], this.nz[e])); return true; }
    this.stampN++;
    const st = this.stampN;
    this.heapF.length = 0; this.heapN.length = 0;
    this.g[s] = 0; this.parent[s] = -1; this.stampArr[s] = st;
    this.heapPush(0, s);
    const ex = this.nx[e], ey = this.ny[e], ez = this.nz[e];
    let found = false, expanded = 0;
    while (this.heapN.length) {
      const n = this.heapPop();
      if (this.closed[n] === st) continue;
      this.closed[n] = st;
      if (n === e) { found = true; break; }
      if (++expanded > maxExpand) break;
      const gx = this.nx[n], gy = this.ny[n], gz = this.nz[n];
      for (let d = 0; d < 8; d++) {
        const m = this.nbr[n * 8 + d];
        if (m < 0 || this.blocked[m] || this.closed[m] === st) continue;
        const dx = this.nx[m] - gx, dz = this.nz[m] - gz;
        let step = (dx !== 0 && dz !== 0) ? 1.4142 : 1;
        step += Math.abs(this.ny[m] - gy) * 0.4 + this.cost[m] + (avoid ? avoid(m) : 0);
        const ng = this.g[n] + step;
        if (this.stampArr[m] !== st || ng < this.g[m]) {
          this.stampArr[m] = st; this.g[m] = ng; this.parent[m] = n;
          const hx = Math.abs(this.nx[m] - ex), hz = Math.abs(this.nz[m] - ez);
          const hh = Math.max(hx, hz) + 0.4142 * Math.min(hx, hz) + Math.abs(this.ny[m] - ey) * 0.4;
          this.heapPush(ng + hh, m);
        }
      }
    }
    if (!found) return false;
    const rev: number[] = [];
    for (let n = e; n >= 0 && n !== s; n = this.parent[n]) rev.push(n);
    rev.reverse();
    // Glätten
    let i = -1;
    let cur = s;
    while (i < rev.length - 1) {
      let j = Math.min(rev.length - 1, i + 14);
      for (; j > i + 1; j--) if (this.canWalk(cur, rev[j])) break;
      out.push(new THREE.Vector3(this.nx[rev[j]], this.ny[rev[j]], this.nz[rev[j]]));
      cur = rev[j]; i = j;
    }
    return true;
  }

  /** Gerade begehbar? (Knoten entlang der Linie müssen existieren und höhenstetig sein) */
  canWalk(a: number, b: number): boolean {
    const ax = this.nx[a], az = this.nz[a], bx = this.nx[b], bz = this.nz[b];
    const len = Math.hypot(bx - ax, bz - az);
    const steps = Math.ceil(len / 0.5);
    let y = this.ny[a];
    for (let k = 1; k < steps; k++) {
      const t = k / steps;
      const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      const ix = Math.floor((x - this.minX) / this.cell), iz = Math.floor((z - this.minZ) / this.cell);
      const m = this.nodeAt(ix, iz, y);
      if (m < 0 || this.blocked[m]) return false;
      // Lücke zwischen benachbarten Zellen (Kanten müssen existieren) – grobe Prüfung über Zellmitte
      y = this.ny[m];
      // Stufen: maximale Höhenänderung pro Schritt
    }
    return Math.abs(y - this.ny[b]) <= STEP + 0.01;
  }

  // ───────── Deckung ─────────
  private buildCovers(): void {
    this.covers = [];
    const DIRS: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7071, 0.7071], [-0.7071, 0.7071], [0.7071, -0.7071], [-0.7071, -0.7071]];
    for (let n = 0; n < this.count; n++) {
      const ix = Math.floor((this.nx[n] - this.minX) / this.cell), iz = Math.floor((this.nz[n] - this.minZ) / this.cell);
      if (((ix + iz) & 1) !== 0) continue;
      if (this.cost[n] > 0.9 || this.stair[n]) continue;
      const x = this.nx[n], y = this.ny[n], z = this.nz[n];
      let added = 0;
      for (const [dx, dz] of DIRS) {
        if (added >= 2) break;
        const lo = this.world.raycast(x, y + 0.7, z, dx, 0, dz, 1.1, F.BULLET, false);
        if (!lo) continue;
        const hi = this.world.raycast(x, y + 1.6, z, dx, 0, dz, 1.1, F.BULLET, false);
        const cp: CoverPoint = { node: n, x, y, z, dx, dz, high: !!hi };
        this.covers.push(cp);
        added++;
      }
    }
    this.coverBuckets.clear();
    for (const c of this.covers) {
      const k = this.bucketKey(c.x, c.z);
      let l = this.coverBuckets.get(k);
      if (!l) { l = []; this.coverBuckets.set(k, l); }
      l.push(c);
    }
  }

  private bucketKey(x: number, z: number): number {
    return (Math.floor((x - this.minX) / 8) + 100) * 1000 + (Math.floor((z - this.minZ) / 8) + 100);
  }

  /** Deckungspunkte im Umkreis. */
  coversNear(x: number, z: number, r: number, out: CoverPoint[]): CoverPoint[] {
    out.length = 0;
    const x0 = Math.floor((x - r - this.minX) / 8), x1 = Math.floor((x + r - this.minX) / 8);
    const z0 = Math.floor((z - r - this.minZ) / 8), z1 = Math.floor((z + r - this.minZ) / 8);
    const r2 = r * r;
    for (let bz = z0; bz <= z1; bz++) for (let bx = x0; bx <= x1; bx++) {
      const l = this.coverBuckets.get((bx + 100) * 1000 + (bz + 100));
      if (!l) continue;
      for (const c of l) { const dx = c.x - x, dz = c.z - z; if (dx * dx + dz * dz <= r2) out.push(c); }
    }
    return out;
  }

  /** Zufälliger begehbarer Punkt im Ring um (x,z). */
  randomNear(x: number, z: number, rMin: number, rMax: number, out: THREE.Vector3, tries = 14): boolean {
    for (let i = 0; i < tries; i++) {
      const a = Math.random() * Math.PI * 2, r = rMin + Math.random() * (rMax - rMin);
      const n = this.nearest(x + Math.cos(a) * r, 0, z + Math.sin(a) * r, 2, true);
      if (n >= 0) { out.set(this.nx[n], this.ny[n], this.nz[n]); return true; }
    }
    return false;
  }

  /** Hauptfläche bestimmen (Flutfüllung ab dem Spielerstart). */
  computeReach(x: number, z: number): number {
    const st = this.nearest(x, 0, z, 4);
    if (st < 0) { this.reach = null; return 0; }
    const fc = this.floodCount(st);
    this.reach = fc.reach;
    return fc.n;
  }

  /** Flächenfüllung ab einem Knoten: Anzahl erreichbarer Knoten (Qualitätsprüfung der Karte). */
  floodCount(start: number): { reach: Uint8Array; n: number } {
    const reach = new Uint8Array(this.count);
    const q = [start]; reach[start] = 1; let n = 1;
    while (q.length) {
      const c = q.pop()!;
      for (let d = 0; d < 8; d++) { const m = this.nbr[c * 8 + d]; if (m >= 0 && !reach[m]) { reach[m] = 1; n++; q.push(m); } }
    }
    return { reach, n };
  }
}

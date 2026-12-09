import * as THREE from 'three';
import { ArenaBuilder } from './ArenaBuilder';
import { Environment } from './Environment';
import { F, Surf, type Box } from './Collision';
import { Rng } from '../core/math';

export interface ExplosiveDef { mesh: THREE.Mesh; box: Box; hp: number; pos: THREE.Vector3; alive: boolean }
export interface GlassPane { mesh: THREE.Mesh; box: Box; broken: boolean; pos: THREE.Vector3 }

/** Gemeinsamer Zustand beim Aufbau von Props. */
export class PropCtx {
  readonly sandbag: THREE.Matrix4[] = [];
  readonly barrels: { m: THREE.Matrix4; color: THREE.Color }[] = [];
  readonly explosives: ExplosiveDef[] = [];
  readonly glass: GlassPane[] = [];
  readonly rocks: THREE.Matrix4[] = [];
  readonly cones: { m: THREE.Matrix4; color: THREE.Color }[] = [];
  private stencilCount = 0;
  constructor(readonly b: ArenaBuilder, readonly env: Environment, readonly rng: Rng) {}

  /** Beschriftetes Material (gecacht über Schlüssel). */
  stencil(key: string, text: string, opts: Parameters<ArenaBuilder['lib']['stencil']>[1] = {}): string {
    const k = 'st_' + key;
    if (!this.b.lib.extra[k]) { this.b.lib.extra[k] = this.b.lib.stencil(text, opts); this.stencilCount++; }
    return k;
  }

  /** Flaches Schild/Aufkleber. normal: Richtung, in die das Schild zeigt. */
  sign(x: number, y: number, z: number, w: number, h: number, axis: 'x' | 'z', sgn: 1 | -1, key: string, text: string, opts: Parameters<PropCtx['stencil']>[2] = {}): void {
    const m = this.stencil(key, text, { w: 256, h: Math.max(64, Math.round(256 * h / w)), ...opts });
    if (axis === 'z') this.b.deco(x, y, z + sgn * 0.01, w, h, 0.02, m, { cast: false, detail: true });
    else this.b.deco(x + sgn * 0.01, y, z, 0.02, h, w, m, { cast: false, detail: true });
  }

  /** Glasscheibe (einzelnes Mesh, damit zerstörbar). */
  pane(cx: number, cy: number, cz: number, w: number, h: number, axis: 'x' | 'z'): GlassPane {
    const g = new THREE.PlaneGeometry(w, h);
    const mesh = new THREE.Mesh(g, this.b.lib.extra.glass);
    if (axis === 'x') mesh.rotation.y = Math.PI / 2;
    mesh.position.set(cx, cy, cz);
    mesh.renderOrder = 2;
    this.b.group.add(mesh);
    const hw = axis === 'z' ? w / 2 : 0.04, hd = axis === 'x' ? w / 2 : 0.04;
    const box = this.b.world.add(cx - hw, cy - h / 2, cz - hd, cx + hw, cy + h / 2, cz + hd, F.MOVE | F.GLASS, Surf.Glass, 'glass');
    const p: GlassPane = { mesh, box, broken: false, pos: new THREE.Vector3(cx, cy, cz) };
    box.ref = p;
    this.glass.push(p);
    return p;
  }
}

export const PAL = {
  containers: [0x8a3b2a, 0x2f4a68, 0x3d5a3a, 0xb08a2e, 0x6e7378, 0xc9c4b8, 0x6a2a24, 0x3a3f44, 0x9a5a2a],
  olive: 0x4a5236, tan: 0x9b8a62, dark: 0x25282b, grey: 0x6b7075, yellow: 0xd9a21b, orange: 0xd8641c, red: 0xa32a22, blue: 0x2a4f7a, white: 0xd7d9d6,
};

// ───────────────────────── Wände mit Öffnungen ─────────────────────────
export interface Opening { a0: number; a1: number; y0: number; y1: number; glass?: boolean; frame?: boolean; sill?: boolean }

/**
 * Wand entlang einer Achse. axis 'x': Wand verläuft entlang X bei z=fixed; 'z': entlang Z bei x=fixed.
 * thickness wird symmetrisch um fixed angeordnet.
 */
export function wall(c: PropCtx, axis: 'x' | 'z', fixed: number, a0: number, a1: number, y0: number, y1: number, t: number, mat: string, ops: Opening[] = [], color?: number, upperMat?: string, splitY = 0, upperColor?: number): void {
  const b = c.b;
  const sorted = [...ops].sort((p, q) => p.a0 - q.a0);
  const seg = (s0: number, s1: number, ya: number, yb: number): void => {
    if (s1 - s0 < 0.01 || yb - ya < 0.01) return;
    const put = (ya2: number, yb2: number, m: string): void => {
      const col = m === upperMat ? (upperColor ?? color) : color;
      if (axis === 'x') b.boxMM(s0, ya2, fixed - t / 2, s1, yb2, fixed + t / 2, m, { color: col });
      else b.boxMM(fixed - t / 2, ya2, s0, fixed + t / 2, yb2, s1, m, { color: col });
    };
    if (upperMat && splitY > ya && splitY < yb) { put(ya, splitY, mat); put(splitY, yb, upperMat); } else put(ya, yb, upperMat && ya >= splitY ? upperMat : mat);
  };
  let cur = a0;
  for (const o of sorted) {
    seg(cur, o.a0, y0, y1);
    seg(o.a0, o.a1, y0, o.y0); // Brüstung
    seg(o.a0, o.a1, o.y1, y1); // Sturz
    const mid = (o.a0 + o.a1) / 2, w = o.a1 - o.a0, h = o.y1 - o.y0, cy = (o.y0 + o.y1) / 2;
    if (o.glass) {
      if (axis === 'x') c.pane(mid, cy, fixed, w, h, 'z'); else c.pane(fixed, cy, mid, w, h, 'x');
    }
    if (o.frame !== false && (o.glass || o.frame)) {
      const ft = 0.07;
      const frame = (x0: number, yy0: number, x1: number, yy1: number): void => {
        if (axis === 'x') b.boxMM(x0, yy0, fixed - t / 2 - 0.03, x1, yy1, fixed + t / 2 + 0.03, 'steel', { col: false, color: 0x2b2e31, detail: true });
        else b.boxMM(fixed - t / 2 - 0.03, yy0, x0, fixed + t / 2 + 0.03, yy1, x1, 'steel', { col: false, color: 0x2b2e31, detail: true });
      };
      frame(o.a0, o.y0, o.a1, o.y0 + ft); frame(o.a0, o.y1 - ft, o.a1, o.y1);
      frame(o.a0, o.y0, o.a0 + ft, o.y1); frame(o.a1 - ft, o.y0, o.a1, o.y1);
      // Sprossen
      if (o.glass && w > 1.6) frame(mid - ft / 2, o.y0, mid + ft / 2, o.y1);
      if (o.glass && h > 1.4) frame(o.a0, cy - ft / 2, o.a1, cy + ft / 2);
    }
    cur = o.a1;
  }
  seg(cur, a1, y0, y1);
}

// ───────────────────────── Container ─────────────────────────
export function container(c: PropCtx, x: number, z: number, yaw: number, o: { len?: number; y?: number; color?: number; door?: boolean; label?: string; rust?: number } = {}): void {
  const b = c.b;
  const L = o.len ?? 12.19, W = 2.44, H = 2.59, y0 = o.y ?? 0;
  const color = o.color ?? c.rng.pick(PAL.containers);
  b.push(x, y0, z, yaw);
  // Körper (Kollision)
  b.box(0, H / 2, 0, L, H, W, 'corrugated', { color, uvJitter: true, surf: Surf.Metal });
  const dark = 0x2a2d30;
  // Eckpfosten
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.deco(sx * (L / 2 - 0.08), H / 2, sz * (W / 2 - 0.08), 0.18, H + 0.02, 0.18, 'steel', { color: dark, detail: true });
  // Ober-/Unterträger
  for (const sz of [-1, 1]) {
    b.deco(0, H - 0.07, sz * (W / 2 + 0.01), L - 0.2, 0.14, 0.05, 'steel', { color: dark, detail: true });
    b.deco(0, 0.07, sz * (W / 2 + 0.01), L - 0.2, 0.14, 0.05, 'steel', { color: dark, detail: true });
  }
  for (const sx of [-1, 1]) {
    b.deco(sx * (L / 2 + 0.01), H - 0.07, 0, 0.05, 0.14, W - 0.2, 'steel', { color: dark, detail: true });
    b.deco(sx * (L / 2 + 0.01), 0.07, 0, 0.05, 0.14, W - 0.2, 'steel', { color: dark, detail: true });
  }
  // Türseite (+X): Verriegelungsstangen, Griffe, Mittelfuge
  const doorX = L / 2 + 0.03;
  b.deco(doorX, H / 2, 0, 0.03, H - 0.3, 0.04, 'steel', { color: dark, detail: true });
  for (const zz of [-0.88, -0.5, 0.5, 0.88]) {
    b.cyl(doorX + 0.03, H / 2, zz, 0.018, 0.018, H - 0.34, 'steel', 6, { color: 0x6a6e72, detail: true, col: false });
    b.deco(doorX + 0.06, H / 2 + 0.05, zz, 0.06, 0.22, 0.06, 'steel', { color: 0x8a8e92, detail: true });
  }
  // Beschriftung
  const code = o.label ?? `KST ${Math.floor(1000 + c.rng.next() * 8999)}-${Math.floor(c.rng.next() * 9)}`;
  const mk = c.stencil('ct' + (Math.floor(c.rng.next() * 6)), code, { w: 256, h: 64, fg: '#e6e2d4' });
  b.deco(-L / 2 + 1.6, H - 0.35, W / 2 + 0.02, 2.2, 0.28, 0.02, mk, { cast: false, detail: true });
  b.deco(L / 2 - 2.4, H - 0.35, -W / 2 - 0.02, 2.2, 0.28, 0.02, mk, { cast: false, detail: true });
  b.pop();
}

// ───────────────────────── Barrieren ─────────────────────────
export function jersey(c: PropCtx, x: number, z: number, yaw: number, len = 3.0, color = 0x8e8c86): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  b.extrude([[-0.3, 0], [0.3, 0], [0.3, 0.2], [0.18, 0.5], [0.1, 0.82], [-0.1, 0.82], [-0.18, 0.5], [-0.3, 0.2]], len, 'concrete', { color, uvJitter: true, surf: Surf.Concrete });
  b.world.add(...(() => { const bb = new THREE.Box3(new THREE.Vector3(-0.3, 0, -len / 2), new THREE.Vector3(0.3, 0.82, len / 2)).applyMatrix4(b.matrix); return [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z] as [number, number, number, number, number, number]; })(), F.ALL, Surf.Concrete, 'barrier');
  // Rest-Farbe an den Enden (Hazard)
  b.deco(0, 0.4, len / 2 + 0.005, 0.5, 0.12, 0.01, 'hazard', { cast: false, detail: true });
  b.pop();
}

export function blastWall(c: PropCtx, x: number, z: number, yaw: number, len = 3.2, h = 3.6): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  b.box(0, h / 2, 0, 0.55, h, len, 'concrete', { color: 0x9a9892, uvJitter: true });
  b.box(0, 0.25, 0, 1.4, 0.5, len, 'concrete', { color: 0x9a9892, uvJitter: true });
  b.deco(0, h - 0.2, 0, 0.62, 0.1, len + 0.04, 'steel', { color: 0x333333, detail: true });
  b.pop();
}

export function sandbags(c: PropCtx, x: number, z: number, yaw: number, len: number, rows: number, bagL = 0.62): void {
  const b = c.b;
  const bagW = 0.34, bagH = 0.2;
  b.push(x, 0, z, yaw);
  const n = Math.floor(len / bagL);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < n; i++) {
      const off = (r % 2) * bagL * 0.5;
      p.set(-len / 2 + (i + 0.5) * bagL + off - (r % 2 ? 0 : 0), bagH * (r + 0.5), (c.rng.next() - 0.5) * 0.05);
      if (p.x > len / 2) continue;
      q.setFromEuler(new THREE.Euler((c.rng.next() - 0.5) * 0.1, (c.rng.next() - 0.5) * 0.14, (c.rng.next() - 0.5) * 0.08));
      s.set(bagL * 0.5 * (0.95 + c.rng.next() * 0.1), bagH * 0.55, bagW * 0.5);
      m.compose(p.clone().applyMatrix4(b.matrix.clone()), q.clone().premultiply(new THREE.Quaternion().setFromRotationMatrix(b.matrix)), s);
      c.sandbag.push(m.clone());
    }
  }
  const bb = new THREE.Box3(new THREE.Vector3(-len / 2, 0, -bagW / 2), new THREE.Vector3(len / 2, bagH * rows, bagW / 2)).applyMatrix4(b.matrix);
  b.world.add(bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z, F.ALL, Surf.Sand, 'sandbags');
  b.pop();
}

// ───────────────────────── Kisten / Paletten / Fässer ─────────────────────────
export function crate(c: PropCtx, x: number, y: number, z: number, s: number, yaw: number, color = 0xffffff): void {
  const b = c.b;
  b.push(x, y, z, yaw);
  b.box(0, s / 2, 0, s, s, s, 'wood', { color, uvJitter: true, surf: Surf.Wood });
  const e = 0.07, dark = 0x4a3a26;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.deco(sx * (s / 2 - e / 2), s / 2, sz * (s / 2 - e / 2), e, s + 0.02, e, 'wood', { color: dark, detail: true });
  for (const yy of [e / 2, s - e / 2]) {
    b.deco(0, yy, s / 2 + 0.005, s, e, 0.02, 'wood', { color: dark, detail: true }); b.deco(0, yy, -s / 2 - 0.005, s, e, 0.02, 'wood', { color: dark, detail: true });
    b.deco(s / 2 + 0.005, yy, 0, 0.02, e, s, 'wood', { color: dark, detail: true }); b.deco(-s / 2 - 0.005, yy, 0, 0.02, e, s, 'wood', { color: dark, detail: true });
  }
  // Diagonale Latte
  const d = new THREE.Vector3(-s / 2 + e, e, s / 2 + 0.012), d2 = new THREE.Vector3(s / 2 - e, s - e, s / 2 + 0.012);
  b.rod(b.toWorld(d.x, d.y, d.z), b.toWorld(d2.x, d2.y, d2.z), 0.035, 'wood', 4, { color: dark, detail: true });
  b.pop();
}

export function ammoCrate(c: PropCtx, x: number, y: number, z: number, yaw: number): void {
  const b = c.b;
  b.push(x, y, z, yaw);
  b.box(0, 0.17, 0, 0.7, 0.34, 0.32, 'paint', { color: 0x4f5a3a, uvJitter: true, surf: Surf.Metal });
  b.deco(0, 0.35, 0, 0.72, 0.03, 0.34, 'paint', { color: 0x3d4630, detail: true });
  b.deco(0, 0.4, 0, 0.06, 0.05, 0.12, 'steel', { color: 0x222222, detail: true });
  b.pop();
}

export function pallet(c: PropCtx, x: number, z: number, yaw: number, stack = 0, cargoColor = 0xb89a68): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  for (const sx of [-0.5, 0, 0.5]) b.box(sx, 0.07, 0, 0.12, 0.1, 1.0, 'wood', { color: 0xaa9070, surf: Surf.Wood, col: false, detail: true });
  for (let i = 0; i < 6; i++) b.deco(0, 0.14, -0.45 + i * 0.18, 1.2, 0.03, 0.12, 'wood', { color: 0xb09a74, detail: true });
  if (stack > 0) {
    for (let i = 0; i < stack; i++) b.box(0, 0.16 + 0.3 + i * 0.6, 0, 1.12, 0.6, 0.92, 'paint', { color: i % 2 ? cargoColor : 0xa88d5c, uvJitter: true, surf: Surf.Wood });
    b.deco(0, 0.16 + stack * 0.3, 0, 1.14, stack * 0.6, 0.94, 'rubber', { color: 0xc0c5c8, cast: false, detail: true });
  } else b.world.add(...(() => { const bb = new THREE.Box3(new THREE.Vector3(-0.6, 0, -0.5), new THREE.Vector3(0.6, 0.16, 0.5)).applyMatrix4(b.matrix); return [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z] as [number, number, number, number, number, number]; })(), F.MOVE, Surf.Wood);
  b.pop();
}

let barrelGeo: THREE.BufferGeometry | null = null;
export function getBarrelGeo(): THREE.BufferGeometry {
  if (barrelGeo) return barrelGeo;
  const pts: THREE.Vector2[] = [];
  const add = (r: number, y: number): void => { pts.push(new THREE.Vector2(r, y)); };
  add(0, 0); add(0.255, 0); add(0.28, 0.02); add(0.28, 0.07); add(0.262, 0.09);
  add(0.262, 0.27); add(0.275, 0.29); add(0.275, 0.33); add(0.262, 0.35);
  add(0.262, 0.53); add(0.275, 0.55); add(0.275, 0.59); add(0.262, 0.61);
  add(0.262, 0.79); add(0.28, 0.82); add(0.28, 0.87); add(0.26, 0.89); add(0.22, 0.89); add(0.215, 0.87); add(0.12, 0.87); add(0.1, 0.89); add(0, 0.89);
  const g = new THREE.LatheGeometry(pts, 20);
  const cnt = g.attributes.position.count;
  const col = new Float32Array(cnt * 3).fill(1);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  barrelGeo = g;
  return g;
}

export function barrel(c: PropCtx, x: number, z: number, color: number, tilt = 0): void {
  const b = c.b;
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, c.rng.next() * 6.28, tilt)), new THREE.Vector3(1, 1, 1));
  c.barrels.push({ m, color: new THREE.Color(color) });
  b.world.add(x - 0.27, 0, z - 0.27, x + 0.27, 0.89, z + 0.27, F.ALL, Surf.Metal, 'barrel');
}

export function explosiveBarrel(c: PropCtx, x: number, z: number, y = 0): void {
  const g = getBarrelGeo().clone();
  const col = g.attributes.color as THREE.BufferAttribute, pos = g.attributes.position as THREE.BufferAttribute;
  const red = new THREE.Color(0xb3231a), yel = new THREE.Color(0xe6b422);
  for (let i = 0; i < pos.count; i++) {
    const yy = pos.getY(i);
    const k = yy > 0.35 && yy < 0.5 ? yel : red;
    col.setXYZ(i, k.r, k.g, k.b);
  }
  const mesh = new THREE.Mesh(g, c.b.lib.mats.paint);
  mesh.position.set(x, y, z);
  mesh.rotation.y = c.rng.next() * 6.28;
  mesh.castShadow = true; mesh.receiveShadow = true;
  c.b.group.add(mesh);
  const box = c.b.world.add(x - 0.27, y, z - 0.27, x + 0.27, y + 0.89, z + 0.27, F.ALL, Surf.Metal, 'explosive');
  const def: ExplosiveDef = { mesh, box, hp: 40, pos: new THREE.Vector3(x, y + 0.45, z), alive: true };
  box.ref = def;
  c.explosives.push(def);
  // Warnsymbol (leuchtendes Dreieck-Band)
  c.b.deco(x, y + 0.9, z, 0.001, 0.001, 0.001, 'paint', { cast: false });
}

// ───────────────────────── Regale ─────────────────────────
export function shelf(c: PropCtx, x: number, z: number, yaw: number, len: number, depth = 0.9, h = 3.0, levels = 4): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  const bay = 2.0;
  const nb = Math.max(1, Math.round(len / bay));
  const bw = len / nb;
  const blue = 0x2c4a73, orange = 0xc8601c;
  for (let i = 0; i <= nb; i++) for (const sz of [-1, 1]) b.deco(-len / 2 + i * bw, h / 2, sz * (depth / 2 - 0.03), 0.06, h, 0.06, 'paint', { color: blue, detail: true });
  for (let l = 0; l < levels; l++) {
    const yy = 0.15 + (l * (h - 0.3)) / (levels - 1);
    for (let i = 0; i < nb; i++) {
      b.deco(-len / 2 + (i + 0.5) * bw, yy, 0, bw - 0.02, 0.05, depth, 'paint', { color: orange, detail: true });
      // Ladung
      const r = c.rng;
      let xx = -len / 2 + i * bw + 0.15;
      while (xx < -len / 2 + (i + 1) * bw - 0.35 && l < levels) {
        if (r.chance(0.18)) { xx += 0.4; continue; }
        const bwid = 0.3 + r.next() * 0.35, bh = 0.2 + r.next() * 0.3;
        const kind = r.next();
        const col = kind < 0.4 ? 0xa88d5c : kind < 0.65 ? 0x4f5a3a : kind < 0.85 ? 0x6a6e72 : 0x9a3b2a;
        b.deco(xx + bwid / 2, yy + 0.025 + bh / 2, (r.next() - 0.5) * 0.15, bwid, bh, depth * 0.7, kind < 0.4 ? 'wood' : 'paint', { color: col, detail: true, uvJitter: true });
        xx += bwid + 0.06;
      }
    }
  }
  // Rückwand (Streben)
  b.world.add(...(() => { const bb = new THREE.Box3(new THREE.Vector3(-len / 2, 0, -depth / 2), new THREE.Vector3(len / 2, h, depth / 2)).applyMatrix4(b.matrix); return [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z] as [number, number, number, number, number, number]; })(), F.MOVE | F.BULLET, Surf.Metal, 'shelf');
  b.pop();
}

// ───────────────────────── Rohre / Kabel ─────────────────────────
export function pipeRun(c: PropCtx, pts: [number, number, number][], r = 0.12, color = 0x4a5a4a, bracketsTo?: 'floor' | 'none'): void {
  const b = c.b;
  const vs = pts.map((p) => new THREE.Vector3(...p));
  for (let i = 0; i < vs.length - 1; i++) {
    b.rod(vs[i], vs[i + 1], r, 'steel', 10, { color, detail: false, cast: false });
    const len = vs[i].distanceTo(vs[i + 1]);
    // Flansche
    const dir = vs[i + 1].clone().sub(vs[i]).normalize();
    for (let t = 1.5; t < len - 0.3; t += 3) {
      const p = vs[i].clone().addScaledVector(dir, t);
      b.rod(p.clone().addScaledVector(dir, -0.04), p.clone().addScaledVector(dir, 0.04), r * 1.35, 'steel', 8, { color: 0x333638, detail: true, cast: false });
    }
  }
  for (let i = 1; i < vs.length - 1; i++) b.sphere(vs[i].x, vs[i].y, vs[i].z, r * 1.02, 'steel', { color, cast: false });
  if (bracketsTo === 'floor') for (let i = 0; i < vs.length - 1; i++) {
    const len = vs[i].distanceTo(vs[i + 1]);
    for (let t = 1; t < len; t += 2.5) { const p = vs[i].clone().lerp(vs[i + 1], t / len); b.deco(p.x, p.y / 2, p.z, 0.06, p.y, 0.06, 'steel', { color: 0x2d3033, detail: true }); }
  }
}

export function cable(c: PropCtx, a: [number, number, number], bb: [number, number, number], sag = 0.5, r = 0.025, mat = 'cable'): void {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...bb);
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; const p = va.clone().lerp(vb, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push(p); }
  c.b.tube(pts, r, mat, { cast: false, seg: 24, detail: true });
}

// ───────────────────────── Treppen / Geländer / Leitern ─────────────────────────
/** Gerade Treppe. dir: Richtung des Aufstiegs ('+x','-x','+z','-z'). (x0,z0) = untere Kante Mitte. */
export function stairs(c: PropCtx, x0: number, z0: number, dir: '+x' | '-x' | '+z' | '-z', width: number, rise: number, steps: number, run: number, mat = 'tread', color = 0x55595d, railing = true): void {
  const b = c.b;
  const sh = rise / steps, tr = run / steps;
  const dx = dir === '+x' ? 1 : dir === '-x' ? -1 : 0, dz = dir === '+z' ? 1 : dir === '-z' ? -1 : 0;
  for (let i = 0; i < steps; i++) {
    const cx = x0 + dx * (i + 0.5) * tr, cz = z0 + dz * (i + 0.5) * tr;
    const h = (i + 1) * sh;
    const w = dx !== 0 ? tr : width, d = dz !== 0 ? tr : width;
    // Solider Block (Kollision) – Optik: Trittplatte + Setzstufe
    b.world.add(cx - w / 2, 0, cz - d / 2, cx + w / 2, h, cz + d / 2, F.ALL, Surf.Metal, 'stairs');
    b.deco(cx, h - 0.03, cz, w, 0.06, d, mat, { color, detail: false, uvJitter: false });
    b.deco(cx, h / 2 - 0.02, cz, w - 0.01, h - 0.05, d - 0.01, 'steel', { color: 0x30343a, cast: i % 3 === 0 });
  }
  // Wangen (Stringer) als schräge Balken
  const a = new THREE.Vector3(x0, 0, z0), e = new THREE.Vector3(x0 + dx * run, rise, z0 + dz * run);
  for (const s of [-1, 1]) {
    const off = new THREE.Vector3(dz !== 0 ? s * (width / 2 + 0.03) : 0, 0, dx !== 0 ? s * (width / 2 + 0.03) : 0);
    b.rod(a.clone().add(off).setY(0.1), e.clone().add(off).setY(rise + 0.12), 0.08, 'steel', 6, { color: 0x25282b, cast: false });
  }
  if (railing) {
    for (const s of [-1, 1]) {
      const off = new THREE.Vector3(dz !== 0 ? s * (width / 2 + 0.05) : 0, 0, dx !== 0 ? s * (width / 2 + 0.05) : 0);
      const p0 = a.clone().add(off), p1 = e.clone().add(off);
      b.rod(p0.clone().setY(1.0), p1.clone().setY(rise + 1.0), 0.025, 'steel', 6, { color: 0xc8a21e, cast: false, detail: true });
      b.rod(p0.clone().setY(0.55), p1.clone().setY(rise + 0.55), 0.02, 'steel', 6, { color: 0xc8a21e, cast: false, detail: true });
      for (let i = 0; i <= steps; i += 3) {
        const t = i / steps; const p = p0.clone().lerp(p1, t);
        b.deco(p.x, p.y + 0.5 - 0.0, p.z, 0.04, 1.0, 0.04, 'steel', { color: 0xc8a21e, detail: true });
      }
    }
  }
}

/** Geländer (nur Bewegung blockiert). */
export function railing(c: PropCtx, x0: number, z0: number, x1: number, z1: number, y: number, h = 1.1, color = 0xc8a21e): void {
  const b = c.b;
  const a = new THREE.Vector3(x0, y, z0), e = new THREE.Vector3(x1, y, z1);
  const len = a.distanceTo(e);
  const dir = e.clone().sub(a).normalize();
  const n = Math.max(1, Math.round(len / 1.6));
  for (let i = 0; i <= n; i++) { const p = a.clone().lerp(e, i / n); b.deco(p.x, y + h / 2, p.z, 0.05, h, 0.05, 'steel', { color, detail: true }); }
  b.rod(a.clone().setY(y + h), e.clone().setY(y + h), 0.03, 'steel', 6, { color, detail: true, cast: false });
  b.rod(a.clone().setY(y + h * 0.5), e.clone().setY(y + h * 0.5), 0.02, 'steel', 6, { color, detail: true, cast: false });
  const horiz = Math.abs(dir.x) > Math.abs(dir.z);
  // Fußleiste
  if (horiz) b.deco((x0 + x1) / 2, y + 0.07, (z0 + z1) / 2, len, 0.14, 0.03, 'steel', { color: 0x30343a, detail: true });
  else b.deco((x0 + x1) / 2, y + 0.07, (z0 + z1) / 2, 0.03, 0.14, len, 'steel', { color: 0x30343a, detail: true });
  const t = 0.05;
  b.world.add(Math.min(x0, x1) - t, y, Math.min(z0, z1) - t, Math.max(x0, x1) + t, y + h, Math.max(z0, z1) + t, F.MOVE, Surf.Metal, 'railing');
}

export function ladder(c: PropCtx, x: number, z: number, axis: 'x' | 'z', sgn: 1 | -1, h: number): void {
  const b = c.b;
  const dx = axis === 'x' ? sgn : 0, dz = axis === 'z' ? sgn : 0;
  for (const s of [-1, 1]) b.deco(x + (dz !== 0 ? s * 0.2 : 0), h / 2, z + (dx !== 0 ? s * 0.2 : 0), 0.04, h, 0.04, 'steel', { color: 0x3b3f44, detail: true });
  for (let y = 0.3; y < h; y += 0.3) b.deco(x, y, z, dz !== 0 ? 0.4 : 0.03, 0.03, dx !== 0 ? 0.4 : 0.03, 'steel', { color: 0x3b3f44, detail: true });
}

// ───────────────────────── Fahrzeuge ─────────────────────────
function wheel(b: ArenaBuilder, x: number, y: number, z: number, r: number, w: number): void {
  b.pushEuler(x, y, z, Math.PI / 2, 0, 0);
  b.cyl(0, 0, 0, r, r, w, 'rubber', 16, { col: false, color: 0x161616 });
  b.cyl(0, w * 0.52, 0, r * 0.55, r * 0.55, 0.04, 'steel', 12, { col: false, color: 0x55595d, detail: true });
  b.cyl(0, -w * 0.52, 0, r * 0.55, r * 0.55, 0.04, 'steel', 12, { col: false, color: 0x55595d, detail: true });
  b.pop();
}

export function truck(c: PropCtx, x: number, z: number, yaw: number, o: { color?: number; burnt?: boolean; tilt?: number } = {}): void {
  const b = c.b;
  const col = o.color ?? 0x4a5236;
  const burnt = o.burnt ?? false;
  const cc = burnt ? 0x1f1c1a : col;
  b.push(x, 0, z, yaw);
  if (o.tilt) b.pushEuler(0, 0, 0, 0, 0, o.tilt);
  // Rahmen
  b.box(0, 0.75, 0, 7.4, 0.28, 1.5, 'steel', { color: 0x1d1f21, col: false });
  // Fahrerhaus
  b.box(2.5, 1.9, 0, 2.0, 1.9, 2.3, 'paint', { color: cc, col: false, uvJitter: true });
  b.box(3.35, 1.1, 0, 0.7, 0.9, 2.3, 'paint', { color: cc, col: false });
  b.box(3.7, 0.95, 0, 0.25, 0.5, 2.0, 'steel', { color: 0x222426, col: false });
  // Scheiben (dunkel)
  b.deco(3.46, 2.25, 0, 0.04, 0.85, 1.9, 'paint', { color: burnt ? 0x050505 : 0x1a2a30, cast: false });
  b.deco(2.5, 2.35, 1.16, 1.4, 0.7, 0.03, 'paint', { color: 0x1a2a30, cast: false });
  b.deco(2.5, 2.35, -1.16, 1.4, 0.7, 0.03, 'paint', { color: 0x1a2a30, cast: false });
  // Ladefläche + Plane
  b.box(-1.15, 1.15, 0, 4.6, 0.12, 2.4, 'wood', { color: 0x5a4a32, col: false });
  for (const s of [-1, 1]) b.deco(-1.15, 1.55, s * 1.2, 4.6, 0.8, 0.08, 'steel', { color: cc, cast: true });
  if (burnt) {
    for (let i = 0; i < 4; i++) b.rod(new THREE.Vector3(...b.toWorld(-3.2 + i * 1.4, 1.2, -1.15).toArray()), new THREE.Vector3(...b.toWorld(-3.2 + i * 1.4, 3.2, -0.9).toArray()), 0.04, 'steel', 5, { color: 0x201c18, cast: false });
  } else {
    b.box(-1.15, 2.55, 0, 4.7, 1.6, 2.4, 'burlap', { color: 0x59603f, col: false, uvJitter: true });
    b.deco(-1.15, 3.38, 0, 4.7, 0.06, 2.2, 'burlap', { color: 0x59603f });
  }
  // Räder
  for (const wx of [3.0, -0.7, -2.5]) for (const wz of [-1.05, 1.05]) wheel(b, wx, 0.55, wz, 0.55, 0.38);
  if (!burnt) { b.deco(3.82, 1.15, 0.8, 0.06, 0.18, 0.28, 'lampWarm', { cast: false }); b.deco(3.82, 1.15, -0.8, 0.06, 0.18, 0.28, 'lampWarm', { cast: false }); }
  if (o.tilt) b.pop();
  b.pop();
  // Kollision: Kabine + Aufbau
  const bb1 = new THREE.Box3(new THREE.Vector3(-3.7, 0.2, -1.2), new THREE.Vector3(3.9, 2.9, 1.2));
  const m = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z);
  bb1.applyMatrix4(m);
  b.world.add(bb1.min.x, bb1.min.y, bb1.min.z, bb1.max.x, bb1.max.y, bb1.max.z, F.ALL, Surf.Metal, 'truck');
  if (burnt) c.env.emitter('smoke', new THREE.Vector3(x + Math.cos(yaw) * 3, 2.2, z - Math.sin(yaw) * 3), 4, 1.3);
}

export function apc(c: PropCtx, x: number, z: number, yaw: number, o: { color?: number; burnt?: boolean; y?: number; turret?: boolean } = {}): void {
  const b = c.b;
  const col = o.burnt ? 0x211e1c : (o.color ?? 0x56603f);
  const y0 = o.y ?? 0;
  b.push(x, y0, z, yaw);
  // Wanne: Seitenprofil (X vorne) extrudiert über Breite
  b.pushEuler(0, 0, 0, 0, 0, 0);
  const prof: [number, number][] = [[-3.4, 0.5], [3.0, 0.5], [3.6, 0.95], [3.6, 1.55], [2.2, 2.05], [-3.4, 2.05]];
  b.pushEuler(0, 0, 0, 0, Math.PI / 2, 0);
  b.extrude(prof.map(([px, py]) => [px, py] as [number, number]), 2.9, 'paint', { color: col, col: false, uvJitter: true });
  b.pop();
  b.pop();
  // Untergurt / Panzerplatten
  b.box(0, 0.55, 0, 6.8, 0.2, 3.0, 'steel', { color: 0x181a1c, col: false });
  for (const s of [-1, 1]) b.deco(0, 1.3, s * 1.47, 6.2, 0.8, 0.07, 'steel', { color: 0x2f3430, detail: true });
  // Turm
  if (o.turret !== false) {
    b.cyl(-0.4, 2.2, 0, 0.9, 1.0, 0.3, 'paint', 16, { color: col, col: false });
    b.box(-0.4, 2.55, 0, 1.5, 0.45, 1.3, 'paint', { color: col, col: false });
    b.rod(new THREE.Vector3(...b.toWorld(0.2, 2.62, 0.3).toArray()), new THREE.Vector3(...b.toWorld(2.6, 2.68, 0.3).toArray()), 0.07, 'steel', 8, { color: 0x181a1c, cast: true });
    b.rod(new THREE.Vector3(...b.toWorld(0.1, 2.5, -0.3).toArray()), new THREE.Vector3(...b.toWorld(1.9, 2.52, -0.3).toArray()), 0.04, 'steel', 8, { color: 0x181a1c, cast: false });
  }
  // Räder (4 Achsen)
  for (const wx of [-2.4, -0.8, 0.8, 2.4]) for (const wz of [-1.6, 1.6]) wheel(b, wx, 0.6, wz, 0.6, 0.5);
  // Luken
  b.deco(-2.0, 2.1, 0, 0.9, 0.08, 0.9, 'steel', { color: 0x2b2f2c, detail: true });
  b.pop();
  const bb1 = new THREE.Box3(new THREE.Vector3(-3.5, y0, -1.6), new THREE.Vector3(3.7, y0 + 2.7, 1.6));
  bb1.applyMatrix4(new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z));
  b.world.add(bb1.min.x, bb1.min.y, bb1.min.z, bb1.max.x, bb1.max.y, bb1.max.z, F.ALL, Surf.Metal, 'apc');
  if (o.burnt) c.env.emitter('smoke', new THREE.Vector3(x, y0 + 2.5, z), 5, 1.5);
}

export function jeep(c: PropCtx, x: number, z: number, yaw: number, color = 0x6a6f52, burnt = false): void {
  const b = c.b;
  const col = burnt ? 0x1d1b19 : color;
  b.push(x, 0, z, yaw);
  b.box(0, 0.75, 0, 3.9, 0.5, 1.7, 'paint', { color: col, col: false, uvJitter: true });
  b.box(0.9, 1.15, 0, 1.4, 0.4, 1.6, 'paint', { color: col, col: false });
  b.box(-0.3, 1.45, 0, 0.1, 0.9, 1.6, 'paint', { color: col, col: false });
  b.box(-1.2, 1.1, 0, 1.4, 0.7, 1.6, 'paint', { color: col, col: false });
  b.deco(0.2, 1.1, 0, 0.7, 0.2, 1.3, 'rubber', { color: 0x222222 });
  for (const wx of [1.25, -1.25]) for (const wz of [-0.85, 0.85]) wheel(b, wx, 0.4, wz, 0.4, 0.3);
  if (!burnt) { b.deco(1.97, 0.9, 0.55, 0.05, 0.16, 0.2, 'lampWarm', { cast: false }); b.deco(1.97, 0.9, -0.55, 0.05, 0.16, 0.2, 'lampWarm', { cast: false }); }
  b.pop();
  const bb = new THREE.Box3(new THREE.Vector3(-2, 0.1, -0.95), new THREE.Vector3(2, 1.9, 0.95)).applyMatrix4(new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z));
  b.world.add(bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z, F.ALL, Surf.Metal, 'jeep');
  if (burnt) c.env.emitter('smoke', new THREE.Vector3(x, 1.4, z), 3, 1);
}

// ───────────────────────── Maschinen & Technik ─────────────────────────
export function generator(c: PropCtx, x: number, z: number, yaw: number): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  b.box(0, 0.8, 0, 2.6, 1.3, 1.2, 'paint', { color: 0xc58a1c, uvJitter: true, surf: Surf.Metal });
  b.box(0, 0.1, 0, 2.8, 0.2, 1.4, 'steel', { color: 0x222426, col: false });
  for (let i = 0; i < 5; i++) b.deco(-0.9 + i * 0.45, 1.0, 0.61, 0.32, 0.5, 0.03, 'steel', { color: 0x151617, detail: true });
  b.cyl(1.0, 1.9, -0.3, 0.07, 0.07, 1.0, 'steel', 8, { color: 0x1a1a1a, col: false, detail: true });
  b.deco(1.2, 1.2, 0.61, 0.5, 0.4, 0.03, 'paint', { color: 0x1f2a22, detail: true });
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.03), c.b.lib.extra.ledGreen);
  led.position.copy(b.toWorld(1.05, 1.22, 0.63)); led.rotation.y = yaw; c.b.group.add(led);
  b.pop();
  c.env.emitter('smoke', b.toWorld(1.0, 2.4, -0.3), 0.6, 0.5);
}

export function cabinet(c: PropCtx, x: number, z: number, yaw: number, w = 1.0, h = 2.0, leds = true): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  b.box(0, h / 2, 0, w, h, 0.5, 'paint', { color: 0x59606a, uvJitter: true, surf: Surf.Metal });
  b.deco(0, h / 2, 0.255, w - 0.1, h - 0.1, 0.02, 'paint', { color: 0x4c525a, detail: true });
  b.deco(w / 2 - 0.12, h * 0.55, 0.275, 0.05, 0.14, 0.04, 'steel', { color: 0x999999, detail: true });
  if (leds) {
    const kinds = ['ledGreen', 'ledRed', 'ledAmber'];
    for (let i = 0; i < 3; i++) {
      const m = c.b.lib.extra[kinds[(i + Math.floor(c.rng.next() * 3)) % 3]];
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), m);
      led.position.copy(b.toWorld(-w / 2 + 0.15 + i * 0.12, h * 0.8, 0.27)); led.rotation.y = yaw; c.b.group.add(led);
    }
  }
  b.pop();
}

export function fuelTank(c: PropCtx, x: number, z: number, r = 3.3, h = 4.6, color = 0x9aa09a): void {
  const b = c.b;
  b.cyl(x, h / 2, z, r, r, h, 'steel', 28, { color, surf: Surf.Metal, uvJitter: true });
  b.cyl(x, h + 0.2, z, r * 0.92, r, 0.4, 'steel', 28, { color, col: false });
  b.cyl(x, h * 0.18, z, r * 1.01, r * 1.01, 0.5, 'steel', 28, { color: 0x5b3a22, col: false });
  for (let i = 0; i < 3; i++) b.cyl(x, 0.9 + i * 1.4, z, r * 1.012, r * 1.012, 0.09, 'steel', 28, { color: 0x6c716c, col: false, detail: true });
  // Leiter
  b.deco(x + r - 0.02, h / 2, z + 0.5, 0.05, h, 0.04, 'steel', { color: 0x333333, detail: true });
  b.deco(x + r - 0.02, h / 2, z - 0.1, 0.05, h, 0.04, 'steel', { color: 0x333333, detail: true });
  for (let y = 0.4; y < h; y += 0.35) b.deco(x + r - 0.02, y, z + 0.2, 0.04, 0.03, 0.6, 'steel', { color: 0x333333, detail: true });
  const mk = c.stencil('flam', 'BRENNBAR', { w: 256, h: 64, fg: '#d9c23a' });
  b.deco(x - r * 0.99 * 0.0, 2.4, z - r - 0.02, 2.4, 0.5, 0.02, mk, { cast: false, detail: true });
}

export function dumpster(c: PropCtx, x: number, z: number, yaw: number, color = 0x2f5a3a): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  b.box(0, 0.62, 0, 1.9, 1.15, 1.0, 'paint', { color, uvJitter: true, surf: Surf.Metal });
  b.deco(0, 1.2, 0, 2.0, 0.08, 1.1, 'paint', { color: 0x222222, detail: true });
  b.deco(-0.6, 0.12, 0.55, 0.15, 0.2, 0.1, 'rubber', { color: 0x111111 });
  b.deco(0.6, 0.12, 0.55, 0.15, 0.2, 0.1, 'rubber', { color: 0x111111 });
  b.pop();
}

export function tireStack(c: PropCtx, x: number, z: number, n = 4): void {
  const b = c.b;
  for (let i = 0; i < n; i++) {
    b.pushEuler(x + (c.rng.next() - 0.5) * 0.06, 0.17 + i * 0.3, z + (c.rng.next() - 0.5) * 0.06, 0, 0, 0);
    const g = new THREE.TorusGeometry(0.3, 0.14, 8, 16);
    g.rotateX(Math.PI / 2);
    b.geo(g, 'rubber', { color: 0x121212, cast: true });
    b.pop();
  }
  b.world.add(x - 0.45, 0, z - 0.45, x + 0.45, 0.3 * n + 0.05, z + 0.45, F.ALL, Surf.Metal, 'tires');
}

export function cone(c: PropCtx, x: number, z: number): void {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, c.rng.next() * 6, 0)), new THREE.Vector3(1, 1, 1));
  c.cones.push({ m, color: new THREE.Color(0xe8601c) });
}

export function rubble(c: PropCtx, x: number, z: number, r: number, n = 10, color = 0x77756f): void {
  for (let i = 0; i < n; i++) {
    const a = c.rng.next() * 6.28, d = Math.sqrt(c.rng.next()) * r;
    const s = 0.1 + c.rng.next() * 0.35;
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x + Math.cos(a) * d, s * 0.3, z + Math.sin(a) * d), new THREE.Quaternion().setFromEuler(new THREE.Euler(c.rng.next() * 3, c.rng.next() * 3, c.rng.next() * 3)), new THREE.Vector3(s * (0.7 + c.rng.next() * 0.8), s * 0.7, s * (0.7 + c.rng.next() * 0.8)));
    c.rocks.push(m);
  }
  void color;
}

/** Zaun (Maschendraht), blockiert nur Bewegung. */
export function fence(c: PropCtx, x0: number, z0: number, x1: number, z1: number, h = 2.4, razor = true): void {
  const b = c.b;
  const a = new THREE.Vector3(x0, 0, z0), e = new THREE.Vector3(x1, 0, z1);
  const len = a.distanceTo(e);
  const n = Math.max(1, Math.round(len / 3));
  for (let i = 0; i <= n; i++) { const p = a.clone().lerp(e, i / n); b.deco(p.x, h / 2, p.z, 0.08, h, 0.08, 'steel', { color: 0x4a4e52, detail: true }); }
  const mid = a.clone().lerp(e, 0.5);
  const ang = Math.atan2(e.x - a.x, e.z - a.z);
  b.push(mid.x, 0, mid.z, ang);
  b.deco(0, h / 2, 0, 0.02, h, len, 'chain', { cast: false, detail: true });
  b.pop();
  b.rod(new THREE.Vector3(x0, h, z0), new THREE.Vector3(x1, h, z1), 0.025, 'steel', 6, { color: 0x4a4e52, detail: true, cast: false });
  if (razor) {
    const pts: THREE.Vector3[] = [];
    const turns = Math.floor(len / 0.5);
    for (let i = 0; i <= turns * 6; i++) { const t = i / (turns * 6); const p = a.clone().lerp(e, t); const ph = t * turns * Math.PI * 2; pts.push(new THREE.Vector3(p.x + Math.cos(ph) * 0.22 * Math.cos(ang), h + 0.22 + Math.sin(ph) * 0.22, p.z - Math.cos(ph) * 0.22 * Math.sin(ang))); }
    b.tube(pts, 0.008, 'steel', { color: 0x777c80, seg: pts.length, tension: 0, detail: true, cast: false });
  }
  const t = 0.1;
  c.b.world.add(Math.min(x0, x1) - t, 0, Math.min(z0, z1) - t, Math.max(x0, x1) + t, h, Math.max(z0, z1) + t, F.MOVE, Surf.Metal, 'fence');
}

/** Pendelleuchte mit echtem Licht, Kegel und Lichtpfütze. */
export function pendantLamp(c: PropCtx, x: number, yTop: number, z: number, drop: number, o: { color?: number; intensity?: number; range?: number; flicker?: number; floorY?: number; coneAlpha?: number; cold?: boolean } = {}): void {
  const b = c.b, env = c.env;
  const color = o.color ?? 0xffb86b;
  const y = yTop - drop;
  b.deco(x, yTop - drop / 2, z, 0.025, drop, 0.025, 'steel', { color: 0x1a1a1a, detail: true, cast: false });
  b.cyl(x, y + 0.05, z, 0.1, 0.45, 0.3, 'paint', 16, { color: 0x2a2d30, col: false, cast: false, detail: true });
  b.cyl(x, y - 0.12, z, 0.14, 0.14, 0.08, o.cold ? 'lampCold' : 'lampWarm', 10, { col: false, cast: false });
  env.addLamp(new THREE.Vector3(x, y - 0.3, z), color, o.intensity ?? 90, o.range ?? 18, o.flicker ?? 0);
  const floorY = o.floorY ?? 0;
  const len = y - 0.2 - floorY;
  env.addCone(new THREE.Vector3(x, y - 0.15, z), new THREE.Vector3(0, -1, 0), Math.min(len, 12), 0.12, Math.min(len, 12) * 0.55, color, o.coneAlpha ?? 0.09);
  env.addPool(x, floorY, z, Math.min(len, 12) * 0.55 * 1.15, color, 0.28);
}

/** Wand-/Hallenstrahler (Käfiglampe). */
export function wallLamp(c: PropCtx, x: number, y: number, z: number, axis: 'x' | 'z', sgn: 1 | -1, o: { color?: number; intensity?: number; range?: number; flicker?: number; cold?: boolean } = {}): void {
  const b = c.b;
  const dx = axis === 'x' ? sgn : 0, dz = axis === 'z' ? sgn : 0;
  b.deco(x + dx * 0.1, y, z + dz * 0.1, dx !== 0 ? 0.2 : 0.34, 0.2, dz !== 0 ? 0.2 : 0.34, 'steel', { color: 0x2b2e31, detail: true, cast: false });
  b.deco(x + dx * 0.21, y, z + dz * 0.21, dx !== 0 ? 0.04 : 0.28, 0.14, dz !== 0 ? 0.04 : 0.28, o.cold ? 'lampCold' : 'lampWarm', { cast: false });
  const color = o.color ?? (o.cold ? 0xcfe6ff : 0xffb070);
  c.env.addLamp(new THREE.Vector3(x + dx * 0.9, y - 0.1, z + dz * 0.9), color, o.intensity ?? 40, o.range ?? 12, o.flicker ?? 0);
}

/** Flutlichtmast (außen). */
export function floodPole(c: PropCtx, x: number, z: number, h: number, faceX: number, faceZ: number, intensity = 120): void {
  const b = c.b;
  b.cyl(x, h / 2, z, 0.1, 0.16, h, 'steel', 8, { color: 0x3b3f44, col: true });
  const ang = Math.atan2(faceX - x, faceZ - z);
  b.push(x, h, z, ang);
  b.deco(0, 0, 0.0, 1.2, 0.08, 0.1, 'steel', { color: 0x2b2e31, detail: true });
  for (const dx of [-0.4, 0, 0.4]) {
    b.deco(dx, 0, 0.2, 0.3, 0.22, 0.22, 'steel', { color: 0x222426, detail: true });
    b.deco(dx, 0, 0.32, 0.26, 0.18, 0.03, 'lampCold', { cast: false });
  }
  b.pop();
  const dirx = faceX - x, dirz = faceZ - z; const dl = Math.hypot(dirx, dirz) || 1;
  const tgt = new THREE.Vector3(x + (dirx / dl) * 9, 0, z + (dirz / dl) * 9);
  const pos = new THREE.Vector3(x + (dirx / dl) * 0.5, h - 0.2, z + (dirz / dl) * 0.5);
  c.env.addLamp(pos, 0xdfeaff, intensity, 30, 0, 'flood');
  const dir = tgt.clone().sub(pos);
  const prev = c.env.curGroup; c.env.curGroup = 'flood';
  c.env.addCone(pos, dir, dir.length(), 0.1, 6.5, 0xcfe0ff, 0.05, 16, false);
  c.env.addPool(tgt.x, 0, tgt.z, 8, 0xcfe0ff, 0.22);
  c.env.curGroup = prev;
}

export function monitorDesk(c: PropCtx, x: number, z: number, yaw: number, screenMat: string): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  b.box(0, 0.74, 0, 1.8, 0.05, 0.8, 'wood', { color: 0x8d8d86, surf: Surf.Wood, col: false });
  b.box(-0.8, 0.37, 0, 0.05, 0.74, 0.75, 'steel', { color: 0x40454a, col: false });
  b.box(0.8, 0.37, 0, 0.05, 0.74, 0.75, 'steel', { color: 0x40454a, col: false });
  b.world.add(...(() => { const bb = new THREE.Box3(new THREE.Vector3(-0.9, 0, -0.4), new THREE.Vector3(0.9, 0.78, 0.4)).applyMatrix4(b.matrix); return [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z] as [number, number, number, number, number, number]; })(), F.MOVE | F.BULLET, Surf.Wood);
  for (const sx of [-0.45, 0.45]) {
    b.deco(sx, 0.9, -0.2, 0.55, 0.32, 0.03, screenMat, { cast: false });
    b.deco(sx, 0.9, -0.225, 0.6, 0.37, 0.025, 'paint', { color: 0x111111, cast: false });
    b.deco(sx, 0.78, -0.2, 0.08, 0.04, 0.08, 'paint', { color: 0x111111, cast: false });
  }
  b.pop();
}

export function seededRng(seed: number): Rng { return new Rng(seed); }

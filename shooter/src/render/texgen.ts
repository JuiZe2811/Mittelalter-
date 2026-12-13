/**
 * Prozedurale PBR-Texturen (rein rechnerisch, ohne DOM – läuft im Web-Worker).
 * Jede Textur liefert Albedo, Normal (aus Höhenfeld) und ORM (R=AO, G=Roughness, B=Metalness).
 * Alle Texturen sind kachelbar.
 */
export interface TexOut { albedo: Uint8ClampedArray; normal: Uint8ClampedArray; orm: Uint8ClampedArray; size: number }

// ───────────────────────── Zufall & Rauschen ─────────────────────────
function mulberry(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeLattice(seed: number): Float32Array {
  const r = mulberry(seed);
  const l = new Float32Array(256 * 256);
  for (let i = 0; i < l.length; i++) l[i] = r();
  return l;
}

/** Kachelbares Value-Noise; fx/fy sind Zweierpotenzen (Periode). */
function vnoise(l: Float32Array, u: number, v: number, fx: number, fy: number): number {
  const x = u * fx, y = v * fy;
  const xi = Math.floor(x), yi = Math.floor(y);
  const tx = x - xi, ty = y - yi;
  const mx = fx - 1, my = fy - 1;
  const x0 = xi & mx, x1 = (xi + 1) & mx, y0 = yi & my, y1 = (yi + 1) & my;
  const a = l[(y0 << 8) | x0], b = l[(y0 << 8) | x1], c = l[(y1 << 8) | x0], d = l[(y1 << 8) | x1];
  const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(l: Float32Array, u: number, v: number, fx: number, fy: number, oct: number, gain = 0.5): number {
  let amp = 1, sum = 0, norm = 0;
  for (let o = 0; o < oct; o++) {
    const f = 1 << o;
    const px = Math.min(256, fx * f), py = Math.min(256, fy * f);
    sum += vnoise(l, u, v, px, py) * amp;
    norm += amp;
    amp *= gain;
  }
  return sum / norm;
}

const sstep = (a: number, b: number, v: number): number => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const cl = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Kachelbares Voronoi: liefert F1 und F2 in Einheiten der Zellgröße. */
function voronoi(n: number, cells: number, seed: number): { f1: Float32Array; f2: Float32Array; id: Float32Array } {
  const r = mulberry(seed);
  const px = new Float32Array(cells * cells), py = new Float32Array(cells * cells);
  for (let i = 0; i < cells * cells; i++) { px[i] = r(); py[i] = r(); }
  const f1 = new Float32Array(n * n), f2 = new Float32Array(n * n), id = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x / n) * cells, v = (y / n) * cells;
      const cx = Math.floor(u), cy = Math.floor(v);
      let d1 = 9, d2 = 9, best = 0;
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const gx = cx + i, gy = cy + j;
          const wx = ((gx % cells) + cells) % cells, wy = ((gy % cells) + cells) % cells;
          const k = wy * cells + wx;
          const dx = gx + px[k] - u, dy = gy + py[k] - v;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < d1) { d2 = d1; d1 = d; best = k; } else if (d < d2) d2 = d;
        }
      }
      const o = y * n + x;
      f1[o] = d1; f2[o] = d2; id[o] = (best * 0.6180339) % 1;
    }
  }
  return { f1, f2, id };
}

function heightToNormal(h: Float32Array, n: number, strength: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(n * n * 4);
  const m = n - 1;
  for (let y = 0; y < n; y++) {
    const ym = ((y - 1) & m) * n, yp = ((y + 1) & m) * n, yc = y * n;
    for (let x = 0; x < n; x++) {
      const xm = (x - 1) & m, xp = (x + 1) & m;
      const dx = (h[yc + xp] - h[yc + xm]) * strength;
      const dy = (h[yp + x] - h[ym + x]) * strength;
      const il = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const o = (yc + x) * 4;
      out[o] = (-dx * il * 0.5 + 0.5) * 255;
      out[o + 1] = (-dy * il * 0.5 + 0.5) * 255;
      out[o + 2] = (il * 0.5 + 0.5) * 255;
      out[o + 3] = 255;
    }
  }
  return out;
}

function alloc(n: number): TexOut {
  return { albedo: new Uint8ClampedArray(n * n * 4), normal: new Uint8ClampedArray(0), orm: new Uint8ClampedArray(n * n * 4), size: n };
}

function put(o: TexOut, i: number, r: number, g: number, b: number, rough: number, metal: number, ao = 1): void {
  const p = i * 4;
  o.albedo[p] = cl(r) * 255; o.albedo[p + 1] = cl(g) * 255; o.albedo[p + 2] = cl(b) * 255; o.albedo[p + 3] = 255;
  o.orm[p] = cl(ao) * 255; o.orm[p + 1] = cl(rough) * 255; o.orm[p + 2] = cl(metal) * 255; o.orm[p + 3] = 255;
}

// ───────────────────────── Rezepte ─────────────────────────
type Recipe = (n: number, seed: number) => TexOut;

const concrete: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 7);
  const o = alloc(n), h = new Float32Array(n * n);
  const vor = voronoi(n, 12, seed + 3);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const low = fbm(L, u, v, 4, 4, 4);
      const mid = fbm(L2, u, v, 16, 16, 3);
      const fine = vnoise(L, u, v, 128, 128);
      const pores = sstep(0.74, 0.86, fbm(L2, u, v, 64, 64, 2));
      const stain = sstep(0.5, 0.85, fbm(L, u, v, 8, 2, 4)) * 0.5;
      const cell = vor.f2[i] - vor.f1[i];
      const crack = (1 - sstep(0.0, 0.035, cell)) * sstep(0.55, 0.7, low);
      let g = mix(0.36, 0.6, low) + (mid - 0.5) * 0.14 + (fine - 0.5) * 0.06;
      g -= pores * 0.2 + stain * 0.16 + crack * 0.25;
      // Schalungsfugen & Ankerlöcher
      const seam = (x < 2 || y < 2) ? 1 : 0;
      const hx1 = u - 0.25, hy1 = v - 0.5, hx2 = u - 0.75;
      const tie = Math.min(Math.hypot(hx1, hy1), Math.hypot(hx2, hy1)) < 0.014 ? 1 : 0;
      g -= seam * 0.12 + tie * 0.22;
      h[i] = low * 0.6 + mid * 0.5 + fine * 0.15 - pores * 0.8 - crack * 0.9 - seam * 0.8 - tie * 0.8;
      put(o, i, g * 1.03, g * 1.0, g * 0.95, 0.86 + (mid - 0.5) * 0.15 - stain * 0.1, 0.0, 1 - pores * 0.4 - crack * 0.5);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.045);
  return o;
};

const floorConcrete: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 11);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const low = fbm(L, u, v, 4, 4, 4);
      const mid = fbm(L2, u, v, 32, 32, 3);
      const fine = vnoise(L, u, v, 256, 256);
      const scuff = sstep(0.55, 0.8, fbm(L2, u, v, 4, 32, 3)) * 0.5 + sstep(0.6, 0.85, fbm(L, u, v, 32, 4, 3)) * 0.35;
      const oil = sstep(0.66, 0.74, fbm(L, u, v, 8, 8, 4));
      const polish = sstep(0.35, 0.65, fbm(L2, u, v, 4, 4, 3));
      let g = mix(0.4, 0.55, low) + (mid - 0.5) * 0.08 + (fine - 0.5) * 0.04;
      g -= scuff * 0.1 + oil * 0.17;
      const joint = (x < 2 || y < 2 || Math.abs(x - n / 2) < 1 || Math.abs(y - n / 2) < 1) ? 1 : 0;
      g -= joint * 0.14;
      h[i] = mid * 0.4 + fine * 0.2 - joint * 1.2 - scuff * 0.1;
      put(o, i, g * 1.02, g * 1.0, g * 0.96, mix(0.82, 0.38, polish * 0.7) - oil * 0.35 - scuff * 0.1, 0.0, 1 - joint * 0.4);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.03);
  return o;
};

const asphalt: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 5);
  const o = alloc(n), h = new Float32Array(n * n);
  const vor = voronoi(n, 7, seed + 9);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const low = fbm(L, u, v, 4, 4, 4);
      const grain = vnoise(L2, u, v, 256, 256);
      const grain2 = vnoise(L, u, v, 128, 128);
      const stone = sstep(0.8, 0.9, grain) * 0.18 + sstep(0.82, 0.92, grain2) * 0.1;
      const cell = vor.f2[i] - vor.f1[i];
      const crack = (1 - sstep(0.0, 0.03, cell)) * sstep(0.45, 0.62, fbm(L2, u, v, 4, 4, 3));
      const patch = sstep(0.62, 0.7, fbm(L2, u, v, 4, 4, 3)) * 0.06;
      const oil = sstep(0.68, 0.78, fbm(L, u, v, 8, 8, 3)) * 0.07;
      let g = mix(0.13, 0.2, low) + (grain - 0.5) * 0.06 + stone + patch - oil - crack * 0.1;
      h[i] = grain * 0.5 + grain2 * 0.25 + stone * 2 - crack * 1.4;
      put(o, i, g * 1.0, g * 1.0, g * 1.02, 0.92 - oil * 3 - stone * 0.5, 0.0, 1 - crack * 0.5);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.04);
  return o;
};

/** Lackierter Stahl mit Nieten, Kratzern und Rost. */
const steel: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 21);
  const o = alloc(n), h = new Float32Array(n * n);
  const rr = mulberry(seed + 99);
  const scr: [number, number, number, number][] = [];
  for (let k = 0; k < 60; k++) scr.push([rr(), rr(), rr() * 0.25 + 0.03, rr() < 0.5 ? 0 : 1]);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const low = fbm(L, u, v, 4, 4, 4);
      const brush = vnoise(L2, u, v, 8, 256);
      const rust = sstep(0.55, 0.72, fbm(L, u, v, 8, 8, 5)) * sstep(0.35, 0.6, fbm(L2, u, v, 32, 32, 3));
      const streak = sstep(0.5, 0.9, fbm(L2, u, v, 16, 2, 3)) * 0.12;
      let g = mix(0.42, 0.52, low) + (brush - 0.5) * 0.05;
      // Nieten (Raster 4x4)
      const gx = (u * 4) % 1, gy = (v * 4) % 1;
      const rv = Math.hypot(gx - 0.5, gy - 0.5);
      const rivet = (1 - sstep(0.03, 0.05, rv)) * 0.5;
      const seam = (x < 3 || y < 3) ? 1 : 0;
      g = g - streak + rivet * 0.06 - seam * 0.12;
      let r = g * 0.97, gg = g * 1.0, b = g * 1.03; // neutrales Stahlgrau
      let rough = 0.52 + (low - 0.5) * 0.2, metal = 0.55;
      if (rust > 0) {
        r = mix(r, 0.42 + low * 0.1, rust); gg = mix(gg, 0.2 + low * 0.05, rust); b = mix(b, 0.09, rust);
        rough = mix(rough, 0.92, rust); metal = mix(metal, 0.25, rust);
      }
      h[i] = rivet * 0.7 + low * 0.1 - seam * 0.6 - rust * 0.3 + vnoise(L, u, v, 128, 128) * 0.06;
      put(o, i, r, gg, b, rough, metal, 1 - seam * 0.3);
    }
  }
  // Kratzer
  for (const [sx, sy, len, dir] of scr) {
    const steps = Math.floor(len * n);
    for (let s = 0; s < steps; s++) {
      const px = Math.floor((dir ? sx * n + s : sx * n + s * 0.15)) % n;
      const py = Math.floor((dir ? sy * n + s * 0.15 : sy * n + s)) % n;
      const i = py * n + px, p = i * 4;
      o.albedo[p] = Math.min(255, o.albedo[p] + 38); o.albedo[p + 1] = Math.min(255, o.albedo[p + 1] + 38); o.albedo[p + 2] = Math.min(255, o.albedo[p + 2] + 40);
      o.orm[p + 1] = Math.max(0, o.orm[p + 1] - 40);
      h[i] -= 0.15;
    }
  }
  o.normal = heightToNormal(h, n, n * 0.035);
  return o;
};

/** Wellblech (Container, Hallenverkleidung). Weißlich, wird per Vertexfarbe getönt. */
const corrugated: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 17);
  const o = alloc(n), h = new Float32Array(n * n);
  const ridges = 12;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const prof = Math.sin(u * ridges * Math.PI * 2);
      const low = fbm(L, u, v, 4, 4, 4);
      const streak = sstep(0.45, 0.85, fbm(L2, u, v, 64, 2, 4));
      const dirt = sstep(0.5, 0.9, fbm(L, u, v, 16, 4, 4));
      const chip = sstep(0.62, 0.74, fbm(L2, u, v, 16, 16, 5)) * sstep(0.3, 0.7, fbm(L, u, v, 64, 64, 2));
      const rust = chip * sstep(0.45, 0.65, fbm(L, u, v, 8, 8, 4));
      // Kanten der Wellen werden heller abgenutzt
      const edgeWear = Math.pow(Math.abs(prof), 6) * 0.12;
      let g = 0.74 - dirt * 0.14 - streak * 0.12 + (low - 0.5) * 0.1 + edgeWear;
      let r = g, gg = g, b = g;
      let rough = 0.5 + dirt * 0.25 + streak * 0.1, metal = 0.35;
      if (chip > 0) {
        const m = chip; // freiliegendes Metall / Rost
        r = mix(r, 0.38 + rust * 0.2, m); gg = mix(gg, 0.35 - rust * 0.12, m); b = mix(b, 0.32 - rust * 0.2, m);
        rough = mix(rough, 0.78, m); metal = mix(metal, 0.8 - rust * 0.5, m);
      }
      h[i] = prof * 0.5 + low * 0.04 - chip * 0.05 + vnoise(L2, u, v, 128, 128) * 0.02;
      put(o, i, r, gg, b, rough, metal, 1 - (1 - (prof * 0.5 + 0.5)) * 0.25);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.05);
  return o;
};

const treadPlate: Recipe = (n, seed) => {
  const L = makeLattice(seed);
  const o = alloc(n), h = new Float32Array(n * n);
  const cells = 8;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      // Rautenmuster: abwechselnde Linsen unter 45°
      const cu = (u * cells) % 1, cv = (v * cells) % 1;
      const ci = Math.floor(u * cells), cj = Math.floor(v * cells);
      const flip = (ci + cj) & 1;
      const a = flip ? cu + cv : cu - cv + 1;
      const d = Math.abs((flip ? (cu - cv) : (cu + cv - 1)));
      const along = Math.abs(a - (flip ? 1 : 1));
      const lens = Math.max(0, 1 - Math.abs(flip ? (cu - cv) * 2.2 : (cu + cv - 1) * 2.2)) * Math.max(0, 1 - Math.abs(flip ? (cu + cv - 1) * 0.9 : (cu - cv) * 0.9));
      void d; void along;
      const low = fbm(L, u, v, 4, 4, 4);
      const dirt = sstep(0.5, 0.85, fbm(L, u, v, 16, 16, 4));
      const wear = sstep(0.55, 0.8, vnoise(L, u, v, 64, 64));
      const g = mix(0.32, 0.46, low) + lens * 0.1 - dirt * 0.12 + wear * 0.03;
      h[i] = lens * 1.1 + low * 0.05;
      put(o, i, g * 0.92, g * 0.97, g * 1.04, 0.5 + dirt * 0.3 - lens * 0.12, 0.85 - dirt * 0.3, 1 - (1 - lens) * 0.2);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.035);
  return o;
};

const wood: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 3);
  const o = alloc(n), h = new Float32Array(n * n);
  const planks = 4;
  const rr = mulberry(seed + 5);
  const tint: number[] = [];
  for (let k = 0; k < planks; k++) tint.push(0.8 + rr() * 0.4);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const pi = Math.min(planks - 1, Math.floor(v * planks));
      const pv = (v * planks) % 1;
      const grain = fbm(L, u + pi * 0.37, pv, 4, 64, 4);
      const rings = Math.sin((grain * 24 + vnoise(L2, u, v, 8, 8) * 3)) * 0.5 + 0.5;
      const knot = sstep(0.8, 0.92, fbm(L2, u, v, 8, 8, 3));
      const gap = (pv < 0.03 || pv > 0.97) ? 1 : 0;
      const dirt = sstep(0.5, 0.9, fbm(L, u, v, 8, 8, 4)) * 0.15;
      let g = (0.62 + (rings - 0.5) * 0.25 + (grain - 0.5) * 0.2 - knot * 0.2 - dirt) * tint[pi];
      g = g * (1 - gap * 0.7);
      h[i] = rings * 0.25 + grain * 0.2 - gap * 0.9 - knot * 0.3;
      put(o, i, g * 0.78, g * 0.55, g * 0.34, 0.78 + grain * 0.1, 0.0, 1 - gap * 0.6);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.03);
  return o;
};

const cinderblock: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 13);
  const o = alloc(n), h = new Float32Array(n * n);
  const bw = 4, bh = 8; // Blöcke pro Kachel
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const row = Math.floor(v * bh);
      const uu = (u * bw + (row & 1) * 0.5);
      const col = Math.floor(uu);
      const fu = uu - col, fv = (v * bh) % 1;
      const mortar = (fu < 0.04 || fu > 0.96 || fv < 0.07 || fv > 0.93) ? 1 : 0;
      const bt = ((Math.sin(row * 12.9898 + (col % bw) * 78.233) * 43758.5453) % 1 + 1) % 1;
      const fine = vnoise(L, u, v, 128, 128);
      const mid = fbm(L2, u, v, 16, 16, 4);
      const chip = sstep(0.78, 0.9, fbm(L, u, v, 64, 64, 2)) * 0.15;
      const stain = sstep(0.5, 0.85, fbm(L, u, v, 8, 2, 4)) * 0.18;
      let g = (0.5 + (bt - 0.5) * 0.14 + (mid - 0.5) * 0.12 + (fine - 0.5) * 0.08 - chip - stain) * (1 - mortar * 0.22);
      h[i] = fine * 0.2 + mid * 0.2 - mortar * 0.9 - chip * 2;
      put(o, i, g * 1.02, g * 0.99, g * 0.93, 0.9, 0.0, 1 - mortar * 0.4);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.04);
  return o;
};

const grain: Recipe = (n, seed) => {
  const L = makeLattice(seed);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const a = vnoise(L, u, v, 128, 128), b = vnoise(L, u, v, 32, 32);
      const g = 0.12 + (a - 0.5) * 0.04 + (b - 0.5) * 0.03;
      h[i] = a * 0.6 + b * 0.4;
      put(o, i, g, g, g * 1.03, 0.82 + (a - 0.5) * 0.1, 0.0);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.03);
  return o;
};

const dirt: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 31);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const low = fbm(L, u, v, 4, 4, 5);
      const gr = vnoise(L2, u, v, 256, 256);
      const stone = sstep(0.78, 0.9, vnoise(L, u, v, 128, 128)) * 0.18;
      const g = mix(0.22, 0.38, low) + (gr - 0.5) * 0.08 + stone;
      h[i] = low * 0.5 + gr * 0.4 + stone * 3;
      put(o, i, g * 1.1, g * 0.9, g * 0.68, 0.95, 0.0);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.05);
  return o;
};

const hazard: Recipe = (n, seed) => {
  const L = makeLattice(seed);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const s = (u + v) * 8 % 1;
      const yellow = s < 0.5 ? 1 : 0;
      const wear = sstep(0.5, 0.85, fbm(L, u, v, 16, 16, 5));
      const dirt = fbm(L, u, v, 8, 8, 4);
      const base = yellow ? [0.85, 0.62, 0.06] : [0.06, 0.06, 0.06];
      const k = 1 - wear * 0.5 - (dirt - 0.5) * 0.2;
      h[i] = -wear * 0.3 + vnoise(L, u, v, 128, 128) * 0.1;
      put(o, i, base[0] * k + wear * 0.1, base[1] * k + wear * 0.09, base[2] * k + wear * 0.08, 0.7 + wear * 0.2, 0.0);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.02);
  return o;
};

/** Gewebter Stoff + Tarnmuster. mode: 0 wüste, 1 wald, 2 urban */
function camoRecipe(mode: number): Recipe {
  const palettes = [
    [[0.58, 0.5, 0.36], [0.45, 0.39, 0.27], [0.34, 0.3, 0.22], [0.66, 0.6, 0.46]],
    [[0.2, 0.25, 0.14], [0.3, 0.3, 0.18], [0.14, 0.15, 0.1], [0.38, 0.33, 0.22]],
    [[0.3, 0.33, 0.36], [0.2, 0.22, 0.25], [0.12, 0.13, 0.15], [0.42, 0.45, 0.48]],
  ][mode];
  return (n, seed) => {
    const L = makeLattice(seed), L2 = makeLattice(seed + 41);
    const o = alloc(n), h = new Float32Array(n * n);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const u = x / n, v = y / n, i = y * n + x;
        const a = fbm(L, u, v, 4, 4, 3), b = fbm(L2, u, v, 8, 8, 3);
        let c: number[];
        if (mode === 2) {
          // pixelige Digital-Tarnung
          const q = 24;
          const qa = fbm(L, Math.floor(u * q) / q, Math.floor(v * q) / q, 4, 4, 3);
          const qb = fbm(L2, Math.floor(u * q) / q, Math.floor(v * q) / q, 8, 8, 2);
          c = qa > 0.56 ? palettes[3] : qb > 0.54 ? palettes[0] : qa > 0.44 ? palettes[1] : palettes[2];
        } else {
          c = a > 0.58 ? palettes[3] : b > 0.55 ? palettes[2] : a > 0.45 ? palettes[0] : palettes[1];
        }
        const weaveX = Math.sin(x * Math.PI * 2 / 2) * 0.5, weaveY = Math.sin(y * Math.PI * 2 / 2) * 0.5;
        const weave = (weaveX * weaveY) * 0.5 + 0.5;
        const k = 0.9 + (weave - 0.5) * 0.12 + (vnoise(L, u, v, 128, 128) - 0.5) * 0.1;
        h[i] = weave * 0.5 + vnoise(L2, u, v, 64, 64) * 0.2;
        put(o, i, c[0] * k, c[1] * k, c[2] * k, 0.88, 0.0);
      }
    }
    o.normal = heightToNormal(h, n, n * 0.03);
    return o;
  };
}

const burlap: Recipe = (n, seed) => {
  const L = makeLattice(seed);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const f = 16;
      const wx = Math.abs(Math.sin(u * f * Math.PI)), wy = Math.abs(Math.sin(v * f * Math.PI));
      const weave = ((x / (n / f)) | 0) + ((y / (n / f)) | 0) & 1 ? wx : wy;
      const dirt = fbm(L, u, v, 8, 8, 4);
      const g = 0.42 + weave * 0.14 + (dirt - 0.5) * 0.14;
      h[i] = weave;
      put(o, i, g * 1.1, g * 0.98, g * 0.74, 0.95, 0.0);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.03);
  return o;
};

/** Waffenmetall (brüniert) – gebürstet, fein zerkratzt. */
const gunmetal: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 19);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const brush = vnoise(L, u, v, 256, 8);
      const brush2 = vnoise(L2, u, v, 128, 4);
      const wear = sstep(0.62, 0.8, fbm(L, u, v, 8, 8, 4));
      const g = 0.1 + (brush - 0.5) * 0.04 + (brush2 - 0.5) * 0.03 + wear * 0.08;
      h[i] = brush * 0.3 + brush2 * 0.2;
      put(o, i, g, g * 1.02, g * 1.06, 0.38 + wear * 0.2 - (brush - 0.5) * 0.1, 0.92);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.02);
  return o;
};

/** Polymer mit Griff-Noppen. */
const polymer: Recipe = (n, seed) => {
  const L = makeLattice(seed);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      // feine Noppung statt grober Punkte: wirkt aus nächster Nähe (Zielen) ruhig
      const cell = 80;
      const cu = (u * cell) % 1 - 0.5, cv = (v * cell) % 1 - 0.5;
      const dot = 1 - sstep(0.2, 0.42, Math.hypot(cu, cv));
      const f = fbm(L, u, v, 8, 8, 3);
      const g = 0.5 + (f - 0.5) * 0.12 - dot * 0.025;
      h[i] = dot * 0.35 + f * 0.25;
      put(o, i, g, g, g, 0.62 - dot * 0.05 + (f - 0.5) * 0.1, 0.0);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.03);
  return o;
};

const carbon: Recipe = (n, seed) => {
  const o = alloc(n), h = new Float32Array(n * n);
  void seed;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const c = 16;
      const cu = Math.floor(u * c), cv = Math.floor(v * c);
      const fu = (u * c) % 1, fv = (v * c) % 1;
      const dir = (cu + cv) & 1;
      const t = dir ? Math.sin(fu * Math.PI * 6) : Math.sin(fv * Math.PI * 6);
      const g = 0.06 + t * 0.025;
      h[i] = t * 0.4;
      put(o, i, g, g, g * 1.05, 0.28 + t * 0.05, 0.4);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.03);
  return o;
};

/** Detail-Textur: R = Helligkeitsvariation, Normale = feines Mikrorelief. */
const detail: Recipe = (n, seed) => {
  const L = makeLattice(seed), L2 = makeLattice(seed + 3);
  const o = alloc(n), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, i = y * n + x;
      const a = fbm(L, u, v, 16, 16, 4), b = vnoise(L2, u, v, 128, 128);
      const val = a * 0.6 + b * 0.4;
      h[i] = a * 0.5 + b * 0.5;
      put(o, i, val, val, val, 0.9, 0.0);
    }
  }
  o.normal = heightToNormal(h, n, n * 0.06);
  return o;
};

export const RECIPES: Record<string, { fn: Recipe; seed: number; minSize?: number; maxSize?: number }> = {
  concrete: { fn: concrete, seed: 11 },
  floorConcrete: { fn: floorConcrete, seed: 23 },
  asphalt: { fn: asphalt, seed: 37 },
  steel: { fn: steel, seed: 41 },
  corrugated: { fn: corrugated, seed: 53 },
  treadPlate: { fn: treadPlate, seed: 59, maxSize: 512 },
  wood: { fn: wood, seed: 61, maxSize: 512 },
  cinderblock: { fn: cinderblock, seed: 67, maxSize: 512 },
  grain: { fn: grain, seed: 71, maxSize: 256 },
  dirt: { fn: dirt, seed: 73, maxSize: 512 },
  hazard: { fn: hazard, seed: 79, maxSize: 256 },
  camoDesert: { fn: camoRecipe(0), seed: 83, maxSize: 256 },
  camoWood: { fn: camoRecipe(1), seed: 89, maxSize: 256 },
  camoUrban: { fn: camoRecipe(2), seed: 97, maxSize: 256 },
  burlap: { fn: burlap, seed: 101, maxSize: 256 },
  gunmetal: { fn: gunmetal, seed: 103, maxSize: 512 },
  polymer: { fn: polymer, seed: 107, maxSize: 512 },
  carbon: { fn: carbon, seed: 109, maxSize: 256 },
  detail: { fn: detail, seed: 113, maxSize: 256 },
};

export function generateTexture(name: string, size: number): TexOut {
  const r = RECIPES[name];
  if (!r) throw new Error('Unbekannte Textur ' + name);
  const n = Math.min(size, r.maxSize ?? size);
  const out = r.fn(n, r.seed);
  out.size = n;
  return out;
}

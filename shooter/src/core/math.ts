import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);
export const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const invLerp = (a: number, b: number, v: number): number => clamp01((v - a) / (b - a || 1e-9));
export const smoothstep = (a: number, b: number, v: number): number => {
  const t = invLerp(a, b, v);
  return t * t * (3 - 2 * t);
};
/** Frame-rate unabhängige exponentielle Glättung. */
export const damp = (cur: number, target: number, lambda: number, dt: number): number =>
  lerp(cur, target, 1 - Math.exp(-lambda * dt));
export const wrapAngle = (a: number): number => {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
};
export const angleDiff = (a: number, b: number): number => wrapAngle(b - a);
export const dampAngle = (cur: number, target: number, lambda: number, dt: number): number =>
  cur + angleDiff(cur, target) * (1 - Math.exp(-lambda * dt));
export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutBack = (t: number): number => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeInQuad = (t: number): number => t * t;
export const easeOutQuad = (t: number): number => 1 - (1 - t) * (1 - t);

/** Deterministischer Zufall (mulberry32). */
export class Rng {
  private s: number;
  constructor(seed = 1) { this.s = seed >>> 0; }
  next(): number {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a: number, b: number): number { return a + (b - a) * this.next(); }
  int(a: number, b: number): number { return Math.floor(this.range(a, b + 1)); }
  pick<T>(arr: readonly T[]): T { return arr[Math.floor(this.next() * arr.length) % arr.length]; }
  chance(p: number): boolean { return this.next() < p; }
  sign(): number { return this.next() < 0.5 ? -1 : 1; }
}

export const rnd = (a = 0, b = 1): number => a + Math.random() * (b - a);
export const rndInt = (a: number, b: number): number => Math.floor(rnd(a, b + 1));
export const rndPick = <T>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length) % arr.length];
export const rndSign = (): number => (Math.random() < 0.5 ? -1 : 1);

/** Zufallsvektor in einem Kegel um die z-Achse (-z = vorne), halber Öffnungswinkel in Rad. */
export function coneSpread(out: THREE.Vector3, dir: THREE.Vector3, halfAngle: number, bias = 0.5): THREE.Vector3 {
  // bias<1 zieht Streuung zur Mitte (realistischere Verteilung)
  const r = Math.pow(Math.random(), bias) * Math.tan(halfAngle);
  const a = Math.random() * TAU;
  const up = Math.abs(dir.y) > 0.99 ? _X : _Y;
  _u.crossVectors(dir, up).normalize();
  _v.crossVectors(dir, _u).normalize();
  out.copy(dir).addScaledVector(_u, Math.cos(a) * r).addScaledVector(_v, Math.sin(a) * r).normalize();
  return out;
}
const _X = new THREE.Vector3(1, 0, 0);
const _Y = new THREE.Vector3(0, 1, 0);
const _u = new THREE.Vector3();
const _v = new THREE.Vector3();

export function hash2(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export const fmt = (n: number): string => Math.round(n).toLocaleString('de-DE');

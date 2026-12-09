import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { MaterialLib } from '../render/Materials';
import { GunBuilder } from '../weapons/GunBuilder';
import { clamp, damp, lerp } from '../core/math';

export type EnemyType = 'assault' | 'tactical' | 'heavy';

export interface TypeLook {
  scale: number; width: number;
  camo: 'camoDesert' | 'camoUrban' | 'camoWood';
  tint: number; vest: number; helmet: number; band: number; skin: number;
  gun: 'rifle' | 'smg' | 'lmg';
}

export const LOOKS: Record<EnemyType, TypeLook> = {
  assault: { scale: 1.0, width: 1.0, camo: 'camoDesert', tint: 0xe2d6bd, vest: 0x5a5648, helmet: 0x6d6a58, band: 0xe6551c, skin: 0xb98c6c, gun: 'rifle' },
  tactical: { scale: 1.0, width: 0.94, camo: 'camoUrban', tint: 0xb4bcc6, vest: 0x24282c, helmet: 0x1d2024, band: 0x1fa6d9, skin: 0xa77c5e, gun: 'smg' },
  heavy: { scale: 1.08, width: 1.28, camo: 'camoWood', tint: 0xb4c09a, vest: 0x3b3f38, helmet: 0x2d312b, band: 0xe0b020, skin: 0x9a7058, gun: 'lmg' },
};

/** Trefferzonen in Welt-Koordinaten */
export interface HitVolume { kind: 'sphere' | 'capsule'; zone: 'head' | 'torso' | 'limb'; a: THREE.Vector3; b: THREE.Vector3; r: number }

export interface AnimInput {
  /** Geschwindigkeit in lokalen Koordinaten (x rechts, z vorwärts) in m/s */
  vx: number; vz: number;
  runSpeed: number;
  crouch: number;
  /** Zielrichtung relativ zur Körperachse (Yaw/Pitch, rad) */
  aimYaw: number; aimPitch: number;
  /** 0 = Waffe locker unten, 1 = angelegt */
  aiming: number;
  /** 0..1 Nachladefortschritt, <0 = nein */
  reload: number;
  /** Blickrichtung des Kopfes relativ (idle: Umschauen) */
  lookYaw: number; lookPitch: number;
}

const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3();
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const Y = new THREE.Vector3(0, 1, 0);

interface Bones {
  hips: THREE.Bone; spine1: THREE.Bone; spine2: THREE.Bone; neck: THREE.Bone; head: THREE.Bone;
  upperL: THREE.Bone; foreL: THREE.Bone; handL: THREE.Bone; upperR: THREE.Bone; foreR: THREE.Bone; handR: THREE.Bone;
  thighL: THREE.Bone; shinL: THREE.Bone; footL: THREE.Bone; thighR: THREE.Bone; shinR: THREE.Bone; footR: THREE.Bone;
}
const BONE_ORDER: (keyof Bones)[] = ['hips', 'spine1', 'spine2', 'neck', 'head', 'upperL', 'foreL', 'handL', 'upperR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'];

/* ───────────────────────── Geometrie-Baukasten (skinned) ───────────────────────── */
interface Part { geo: THREE.BufferGeometry; mat: 'fabric' | 'gear' | 'skin' | 'lens' }

class SkinBuilder {
  parts: Part[] = [];
  private idx: Record<string, number> = {};
  constructor(order: string[]) { order.forEach((n, i) => (this.idx[n] = i)); }

  private finish(g: THREE.BufferGeometry, bones: [number, number][], color: THREE.Color, mat: Part['mat'], weightFn?: (p: THREE.Vector3) => number): void {
    const n = g.attributes.position.count;
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), col = new Float32Array(n * 3);
    const p = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      p.fromBufferAttribute(g.attributes.position as THREE.BufferAttribute, i);
      const w = weightFn ? weightFn(p) : 0; // 0 = erste Bone, 1 = zweite Bone
      si[i * 4] = bones[0][0]; si[i * 4 + 1] = bones[1] ? bones[1][0] : bones[0][0];
      sw[i * 4] = 1 - w; sw[i * 4 + 1] = w;
      col[i * 3] = color.r; col[i * 3 + 1] = color.g; col[i * 3 + 2] = color.b;
    }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.parts.push({ geo: g, mat });
  }

  box(w: number, h: number, d: number, cx: number, cy: number, cz: number, bone: string, color: number, mat: Part['mat'] = 'fabric', tile = 0.5, rot?: [number, number, number], bevel = 0): void {
    const g = new THREE.BoxGeometry(w, h, d, 1, 1, 1).toNonIndexed();
    this.uvScale(g, tile);
    if (bevel > 0) this.bend(g, bevel);
    if (rot) { g.rotateX(rot[0]); g.rotateY(rot[1]); g.rotateZ(rot[2]); }
    g.translate(cx, cy, cz);
    this.finish(g, [[this.idx[bone], 0]], new THREE.Color(color), mat);
  }

  /** Normalen zur Mitte hin verbiegen: wirkt wie abgerundete Kanten. */
  private bend(g: THREE.BufferGeometry, k: number): void {
    const n = g.attributes.normal as THREE.BufferAttribute, p = g.attributes.position as THREE.BufferAttribute;
    g.computeBoundingBox(); const bb = g.boundingBox!;
    const sx = (bb.max.x - bb.min.x) / 2 || 1, sy = (bb.max.y - bb.min.y) / 2 || 1, sz = (bb.max.z - bb.min.z) / 2 || 1;
    for (let i = 0; i < p.count; i++) {
      _v.set(n.getX(i) + (p.getX(i) / sx) * k, n.getY(i) + (p.getY(i) / sy) * k, n.getZ(i) + (p.getZ(i) / sz) * k).normalize();
      n.setXYZ(i, _v.x, _v.y, _v.z);
    }
  }

  private uvScale(g: THREE.BufferGeometry, tile: number): void {
    // Für nicht-indizierte Boxen: UV pro Fläche nach Größe skalieren (über Normalen erkannt)
    const pos = g.attributes.position as THREE.BufferAttribute, nrm = g.attributes.normal as THREE.BufferAttribute, uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const ax = Math.abs(nrm.getX(i)), ay = Math.abs(nrm.getY(i));
      let u: number, v: number;
      if (ax > 0.5) { u = pos.getZ(i); v = pos.getY(i); } else if (ay > 0.5) { u = pos.getX(i); v = pos.getZ(i); } else { u = pos.getX(i); v = pos.getY(i); }
      uv.setXY(i, u / tile, v / tile);
    }
  }

  sphere(r: number, cx: number, cy: number, cz: number, bone: string, color: number, mat: Part['mat'] = 'fabric', sx = 1, sy = 1, sz = 1, tile = 0.5, thetaMax = Math.PI): void {
    const g = new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, thetaMax).toNonIndexed();
    g.scale(sx, sy, sz); g.translate(cx, cy, cz);
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (r * 6.28) / tile, uv.getY(i) * (r * 3.14) / tile);
    this.finish(g, [[this.idx[bone], 0]], new THREE.Color(color), mat);
  }

  /** Verjüngtes Rohr a→b an Knochen `bone`; zum Gelenk hin weich in Kind-/Elternknochen übergeblendet. */
  limb(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, bone: string, child: string | null, parent: string | null, color: number, mat: Part['mat'] = 'fabric', blend = 0.3, tile = 0.5): void {
    const len = a.distanceTo(b);
    const g = new THREE.CylinderGeometry(r1, r0, len, 10, 6, false).toNonIndexed();
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * ((r0 + r1) * 3.14) / tile, uv.getY(i) * len / tile);
    const dir = _v.copy(b).sub(a).normalize().clone();
    _q.setFromUnitVectors(Y, dir);
    g.applyQuaternion(_q);
    _v2.copy(a).add(b).multiplyScalar(0.5);
    g.translate(_v2.x, _v2.y, _v2.z);
    const n = g.attributes.position.count;
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), col = new Float32Array(n * 3);
    const c = new THREE.Color(color);
    const bi = this.idx[bone], ci = child ? this.idx[child] : bi, pi = parent ? this.idx[parent] : bi;
    const p = new THREE.Vector3();
    const sm = (x: number): number => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
    for (let i = 0; i < n; i++) {
      p.fromBufferAttribute(g.attributes.position as THREE.BufferAttribute, i);
      const t = p.sub(a).dot(dir) / len;
      const wc = child ? 0.5 * sm((t - (1 - blend)) / blend) : 0;
      const wp = parent ? 0.5 * (1 - sm(t / blend)) : 0;
      si[i * 4] = bi; si[i * 4 + 1] = ci; si[i * 4 + 2] = pi; si[i * 4 + 3] = bi;
      sw[i * 4] = 1 - wc - wp; sw[i * 4 + 1] = wc; sw[i * 4 + 2] = wp; sw[i * 4 + 3] = 0;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.parts.push({ geo: g, mat });
  }
  /** Zylinder (Hals, Rohre) starr an einen Knochen. */
  cyl(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, bone: string, color: number, mat: Part['mat'] = 'fabric', tile = 0.5): void {
    const len = a.distanceTo(b);
    const g = new THREE.CylinderGeometry(r1, r0, len, 10, 1, false).toNonIndexed();
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * ((r0 + r1) * 3.14) / tile, uv.getY(i) * len / tile);
    _q.setFromUnitVectors(Y, _v.copy(b).sub(a).normalize()); g.applyQuaternion(_q);
    _v2.copy(a).add(b).multiplyScalar(0.5); g.translate(_v2.x, _v2.y, _v2.z);
    this.finish(g, [[this.idx[bone], 0]], new THREE.Color(color), mat);
  }
}

/** Gemeinsame Materialien je Typ (Cache). */
export interface EnemyMats { fabric: THREE.MeshStandardMaterial; gear: THREE.MeshStandardMaterial; skin: THREE.MeshStandardMaterial; lens: THREE.MeshStandardMaterial; gunMetal: THREE.MeshStandardMaterial; gunPoly: THREE.MeshStandardMaterial; flash: THREE.MeshBasicMaterial[] }
const matCache = new Map<string, EnemyMats>();
export function enemyMats(lib: MaterialLib, type: EnemyType): EnemyMats {
  let m = matCache.get(type);
  if (m) return m;
  const L = LOOKS[type];
  const fabric = lib.variant(L.camo, { color: L.tint, env: 0.25, roughness: 1, normalScale: 0.7 });
  fabric.vertexColors = true;
  const gear = lib.variant('polymer', { color: 0xffffff, env: 0.5, normalScale: 0.2 });
  gear.vertexColors = true;
  const skin = lib.register(new THREE.MeshStandardMaterial({ color: L.skin, roughness: 0.62, metalness: 0 }), 0.35);
  const lens = lib.register(new THREE.MeshStandardMaterial({ color: 0x0a0e12, roughness: 0.08, metalness: 0.6, emissive: 0x14212b, emissiveIntensity: 0.6 }), 2.5);
  const gunMetal = lib.variant('gunmetal', { roughness: 1.2, metalness: 0.8, env: 0.7, normalScale: 0.2 }); gunMetal.color.setRGB(2.4, 2.4, 2.5);
  const gunPoly = lib.variant('polymer', { color: 0x2c2f33, env: 0.5, normalScale: 0.15 });
  m = { fabric, gear, skin, lens, gunMetal, gunPoly, flash: [] };
  matCache.set(type, m);
  return m;
}

/** Eine komplette Gegnerfigur mit Skelett. */
export class EnemyModel {
  readonly root = new THREE.Group();
  readonly bones: Bones;
  readonly skeleton: THREE.Skeleton;
  readonly meshes: THREE.SkinnedMesh[] = [];
  readonly gunNode = new THREE.Group();
  readonly muzzle: THREE.Object3D;
  readonly eject: THREE.Object3D;
  private gripR: THREE.Object3D; private gripL: THREE.Object3D; private magM: THREE.Object3D;
  readonly flash: THREE.Group;
  private flashT = 0;
  private flashMat: THREE.MeshBasicMaterial[] = [];
  private phase = Math.random() * 6.28;
  private lenUpper = 0.29; private lenFore = 0.27;
  private breathT = Math.random() * 10;
  /** zusätzliche (additive) Treffer-Reaktion */
  private hitPitch = 0; private hitRoll = 0; private hitYaw = 0; private hitV = [0, 0, 0];
  private kick = 0;
  deathT = -1; deathKind = 0; deathDir = 1;
  private deathPose = { up: [0, 0], fore: [0, 0], thigh: [0, 0], shin: 0, sx: 0 };
  readonly scale: number;
  hipsY = 0.98;
  private pelvisRest = new THREE.Vector3();
  private shoulderOffset = { x: 0.2, y: 0.19 };
  readonly type: EnemyType;
  /** Stärke der Beleuchtung durch Mündungsfeuer */
  readonly flashLight = new THREE.PointLight(0xffa050, 0, 6, 2);

  constructor(lib: MaterialLib, type: EnemyType) {
    this.type = type;
    this.root.rotation.order = 'YXZ';
    const L = LOOKS[type];
    const mats = enemyMats(lib, type);
    this.scale = L.scale;
    const W = L.width;
    // Skelett
    const mk = (name: string, x: number, y: number, z: number, parent?: THREE.Bone): THREE.Bone => {
      const b = new THREE.Bone(); b.name = name; b.position.set(x, y, z); if (parent) parent.add(b); return b;
    };
    const hips = mk('hips', 0, 0.98, 0);
    const spine1 = mk('spine1', 0, 0.1, 0, hips);
    const spine2 = mk('spine2', 0, 0.2, 0, spine1);
    const neck = mk('neck', 0, 0.26, 0, spine2);
    const head = mk('head', 0, 0.09, 0, neck);
    const sx = 0.2 * W;
    const upperL = mk('upperL', -sx, 0.19, 0, spine2), foreL = mk('foreL', 0, -0.29, 0, upperL), handL = mk('handL', 0, -0.26, 0, foreL);
    const upperR = mk('upperR', sx, 0.19, 0, spine2), foreR = mk('foreR', 0, -0.29, 0, upperR), handR = mk('handR', 0, -0.26, 0, foreR);
    const hx = 0.095 * W;
    const thighL = mk('thighL', -hx, -0.03, 0, hips), shinL = mk('shinL', 0, -0.45, 0, thighL), footL = mk('footL', 0, -0.44, 0, shinL);
    const thighR = mk('thighR', hx, -0.03, 0, hips), shinR = mk('shinR', 0, -0.45, 0, thighR), footR = mk('footR', 0, -0.44, 0, shinR);
    this.bones = { hips, spine1, spine2, neck, head, upperL, foreL, handL, upperR, foreR, handR, thighL, shinL, footL, thighR, shinR, footR };
    this.root.add(hips);
    this.root.updateMatrixWorld(true);
    // Rest-Weltpositionen für Geometrie
    const wp = (b: THREE.Bone): THREE.Vector3 => b.getWorldPosition(new THREE.Vector3());
    const P = Object.fromEntries(BONE_ORDER.map((k) => [k, wp(this.bones[k])])) as Record<keyof Bones, THREE.Vector3>;
    const sb = new SkinBuilder(BONE_ORDER as string[]);
    const fabricC = 0xffffff;
    const vest = L.vest, band = L.band;
    const heavy = type === 'heavy';
    const rr = (v: number): number => v * (heavy ? 1.22 : 1) * (type === 'tactical' ? 0.95 : 1);
    // Becken, Torso, Weste
    sb.box(0.34 * W, 0.2, 0.2 * (heavy ? 1.15 : 1), 0, 0.98, 0, 'hips', fabricC, 'fabric', 0.5, undefined, 0.5);
    sb.box(0.36 * W, 0.26, 0.21, 0, 1.17, 0, 'spine1', fabricC, 'fabric', 0.5, undefined, 0.4);
    sb.box(0.4 * W, 0.34, 0.235, 0, 1.4, 0, 'spine2', fabricC, 'fabric', 0.5, undefined, 0.5);
    sb.box(0.44 * W, 0.36, 0.28, 0, 1.38, 0.0, 'spine2', vest, 'gear', 0.4, undefined, 0.6); // Plattenträger
    sb.box(0.4 * W, 0.2, 0.26, 0, 1.15, 0, 'spine1', vest, 'gear', 0.4, undefined, 0.5);
    // Magazintaschen
    for (let i = -1; i <= 1; i++) sb.box(0.085 * W, 0.12, 0.05, i * 0.1 * W, 1.28, -0.16, 'spine2', 0x1b1d20, 'gear', 0.3, undefined, 0.3);
    if (type === 'tactical') {
      sb.box(0.34, 0.3, 0.14, 0, 1.36, 0.19, 'spine2', 0x1a1c1f, 'gear', 0.4, undefined, 0.5); // Rucksack
      sb.box(0.1, 0.16, 0.05, 0.19, 1.05, 0.0, 'spine1', 0x1a1c1f, 'gear', 0.3);
    }
    if (heavy) {
      sb.box(0.5 * W, 0.12, 0.3, 0, 1.58, 0, 'spine2', vest, 'gear', 0.4, undefined, 0.6); // Kragen/Schulterschutz
      for (const s of [-1, 1]) sb.box(0.15, 0.1, 0.22, s * 0.3 * W, 1.54, 0, 'spine2', vest, 'gear', 0.4, [0, 0, s * 0.2], 0.6);
      sb.box(0.34, 0.34, 0.12, 0, 1.36, 0.2, 'spine2', 0x23262a, 'gear', 0.4, undefined, 0.5);
    }
    // Hals + Kopf
    sb.cyl(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 1.66, 0), 0.055, 0.05, 'neck', 0xffffff, 'skin');
    sb.sphere(0.105, 0, 1.73, 0.0, 'head', 0xffffff, 'skin', 0.92, 1.08, 1.0);
    // Helm / Gesichtsschutz
    sb.sphere(0.125, 0, 1.755, 0.005, 'head', L.helmet, 'gear', 1.0, 0.95, 1.08, 0.4, Math.PI * 0.62);
    sb.box(0.25, 0.03, 0.27, 0, 1.745, 0.0, 'head', L.helmet, 'gear', 0.4, undefined, 0.5);
    sb.box(0.255, 0.018, 0.27, 0, 1.775, 0.0, 'head', band, 'gear', 0.3); // farbiges Band (Erkennung)
    sb.box(0.2, 0.06, 0.04, 0, 1.73, -0.1, 'head', 0xffffff, 'lens', 0.2, undefined, 0.4); // Schutzbrille
    sb.box(0.18, 0.07, 0.06, 0, 1.675, -0.07, 'head', 0x1a1c1e, 'gear', 0.3, undefined, 0.5); // Gesichtsmaske
    if (type === 'assault') sb.box(0.04, 0.05, 0.08, 0, 1.82, -0.04, 'head', 0x1a1c1e, 'gear', 0.3); // NVG-Halterung
    if (heavy) { sb.box(0.28, 0.12, 0.12, 0, 1.69, -0.1, 'head', 0x1a1d20, 'gear', 0.4, undefined, 0.6); sb.box(0.26, 0.05, 0.05, 0, 1.745, -0.14, 'head', 0xffffff, 'lens', 0.2); }
    // Arme: Oberarm + Unterarm (weicher Übergang am Ellbogen)
    for (const s of [-1, 1]) {
      const U = s < 0 ? 'upperL' : 'upperR', Fo = s < 0 ? 'foreL' : 'foreR', H = s < 0 ? 'handL' : 'handR';
      sb.limb(P[U], P[Fo], rr(0.058), rr(0.05), U, Fo, 'spine2', fabricC, 'fabric', 0.3);
      sb.limb(P[Fo], P[H], rr(0.05), rr(0.04), Fo, null, U, fabricC, 'fabric', 0.3);
      sb.sphere(rr(0.062), P[U].x, P[U].y, P[U].z, U, fabricC, 'fabric');
      sb.sphere(rr(0.05), P[Fo].x, P[Fo].y, P[Fo].z, Fo, fabricC, 'fabric');
      // Handschuh
      sb.box(0.07, 0.09, 0.045, P[H].x, P[H].y - 0.045, P[H].z, H, 0x1c1d1f, 'gear', 0.3, undefined, 0.5);
      sb.box(0.065, 0.025, 0.055, P[H].x, P[H].y - 0.1, P[H].z - 0.015, H, 0x1c1d1f, 'gear', 0.3, undefined, 0.5);
      // Ellenbogenschützer
      if (type !== 'assault') sb.box(0.07, 0.07, 0.05, P[Fo].x, P[Fo].y + 0.02, P[Fo].z + 0.04, Fo, 0x1a1c1f, 'gear', 0.3, undefined, 0.5);
      // Schulterband
      if (s > 0) sb.box(0.1, 0.045, 0.1, P[U].x, P[U].y - 0.14, P[U].z, U, band, 'gear', 0.3);
    }
    // Beine
    for (const s of [-1, 1]) {
      const T = s < 0 ? 'thighL' : 'thighR', Sh = s < 0 ? 'shinL' : 'shinR', Fo = s < 0 ? 'footL' : 'footR';
      sb.limb(P[T], P[Sh], rr(0.085), rr(0.062), T, Sh, 'hips', fabricC, 'fabric', 0.3);
      sb.limb(P[Sh], P[Fo], rr(0.062), rr(0.047), Sh, null, T, fabricC, 'fabric', 0.3);
      sb.sphere(rr(0.065), P[Sh].x, P[Sh].y, P[Sh].z, Sh, fabricC, 'fabric');
      // Knieschützer
      sb.box(0.11, 0.11, 0.06, P[Sh].x, P[Sh].y + 0.01, P[Sh].z - 0.055, Sh, 0x1a1c1f, 'gear', 0.3, undefined, 0.6);
      // Stiefel
      sb.box(0.105, 0.12, 0.13, P[Fo].x, P[Fo].y + 0.04, P[Fo].z - 0.01, Fo, 0x1c1b19, 'gear', 0.3, undefined, 0.5);
      sb.box(0.1, 0.07, 0.18, P[Fo].x, P[Fo].y - 0.005, P[Fo].z - 0.075, Fo, 0x1c1b19, 'gear', 0.3, undefined, 0.5);
      sb.box(0.108, 0.02, 0.2, P[Fo].x, P[Fo].y - 0.045, P[Fo].z - 0.06, Fo, 0x0c0c0c, 'gear', 0.3);
    }
    // Gürtel mit Holster
    sb.box(0.37 * W, 0.04, 0.22, 0, 1.06, 0, 'hips', 0x1c1d1f, 'gear', 0.3, undefined, 0.5);
    sb.box(0.06, 0.15, 0.07, -0.19 * W, 0.93, 0.0, 'thighL', 0x1c1d1f, 'gear', 0.3);
    // Meshes je Material
    const matMap: Record<Part['mat'], THREE.Material> = { fabric: mats.fabric, gear: mats.gear, skin: mats.skin, lens: mats.lens };
    this.skeleton = new THREE.Skeleton(BONE_ORDER.map((k) => this.bones[k]));
    for (const key of ['fabric', 'gear', 'skin', 'lens'] as const) {
      const gs = sb.parts.filter((p) => p.mat === key).map((p) => p.geo);
      if (!gs.length) continue;
      const geo = mergeGeometries(gs, false)!;
      const mesh = new THREE.SkinnedMesh(geo, matMap[key]);
      mesh.frustumCulled = false;
      mesh.castShadow = true;
      mesh.receiveShadow = false;
      this.root.add(mesh);
      mesh.bind(this.skeleton);
      this.meshes.push(mesh);
    }
    // Waffe
    const gun = buildEnemyGun(L.gun, mats);
    this.gunNode.add(gun.root);
    this.muzzle = gun.muzzle; this.eject = gun.eject; this.gripR = gun.gripR; this.gripL = gun.gripL; this.magM = gun.mag;
    spine2.add(this.gunNode);
    this.gunNode.position.set(0.12 * W, 0.0, -0.3);
    // Mündungsfeuer
    const tex = flashTexture();
    this.flash = new THREE.Group();
    for (const rotY of [0, Math.PI / 2]) {
      const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      m.color.setRGB(3, 2, 1);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), m); p.rotation.y = rotY; p.position.z = -0.12; this.flash.add(p);
      this.flashMat.push(m);
    }
    this.flash.visible = false;
    this.muzzle.add(this.flash);
    // (kein Szenenlicht pro Gegner: Mündungslicht kommt aus dem LightPool)
    this.root.scale.setScalar(L.scale);
    this.lenUpper = 0.29; this.lenFore = 0.27;
    this.root.updateMatrixWorld(true);
    this.pelvisRest.copy(hips.position);
    void damp;
  }

  setShadows(on: boolean): void { for (const m of this.meshes) m.castShadow = on; }

  /** Mündungsfeuer starten. */
  fire(): void {
    this.flashT = 0.06; this.flash.visible = true; this.flash.rotation.z = Math.random() * 6.28;
    this.flash.scale.setScalar(0.8 + Math.random() * 0.6);
    this.kick = 1;
    this.flashLight.intensity = 6;
  }

  /** Treffer-Rückstoß (Richtung im Weltraum, Stärke 0..1.5). */
  hitReact(dirX: number, dirZ: number, strength: number, yaw: number): void {
    // in lokale Achsen drehen
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const lx = dirX * c - dirZ * s, lz = dirX * s + dirZ * c; // Vektor, in den der Treffer schiebt (lokal)
    this.hitV[0] += -lz * strength * 2.2; // Oberkörper kippt zurück bei Treffer von vorne (lz < 0)
    this.hitV[2] += lx * strength * 1.6;
    this.hitV[1] += (Math.random() - 0.5) * strength * 1.4;
  }

  startDeath(kind: number, dirX: number, dirZ: number, yaw: number): void {
    this.deathT = 0; this.deathKind = kind;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const lz = dirX * s + dirZ * c; // >0: Schuss kam von vorn? (Schiebung nach hinten)
    this.deathDir = lz < 0 ? 1 : -1; // 1: nach hinten kippen, -1: nach vorn
    const r = (): number => (Math.random() - 0.5);
    this.deathPose = { up: [0.6 + r() * 1.2, r() * 1.6], fore: [0.3 + r() * 0.6, r() * 1.2], thigh: [r() * 0.9, r() * 0.6], shin: 0.3 + Math.random() * 0.8, sx: r() * 0.5 };
    this.flash.visible = false; this.flashLight.intensity = 0;
  }

  /** Zwei-Knochen-IK: setzt lokale Rotationen so, dass das Ende (Hand) das Ziel in Weltkoordinaten erreicht. */
  private ik(upper: THREE.Bone, lower: THREE.Bone, end: THREE.Bone, target: THREE.Vector3, pole: THREE.Vector3): void {
    upper.updateWorldMatrix(true, false);
    const S = upper.getWorldPosition(_v);
    const s = S.clone();
    const sc = this.root.scale.x;
    const l1 = this.lenUpper * sc, l2 = this.lenFore * sc;
    const dirT = target.clone().sub(s);
    let d = dirT.length();
    d = clamp(d, 0.05, l1 + l2 - 0.005);
    dirT.normalize();
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const pv = pole.clone().addScaledVector(dirT, -pole.dot(dirT)).normalize();
    const E = s.clone().addScaledVector(dirT, a).addScaledVector(pv, h);
    // Oberarm
    this.aim(upper, lower.position, E.clone().sub(s).normalize());
    upper.updateWorldMatrix(false, true);
    // Unterarm
    const T = s.clone().addScaledVector(dirT, d);
    this.aim(lower, end.position, T.sub(E).normalize());
  }

  private aim(bone: THREE.Bone, restChild: THREE.Vector3, worldDir: THREE.Vector3): void {
    bone.parent!.getWorldQuaternion(_q);
    _q.invert();
    const d = worldDir.clone().applyQuaternion(_q).normalize();
    const r = restChild.clone().normalize();
    bone.quaternion.setFromUnitVectors(r, d);
    bone.updateMatrix();
    bone.updateWorldMatrix(true, false);
  }

  update(dt: number, a: AnimInput, time: number): void {
    const B = this.bones;
    if (this.flashT > 0) {
      this.flashT -= dt;
      if (this.flashT <= 0) { this.flash.visible = false; this.flashLight.intensity = 0; } else this.flashLight.intensity = 6 * (this.flashT / 0.06);
    }
    this.kick = Math.max(0, this.kick - dt * 9);
    this.breathT += dt;
    // Treffer-Feder
    for (let i = 0; i < 3; i++) this.hitV[i] += (-this.hitPose(i) * 260 - this.hitV[i] * 18) * dt;
    this.hitPitch += this.hitV[0] * dt; this.hitYaw += this.hitV[1] * dt; this.hitRoll += this.hitV[2] * dt;
    const hp = clamp(this.hitPitch, -0.7, 0.7), hr = clamp(this.hitRoll, -0.6, 0.6);

    if (this.deathT >= 0) { this.updateDeath(dt); return; }

    const speed = Math.hypot(a.vx, a.vz);
    // Gangzyklus
    const stride = 1.9;
    this.phase += dt * speed * stride * (speed > 3.2 ? 1.05 : 1.2);
    const mv = clamp(speed / Math.max(0.1, a.runSpeed), 0, 1.25);
    const amp = clamp(speed / 5, 0, 1) * 0.55 + (speed > 0.1 ? 0.12 : 0);
    const fwd = speed > 0.01 ? a.vz / speed : 0, side = speed > 0.01 ? a.vx / speed : 0;
    const crouch = a.crouch;
    const hipDrop = crouch * 0.46 + Math.abs(Math.sin(this.phase)) * 0.025 * mv;
    B.hips.position.y = this.pelvisRest.y - hipDrop;
    B.hips.position.x = Math.sin(this.phase) * 0.012 * mv;
    // Beine
    for (const s of [0, 1] as const) {
      const q = this.phase + s * Math.PI;
      const th = s === 0 ? B.thighL : B.thighR, sh = s === 0 ? B.shinL : B.shinR, ft = s === 0 ? B.footL : B.footR;
      const swing = Math.sin(q) * amp * 1.25;
      const knee = Math.max(0, Math.cos(q)) * amp * (1.4 + mv * 0.6) + 0.04;
      const cr = crouch;
      const fx = swing * fwd * (1 - cr * 0.5);
      th.rotation.set(fx + cr * 1.12, 0, (s === 0 ? -1 : 1) * (Math.abs(side) * Math.sin(q) * amp * 0.7 + 0.03) + side * Math.sin(q) * amp * 0.5);
      sh.rotation.set(-(knee * (0.4 + Math.abs(fwd) * 0.6) + cr * 2.05), 0, 0);
      ft.rotation.set(-(th.rotation.x + sh.rotation.x) * 0.9 + Math.sin(q) * 0.15 * mv, 0, 0);
    }
    // Rumpf: Vorlage beim Laufen, Atmung, Treffer
    const breath = Math.sin(this.breathT * 1.7) * 0.012;
    const lean = -mv * 0.12 - crouch * 0.18;
    B.spine1.rotation.set(lean * 0.5 + breath + hp * 0.5, a.aimYaw * 0.35 + this.hitYaw * 0.4, hr * 0.5 + Math.sin(this.phase) * 0.02 * mv);
    B.spine2.rotation.set(lean * 0.5 + a.aimPitch * 0.7 * a.aiming + hp * 0.5, a.aimYaw * 0.65 + Math.sin(this.phase + 0.5) * 0.04 * mv + this.hitYaw * 0.6, hr * 0.5 + Math.sin(this.phase) * 0.02 * mv);
    B.neck.rotation.set(-lean * 0.3 + (a.lookPitch - a.aimPitch * 0.7 * a.aiming) * 0.4 - hp * 0.5, (a.lookYaw - a.aimYaw) * 0.5, 0);
    B.head.rotation.set((a.lookPitch - a.aimPitch * 0.7 * a.aiming) * 0.5 + 0.05, (a.lookYaw - a.aimYaw) * 0.5, 0);

    // Waffe halten
    const aim = a.aiming;
    const lowReady = 1 - aim;
    this.gunNode.position.set(0.1 + (1 - aim) * 0.02, -0.06 * lowReady - 0.01, -0.3 + this.kick * 0.05 + lowReady * 0.03 - crouch * 0.0);
    this.gunNode.rotation.set(-0.55 * lowReady + this.kick * 0.04, 0.0, 0.0);
    // Nachladen: Waffe neigt sich, Magazin-Hand wandert
    let leftTarget: THREE.Vector3 | null = null;
    let reloadMag = 0;
    if (a.reload >= 0) {
      const t = a.reload;
      this.gunNode.rotation.z = Math.sin(clamp(t * 3, 0, 1) * Math.PI) * 0.3 * (t < 0.85 ? 1 : 0);
      this.gunNode.rotation.x += -0.25 * Math.sin(clamp(t, 0, 1) * Math.PI);
      reloadMag = t;
    }
    this.gunNode.updateWorldMatrix(true, true);
    // Hand-Ziele in Welt
    const gr = this.gripR.getWorldPosition(new THREE.Vector3());
    let gl = this.gripL.getWorldPosition(new THREE.Vector3());
    if (reloadMag > 0) {
      const t = reloadMag;
      const mag = this.magM.getWorldPosition(new THREE.Vector3());
      const pouch = B.spine2.localToWorld(new THREE.Vector3(-0.14, 0.0, -0.17));
      const down = mag.clone().add(new THREE.Vector3(0, -0.28 * this.root.scale.x, 0));
      if (t < 0.18) gl.lerp(mag, t / 0.18);
      else if (t < 0.34) gl = mag.clone().lerp(down, (t - 0.18) / 0.16);
      else if (t < 0.52) gl = down.clone().lerp(pouch, (t - 0.34) / 0.18);
      else if (t < 0.72) gl = pouch.clone().lerp(mag, (t - 0.52) / 0.2);
      else if (t < 0.84) gl = mag.clone();
      else gl = mag.clone().lerp(this.gripL.getWorldPosition(new THREE.Vector3()), (t - 0.84) / 0.16);
      leftTarget = gl;
    }
    const tgtL = leftTarget ?? gl;
    // Pole-Vektoren: Ellbogen nach unten/außen
    const sc = this.root.scale.x;
    const yawQ = this.root.getWorldQuaternion(_q2);
    const poleR = new THREE.Vector3(0.6, -1, 0.2).applyQuaternion(yawQ);
    const poleL = new THREE.Vector3(-0.6, -1, 0.2).applyQuaternion(yawQ);
    void sc;
    this.ik(B.upperR, B.foreR, B.handR, gr, poleR);
    this.ik(B.upperL, B.foreL, B.handL, tgtL, poleL);
    B.handR.updateWorldMatrix(true, false);
    void time;
  }

  private hitPose(i: number): number { return i === 0 ? this.hitPitch : i === 1 ? this.hitYaw : this.hitRoll; }

  private updateDeath(dt: number): void {
    const B = this.bones;
    this.deathT += dt;
    const t = this.deathT;
    const k = clamp(t / 0.85, 0, 1);
    const ease = k * k * (3 - 2 * k);
    const dp = this.deathPose, d = this.deathDir;
    // Knie knicken ein, dann kippt der Körper
    const kneel = clamp(t / 0.35, 0, 1);
    B.hips.position.y = this.pelvisRest.y - kneel * 0.38 * (1 - ease * 0.4);
    B.thighL.rotation.set(0.9 * kneel + dp.thigh[0] * ease, 0, -0.1 * ease); B.thighR.rotation.set(1.1 * kneel - dp.thigh[0] * ease, 0, 0.1 * ease);
    B.shinL.rotation.set(-1.7 * kneel - dp.shin * ease * 0.5, 0, 0); B.shinR.rotation.set(-1.9 * kneel, 0, 0);
    B.footL.rotation.set(0.5 * kneel, 0, 0); B.footR.rotation.set(0.4 * kneel, 0, 0);
    // Oberkörper: nach hinten / vorn
    B.spine1.rotation.set(d * 0.35 * ease, 0, dp.sx * ease); B.spine2.rotation.set(d * 0.3 * ease, 0, 0);
    B.neck.rotation.set(d * 0.3 * ease, 0, 0); B.head.rotation.set(d * 0.2 * ease, dp.sx * ease, 0);
    // Arme fallen locker / strecken sich
    B.upperL.rotation.set(dp.up[0] * ease * d, 0, 0.3 + dp.up[1] * 0.5 * ease); B.upperR.rotation.set(dp.up[1] * ease, 0, -0.3 - dp.up[0] * 0.5 * ease);
    B.foreL.rotation.set(-dp.fore[0] * ease, 0, 0); B.foreR.rotation.set(-dp.fore[1] * ease, 0, 0);
    // Gesamter Körper kippt um die Füße
    const fall = clamp((t - 0.12) / 0.75, 0, 1);
    const fe = fall * fall * (3 - 2 * fall) + (fall >= 1 ? Math.sin((t - 0.87) * 18) * 0.03 * Math.exp(-(t - 0.87) * 8) : 0);
    this.root.rotation.x = -d * fe * (Math.PI / 2 - 0.12);
    this.root.position.y = 0;
    // Waffe fällt weg: sinkt und kippt
    this.gunNode.position.set(0.12 + 0.18 * ease * d, -0.1 * ease, -0.3 + 0.1 * ease);
    this.gunNode.rotation.set(-0.4 * ease, 0.4 * ease, 0.5 * ease);
  }

  /** Trefferzonen in Weltkoordinaten (nutzt die Knochen-Weltmatrizen). */
  getVolumes(out: HitVolume[]): HitVolume[] {
    const B = this.bones;
    const sc = this.root.scale.x;
    const heavy = this.type === 'heavy' ? 1.2 : 1;
    const p = (b: THREE.Bone, y = 0): THREE.Vector3 => { const v = b.getWorldPosition(new THREE.Vector3()); if (y) v.y += y * sc; return v; };
    const set = (i: number, kind: HitVolume['kind'], zone: HitVolume['zone'], a: THREE.Vector3, b: THREE.Vector3, r: number): void => {
      let v = out[i];
      if (!v) { v = { kind, zone, a: new THREE.Vector3(), b: new THREE.Vector3(), r }; out[i] = v; }
      v.kind = kind; v.zone = zone; v.a.copy(a); v.b.copy(b); v.r = r;
    };
    B.head.updateWorldMatrix(true, false);
    const head = _v.copy(B.head.getWorldPosition(new THREE.Vector3()));
    // Kopf: Mittelpunkt etwas über dem Kopf-Knochen entlang der Kopfachse
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(B.head.getWorldQuaternion(_q));
    const headC = head.clone().addScaledVector(up, 0.085 * sc);
    set(0, 'sphere', 'head', headC, headC, 0.125 * sc);
    set(1, 'capsule', 'torso', p(B.hips, 0.02), p(B.spine2, 0.12), 0.2 * sc * Math.sqrt(heavy));
    set(2, 'capsule', 'limb', p(B.upperL), p(B.handL), 0.075 * sc * heavy);
    set(3, 'capsule', 'limb', p(B.upperR), p(B.handR), 0.075 * sc * heavy);
    set(4, 'capsule', 'limb', p(B.thighL), p(B.footL), 0.095 * sc * heavy);
    set(5, 'capsule', 'limb', p(B.thighR), p(B.footR), 0.095 * sc * heavy);
    return out;
  }

  /** Weltposition eines Knochens (Zielpunkte). */
  boneWorld(name: keyof Bones, out: THREE.Vector3): THREE.Vector3 { return this.bones[name].getWorldPosition(out); }
}

/* ───────────────────────── Waffe der Gegner ───────────────────────── */
function buildEnemyGun(kind: 'rifle' | 'smg' | 'lmg', m: EnemyMats): { root: THREE.Group; muzzle: THREE.Object3D; eject: THREE.Object3D; gripR: THREE.Object3D; gripL: THREE.Object3D; mag: THREE.Object3D } {
  const b = new GunBuilder();
  const metal = m.gunMetal, poly = m.gunPoly;
  const long = kind === 'lmg' ? 1.25 : kind === 'smg' ? 0.8 : 1;
  b.box('root', poly, 0.045, 0.07, 0.26, 0, 0, 0.0, [0, 0, 0], 0.3, 0.5);
  b.box('root', poly, 0.05, 0.055, 0.3 * long, 0, 0.0, -0.27 * long);
  b.slab('root', metal, -0.01, 0.033, -0.4 * long, 0.01, 0.042, 0.1);
  b.cyl('root', metal, 0.009, 0.009, 0.14, 0, 0.004, -0.5 * long, 'z', 8);
  b.cyl('root', metal, 0.012, 0.012, 0.07, 0, 0.004, -0.58 * long, 'z', 8);
  b.box('root', poly, 0.034, 0.1, 0.045, 0, -0.1, 0.09, [-0.35, 0, 0], 0.3, 0.5);
  b.box('root', poly, 0.04, 0.075, 0.17, 0, -0.012, 0.25, [0.05, 0, 0], 0.3, 0.5);
  b.cyl('root', metal, 0.016, 0.016, 0.16, 0, -0.002, 0.18, 'z', 8);
  b.node('mag', 'root', 0, -0.06, -0.045);
  if (kind === 'lmg') {
    b.box('mag', poly, 0.14, 0.12, 0.1, 0, -0.06, 0, [0, 0, 0], 0.3, 0.5);
    b.box('root', metal, 0.06, 0.05, 0.08, 0, 0.056, -0.15);
    b.cyl('root', metal, 0.004, 0.004, 0.26, 0.03, -0.08, -0.58, 'z', 6); b.cyl('root', metal, 0.004, 0.004, 0.26, -0.03, -0.08, -0.58, 'z', 6);
  } else {
    b.box('mag', metal, 0.028, 0.14, 0.05, 0, -0.07, 0, [0.05, 0, 0], 0.3, 0.5);
  }
  if (kind === 'rifle') { b.box('root', poly, 0.03, 0.04, 0.09, 0, 0.065, -0.02); b.box('root', metal, 0.012, 0.012, 0.07, 0, 0.085, -0.02); }
  if (kind === 'smg') b.box('root', poly, 0.032, 0.03, 0.12, 0, 0.056, -0.03);
  b.build();
  const muzzle = b.marker('muzzle', 0, 0.004, -0.62 * long - 0.03);
  const eject = b.marker('eject', 0.026, 0.014, -0.02);
  const gripR = b.marker('gripR', 0.012, -0.095, 0.1);
  const gripL = b.marker('gripL', -0.012, -0.03, -0.3 * long);
  return { root: b.root, muzzle, eject, gripR, gripL, mag: b.markers.mag ?? b.nodes.mag };
}

let _flashTex: THREE.Texture | null = null;
function flashTexture(): THREE.Texture {
  if (_flashTex) return _flashTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,220,140,0.8)'); g.addColorStop(1, 'rgba(255,140,40,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  _flashTex = new THREE.CanvasTexture(c);
  return _flashTex;
}
export { lerp };

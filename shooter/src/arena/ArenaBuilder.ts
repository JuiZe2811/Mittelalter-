import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { MaterialLib } from '../render/Materials';
import { World, F, Surf, type SurfId, type Box } from './Collision';
import { hash2 } from '../core/math';

export interface AddOpts {
  cast?: boolean;
  /** Kleinteil: wird auf Distanz ausgeblendet (LOD) */
  detail?: boolean;
  color?: number | THREE.Color;
  /** UV-Versatz zufällig pro Objekt (für Props) */
  uvJitter?: boolean;
  /** Kollision: true = Standard, false = keine, Zahl = Flags */
  col?: boolean | number;
  surf?: SurfId;
  tag?: string;
  /** Skalierung der UV-Kachel */
  uvScale?: number;
  /** Boden-AO verwenden (Material-spezifisch) */
}

interface Batch { key: string; matKey: string; geos: THREE.BufferGeometry[]; cast: boolean; detail: boolean }

const SURF_BY_MAT: Record<string, SurfId> = {
  concrete: Surf.Concrete, floor: Surf.Concrete, block: Surf.Concrete, asphalt: Surf.Dirt, dirt: Surf.Dirt,
  steel: Surf.Metal, corrugated: Surf.Metal, tread: Surf.Metal, paint: Surf.Metal, hazard: Surf.Metal, rubber: Surf.Metal,
  wood: Surf.Wood, burlap: Surf.Sand, glass: Surf.Glass,
};

const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();

/**
 * Sammelt statische Geometrie in Welt-Koordinaten, erzeugt konsistente Welt-UVs und vereint sie
 * zu wenigen Draw-Calls (pro Chunk × Material). Registriert gleichzeitig die Kollisionsboxen.
 */
export class ArenaBuilder {
  readonly group = new THREE.Group();
  private batches = new Map<string, Batch>();
  private stack: THREE.Matrix4[] = [];
  private cur = new THREE.Matrix4();
  readonly detailMeshes: { mesh: THREE.Object3D; cx: number; cz: number; r: number }[] = [];
  readonly instanced: THREE.InstancedMesh[] = [];
  chunk = 28;
  private seed = 1;

  constructor(readonly lib: MaterialLib, readonly world: World) { this.group.name = 'arena'; }

  // ───────────── Transform-Stack ─────────────
  push(x = 0, y = 0, z = 0, rotY = 0, scale = 1): this {
    this.stack.push(this.cur.clone());
    _q.setFromEuler(_e.set(0, rotY, 0));
    _m.compose(_v.set(x, y, z), _q, new THREE.Vector3(scale, scale, scale));
    this.cur.multiply(_m);
    return this;
  }
  pushEuler(x: number, y: number, z: number, rx: number, ry: number, rz: number): this {
    this.stack.push(this.cur.clone());
    _q.setFromEuler(_e.set(rx, ry, rz));
    _m.compose(_v.set(x, y, z), _q, new THREE.Vector3(1, 1, 1));
    this.cur.multiply(_m);
    return this;
  }
  pop(): this { this.cur.copy(this.stack.pop()!); return this; }
  get matrix(): THREE.Matrix4 { return this.cur; }

  /** Lokalen Punkt in Weltkoordinaten umrechnen (aktueller Stack). */
  toWorld(x: number, y: number, z: number, out = new THREE.Vector3()): THREE.Vector3 { return out.set(x, y, z).applyMatrix4(this.cur); }

  // ───────────── Kernfunktion ─────────────
  /** Geometrie (lokal) transformieren, UVs vergeben und in den passenden Batch einsortieren. */
  addGeo(geo: THREE.BufferGeometry, matKey: string, o: AddOpts = {}, extra?: THREE.Matrix4): THREE.BufferGeometry {
    let g = geo;
    if (g.index) g = g.toNonIndexed();
    if (g === geo) g = geo.clone();
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    const m = extra ? this.cur.clone().multiply(extra) : this.cur;
    g.applyMatrix4(m);
    const tile = (this.lib.tiles[matKey] ?? 2) * (o.uvScale ?? 1);
    this.projectUV(g, tile, o.uvJitter ?? false, matKey);
    this.colorize(g, o.color);
    g.computeBoundingBox();
    const bb = g.boundingBox!;
    const cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
    const cast = o.cast ?? true, detail = o.detail ?? false;
    const ck = `${Math.floor(cx / this.chunk)}_${Math.floor(cz / this.chunk)}`;
    const key = `${ck}|${matKey}|${cast ? 1 : 0}|${detail ? 1 : 0}`;
    let b = this.batches.get(key);
    if (!b) { b = { key, matKey, geos: [], cast, detail }; this.batches.set(key, b); }
    b.geos.push(g);
    return g;
  }

  private projectUV(g: THREE.BufferGeometry, tile: number, jitter: boolean, matKey: string): void {
    // Materialien mit eigener UV-Logik (z. B. Glas) überspringen
    if (matKey === 'glass' || !(matKey in this.lib.tiles)) return;
    const p = g.attributes.position as THREE.BufferAttribute, n = g.attributes.normal as THREE.BufferAttribute, uv = g.attributes.uv as THREE.BufferAttribute;
    const inv = 1 / tile;
    let ou = 0, ov = 0;
    if (jitter) { g.computeBoundingBox(); const c = g.boundingBox!.min; ou = hash2(Math.floor(c.x * 7), Math.floor(c.z * 7)); ov = hash2(Math.floor(c.z * 13), Math.floor(c.y * 5 + 3)); }
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
      let u: number, v: number;
      if (ay >= ax && ay >= az) { u = x; v = z; }
      else if (ax >= az) { u = z; v = y; }
      else { u = x; v = y; }
      uv.setXY(i, u * inv + ou, v * inv + ov);
    }
  }

  private colorize(g: THREE.BufferGeometry, color?: number | THREE.Color): void {
    const c = new THREE.Color(color ?? 0xffffff);
    const cnt = g.attributes.position.count;
    const arr = new Float32Array(cnt * 3);
    for (let i = 0; i < cnt; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  }

  // ───────────── Primitive ─────────────
  private collideBox(box: THREE.Box3, o: AddOpts, matKey: string): Box | null {
    if (o.col === false) return null;
    const flags = typeof o.col === 'number' ? o.col : F.ALL;
    const surf = o.surf ?? SURF_BY_MAT[matKey] ?? Surf.Concrete;
    return this.world.add(box.min.x, box.min.y, box.min.z, box.max.x, box.max.y, box.max.z, flags, surf, o.tag);
  }

  /** Quader (Mittelpunkt, Größe). Gibt die Kollisionsbox zurück (falls vorhanden). */
  box(cx: number, cy: number, cz: number, w: number, h: number, d: number, matKey: string, o: AddOpts = {}): Box | null {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(cx, cy, cz);
    this.addGeo(g, matKey, o);
    if (o.col === false) return null;
    return this.colBox(cx, cy, cz, w, h, d, matKey, o);
  }

  private colBox(cx: number, cy: number, cz: number, w: number, h: number, d: number, matKey: string, o: AddOpts): Box | null {
    const bb = new THREE.Box3(new THREE.Vector3(cx - w / 2, cy - h / 2, cz - d / 2), new THREE.Vector3(cx + w / 2, cy + h / 2, cz + d / 2));
    bb.applyMatrix4(this.cur);
    return this.collideBox(bb, o, matKey);
  }

  /** Quader ohne Kollision (Details). */
  deco(cx: number, cy: number, cz: number, w: number, h: number, d: number, matKey: string, o: AddOpts = {}): void {
    this.box(cx, cy, cz, w, h, d, matKey, { col: false, ...o });
  }

  /** Quader per min/max-Ecken. */
  boxMM(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, matKey: string, o: AddOpts = {}): Box | null {
    return this.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), matKey, o);
  }

  cyl(cx: number, cy: number, cz: number, rTop: number, rBot: number, h: number, matKey: string, seg = 14, o: AddOpts = {}): Box | null {
    const g = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1);
    g.translate(cx, cy, cz);
    this.addGeo(g, matKey, o);
    if (o.col === true || typeof o.col === 'number') {
      const r = Math.max(rTop, rBot);
      return this.colBox(cx, cy, cz, r * 2, h, r * 2, matKey, o);
    }
    return null;
  }

  /** Zylinder entlang beliebiger Achse (von a nach b). */
  rod(a: THREE.Vector3, b: THREE.Vector3, r: number, matKey: string, seg = 8, o: AddOpts = {}): void {
    const len = a.distanceTo(b);
    if (len < 1e-4) return;
    const g = new THREE.CylinderGeometry(r, r, len, seg, 1);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), _n.copy(b).sub(a).normalize());
    const mid = a.clone().add(b).multiplyScalar(0.5);
    g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
    this.addGeo(g, matKey, { col: false, ...o });
  }

  sphere(cx: number, cy: number, cz: number, r: number, matKey: string, o: AddOpts = {}, sx = 1, sy = 1, sz = 1): void {
    const g = new THREE.SphereGeometry(r, 12, 8);
    g.scale(sx, sy, sz);
    g.translate(cx, cy, cz);
    this.addGeo(g, matKey, { col: false, ...o });
  }

  /** Beliebige Geometrie (z. B. Extrude, Lathe) einfügen. */
  geo(g: THREE.BufferGeometry, matKey: string, o: AddOpts = {}): void {
    const ng = this.addGeo(g, matKey, { col: false, ...o });
    if (o.col) {
      ng.computeBoundingBox();
      this.collideBox(ng.boundingBox!.clone(), o, matKey);
    }
  }

  /** Extrusion eines 2D-Profils (in der XY-Ebene) entlang Z. */
  extrude(points: [number, number][], depth: number, matKey: string, o: AddOpts = {}, bevel = 0): void {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 4 });
    g.translate(0, 0, -depth / 2);
    this.geo(g, matKey, o);
  }

  /** Rohr/Kabel entlang Punkten (Catmull-Rom). */
  tube(points: THREE.Vector3[], r: number, matKey: string, o: AddOpts & { seg?: number; closed?: boolean; tension?: number } = {}): void {
    const curve = new THREE.CatmullRomCurve3(points, o.closed ?? false, 'catmullrom', o.tension ?? 0.3);
    const g = new THREE.TubeGeometry(curve, o.seg ?? Math.max(8, points.length * 8), r, 6, o.closed ?? false);
    this.addGeo(g, matKey, { col: false, ...o });
  }

  /** Instanzierte Objekte (gleiche Geometrie, viele Transformationen). */
  instances(geo: THREE.BufferGeometry, material: THREE.Material, matrices: THREE.Matrix4[], cast = true): THREE.InstancedMesh | null {
    if (!matrices.length) return null;
    const im = new THREE.InstancedMesh(geo, material, matrices.length);
    matrices.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = cast; im.receiveShadow = true;
    im.computeBoundingSphere();
    this.group.add(im);
    this.instanced.push(im);
    return im;
  }

  matFor(key: string): THREE.Material { return this.lib.mats[key] ?? this.lib.extra[key]; }

  /** Erzeugt alle Meshes. */
  finish(): THREE.Group {
    for (const b of this.batches.values()) {
      if (!b.geos.length) continue;
      const merged = mergeGeometries(b.geos, false);
      for (const g of b.geos) g.dispose();
      if (!merged) { console.warn('Merge fehlgeschlagen', b.key); continue; }
      merged.computeBoundingSphere();
      const mat = this.matFor(b.matKey);
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = b.cast && b.matKey !== 'glass';
      mesh.receiveShadow = b.matKey !== 'glass' ? true : false;
      mesh.name = b.key;
      if (b.matKey === 'glass') mesh.renderOrder = 2;
      this.group.add(mesh);
      if (b.detail) {
        const s = merged.boundingSphere!;
        this.detailMeshes.push({ mesh, cx: s.center.x, cz: s.center.z, r: s.radius });
      }
    }
    this.batches.clear();
    return this.group;
  }
}

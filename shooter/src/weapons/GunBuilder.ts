import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export type Rot = [number, number, number];

/**
 * Baut Waffen- und Handmodelle aus Primitiven. Die Teile werden je Knoten und Material zu
 * einem Mesh verschmolzen, damit Waffen trotz hoher Detaildichte nur wenige Draw-Calls brauchen.
 * Konvention: Mündung zeigt nach -Z, oben = +Y, rechts = +X.
 */
export class GunBuilder {
  readonly root = new THREE.Group();
  readonly nodes: Record<string, THREE.Group> = {};
  readonly markers: Record<string, THREE.Object3D> = {};
  private acc = new Map<string, Map<THREE.Material, THREE.BufferGeometry[]>>();
  private seed = 1;

  constructor() { this.nodes.root = this.root; }

  /** Neuer beweglicher Knoten mit eigenem Drehpunkt. */
  node(name: string, parent = 'root', x = 0, y = 0, z = 0): THREE.Group {
    const g = new THREE.Group();
    g.name = name; g.position.set(x, y, z);
    this.nodes[parent].add(g);
    this.nodes[name] = g;
    return g;
  }

  marker(name: string, x: number, y: number, z: number, rot: Rot = [0, 0, 0], parent = 'root'): THREE.Object3D {
    const o = new THREE.Object3D();
    o.name = name; o.position.set(x, y, z); o.rotation.set(rot[0], rot[1], rot[2]);
    this.nodes[parent].add(o);
    this.markers[name] = o;
    return o;
  }

  private push(nodeName: string, mat: THREE.Material, g: THREE.BufferGeometry): void {
    let m = this.acc.get(nodeName);
    if (!m) { m = new Map(); this.acc.set(nodeName, m); }
    let l = m.get(mat);
    if (!l) { l = []; m.set(mat, l); }
    l.push(g);
  }

  private rnd(): number { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }

  box(node: string, mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, rot: Rot = [0, 0, 0], tile = 0.25, bevel = 0): void {
    let g: THREE.BufferGeometry = new THREE.BoxGeometry(w, h, d);
    // UVs pro Fläche auf Weltgröße skalieren
    const uv = g.attributes.uv as THREE.BufferAttribute;
    const dims: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    const ox = this.rnd(), oy = this.rnd();
    for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
      const k = f * 4 + i;
      uv.setXY(k, uv.getX(k) * dims[f][0] / tile + ox, uv.getY(k) * dims[f][1] / tile + oy);
    }
    if (bevel > 0) g = this.chamfer(g as THREE.BoxGeometry, bevel);
    g.rotateX(rot[0]); g.rotateY(rot[1]); g.rotateZ(rot[2]);
    g.translate(x, y, z);
    this.push(node, mat, g);
  }

  /** Leicht abgerundete Optik: Normalen zur Mitte hin verbiegen (billiger Bevel-Ersatz). */
  private chamfer(g: THREE.BoxGeometry, k: number): THREE.BufferGeometry {
    const n = g.attributes.normal as THREE.BufferAttribute, p = g.attributes.position as THREE.BufferAttribute;
    g.computeBoundingBox();
    const bb = g.boundingBox!;
    const sx = (bb.max.x - bb.min.x) / 2 || 1, sy = (bb.max.y - bb.min.y) / 2 || 1, sz = (bb.max.z - bb.min.z) / 2 || 1;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.set(n.getX(i) + (p.getX(i) / sx) * k, n.getY(i) + (p.getY(i) / sy) * k, n.getZ(i) + (p.getZ(i) / sz) * k).normalize();
      n.setXYZ(i, v.x, v.y, v.z);
    }
    return g;
  }

  cyl(node: string, mat: THREE.Material, rTop: number, rBot: number, len: number, x: number, y: number, z: number, axis: 'x' | 'y' | 'z' = 'z', seg = 14, tile = 0.25, open = false): void {
    const g = new THREE.CylinderGeometry(rTop, rBot, len, seg, 1, open);
    const uv = g.attributes.uv as THREE.BufferAttribute;
    const circ = Math.PI * (rTop + rBot);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * circ / tile, uv.getY(i) * len / tile);
    if (axis === 'z') g.rotateX(Math.PI / 2); else if (axis === 'x') g.rotateZ(Math.PI / 2);
    g.translate(x, y, z);
    this.push(node, mat, g);
  }

  sphere(node: string, mat: THREE.Material, r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, seg = 12): void {
    const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 4));
    g.scale(sx, sy, sz); g.translate(x, y, z);
    this.push(node, mat, g);
  }

  /** Quader über zwei Eckpunkte (praktisch für Rails und Platten). */
  slab(node: string, mat: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tile = 0.25): void {
    this.box(node, mat, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, [0, 0, 0], tile);
  }

  /** Verschmilzt alles und hängt die Meshes an die Knoten. */
  build(castShadow = false): THREE.Group {
    for (const [nodeName, mats] of this.acc) {
      for (const [mat, geos] of mats) {
        const gs = geos.map((g) => (g.index ? g.toNonIndexed() : g));
        for (const g of gs) { if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); }
        const merged = mergeGeometries(gs, false);
        if (!merged) continue;
        const mesh = new THREE.Mesh(merged, mat);
        mesh.castShadow = castShadow; mesh.receiveShadow = false;
        mesh.frustumCulled = false;
        this.nodes[nodeName].add(mesh);
      }
    }
    this.acc.clear();
    return this.root;
  }
}

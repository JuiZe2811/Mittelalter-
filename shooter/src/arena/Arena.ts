import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { World } from './Collision';
import { NavGrid } from './Nav';
import { ArenaBuilder } from './ArenaBuilder';
import { Environment } from './Environment';
import { PropCtx, getBarrelGeo, type ExplosiveDef, type GlassPane } from './Props';
import { buildLayout, type LayoutInfo } from './Layout';
import type { MaterialLib, FloorAO } from '../render/Materials';
import type { LightPool } from '../render/Lighting';
import { Rng } from '../core/math';
import type { QualityProfile } from '../game/Quality';

/** Die komplette Spielwelt: Geometrie, Kollision, Navigation, Umgebungseffekte. */
export class Arena {
  readonly world = new World();
  readonly nav: NavGrid;
  readonly group = new THREE.Group();
  env!: Environment;
  ctx!: PropCtx;
  info!: LayoutInfo;
  private detail: { mesh: THREE.Object3D; cx: number; cz: number; r: number }[] = [];
  private detailT = 0;
  private detailDist = 80;
  private floorAO: FloorAO | null = null;
  readonly buildStats = { boxes: 0, nodes: 0, covers: 0, ms: 0 };

  constructor(readonly lib: MaterialLib, readonly lights: LightPool) {
    this.nav = new NavGrid(this.world);
  }

  get explosives(): ExplosiveDef[] { return this.ctx.explosives; }
  get glass(): GlassPane[] { return this.ctx.glass; }

  build(): void {
    const t0 = performance.now();
    const b = new ArenaBuilder(this.lib, this.world);
    this.env = new Environment(this.lights);
    this.ctx = new PropCtx(b, this.env, new Rng(1337));
    this.info = buildLayout(this.ctx);
    this.buildInstanced(b);
    b.finish();
    this.env.build(b.group, (gs) => mergeGeometries(gs, false));
    this.group.add(b.group);
    this.detail = b.detailMeshes;
    this.world.build();
    this.nav.build();
    this.nav.computeReach(this.info.playerSpawn.x, this.info.playerSpawn.z);
    this.floorAO = this.buildFloorAO();
    this.lib.setFloorAO(this.floorAO, 1);
    this.buildStats.boxes = this.world.boxes.length;
    this.buildStats.nodes = this.nav.count;
    this.buildStats.covers = this.nav.covers.length;
    this.buildStats.ms = performance.now() - t0;
  }

  private buildInstanced(b: ArenaBuilder): void {
    const c = this.ctx;
    const withWhite = (g: THREE.BufferGeometry): THREE.BufferGeometry => {
      const n = g.attributes.position.count;
      g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
      return g;
    };
    // Sandsäcke
    const bag = withWhite(new THREE.SphereGeometry(1, 10, 7));
    const bagMat = this.lib.mats.burlap;
    b.instances(bag, bagMat, c.sandbag);
    // Fässer
    const bm: THREE.Matrix4[] = c.barrels.map((x) => x.m);
    const im = b.instances(getBarrelGeo(), this.lib.mats.paint, bm);
    if (im) c.barrels.forEach((x, i) => im.setColorAt(i, x.color));
    if (im?.instanceColor) im.instanceColor.needsUpdate = true;
    // Leitkegel
    const cone = new THREE.ConeGeometry(0.17, 0.62, 10); cone.translate(0, 0.35, 0);
    const base = new THREE.BoxGeometry(0.42, 0.04, 0.42); base.translate(0, 0.02, 0);
    const cg = mergeGeometries([cone.toNonIndexed(), base.toNonIndexed()], false)!;
    withWhite(cg);
    const cm = b.instances(cg, this.lib.mats.paint, c.cones.map((x) => x.m), false);
    if (cm) c.cones.forEach((x, i) => cm.setColorAt(i, x.color));
    // Schutt
    const rock = withWhite(new THREE.DodecahedronGeometry(1, 0));
    const rm = this.lib.mats.concrete;
    const rk = b.instances(rock, rm, c.rocks, false);
    if (rk) { const col = new THREE.Color(0x77756f); for (let i = 0; i < c.rocks.length; i++) rk.setColorAt(i, col.clone().multiplyScalar(0.7 + Math.random() * 0.5)); }
  }

  /** Boden-AO: weiche Kontaktschatten aller bodennahen Boxen, in einer Textur. */
  private buildFloorAO(): FloorAO {
    const ppm = 6, minX = -44, minZ = -46, sizeX = 108, sizeZ = 92;
    const cv = document.createElement('canvas'); cv.width = sizeX * ppm; cv.height = sizeZ * ppm;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    const layers: [number, number][] = [[1.0, 0.07], [0.7, 0.09], [0.45, 0.11], [0.25, 0.14], [0.1, 0.18], [0.0, 0.22]];
    const skip = new Set(['stairs', 'railing', 'fence', 'glass']);
    const rect = (x0: number, z0: number, x1: number, z1: number, e: number, a: number): void => {
      g.fillStyle = `rgba(0,0,0,${a})`;
      g.fillRect((x0 - e - minX) * ppm, (z0 - e - minZ) * ppm, (x1 - x0 + 2 * e) * ppm, (z1 - z0 + 2 * e) * ppm);
    };
    for (const bx of this.world.boxes) {
      if (skip.has(bx.tag ?? '')) continue;
      if (bx.y0 > 0.6 || bx.y1 < 0.25) {
        // Schatten unter Mezzaninen / Plattformen
        if (bx.y0 > 2 && bx.y0 < 6 && (bx.x1 - bx.x0) * (bx.z1 - bx.z0) > 12) rect(bx.x0, bx.z0, bx.x1, bx.z1, 0.2, 0.26);
        continue;
      }
      const tall = bx.y1 > 1.2;
      for (const [e, a] of layers) rect(bx.x0, bx.z0, bx.x1, bx.z1, e * (tall ? 1.25 : 0.9), a * (tall ? 1 : 0.8));
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.flipY = false; tex.colorSpace = THREE.NoColorSpace; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 4;
    return { tex, minX, minZ, sizeX, sizeZ };
  }

  setVariant(id: 'dusk' | 'night' | 'fog', q: QualityProfile): void {
    this.env.setVariant(id, q.shafts);
    this.env.shaftIntensity = id === 'night' ? 0.9 : id === 'fog' ? 1.2 : 1;
    for (const l of this.env.lamps) {
      if (l.tag === 'weld') continue;
    }
    this.detailDist = q.detailDistance;
  }

  update(dt: number, t: number, cam: THREE.Vector3): void {
    this.env.update(dt, t);
    this.detailT -= dt;
    if (this.detailT <= 0) {
      this.detailT = 0.3;
      for (const d of this.detail) {
        const dx = d.cx - cam.x, dz = d.cz - cam.z;
        d.mesh.visible = Math.hypot(dx, dz) - d.r < this.detailDist;
      }
    }
  }

  /** Glas zerbrechen. */
  breakGlass(p: GlassPane): void {
    if (p.broken) return;
    p.broken = true; p.mesh.visible = false; p.box.enabled = false;
  }

  killBarrel(def: ExplosiveDef): void {
    if (!def.alive) return;
    def.alive = false; def.mesh.visible = false; def.box.enabled = false;
  }

  /** Setzt zerstörte Dinge zurück (Neustart). */
  reset(): void {
    for (const p of this.ctx.glass) { p.broken = false; p.mesh.visible = true; p.box.enabled = true; }
    for (const e of this.ctx.explosives) { e.alive = true; e.hp = 40; e.mesh.visible = true; e.box.enabled = true; }
  }
}

import * as THREE from 'three';
import { Particles } from './Particles';
import { bulletHoleTex, scorchTex, bloodTex } from '../render/Sprites';
import { Surf, type SurfId, type World, F } from '../arena/Collision';
import type { LightPool } from '../render/Lighting';
import type { QualityProfile } from '../game/Quality';
import { rnd, clamp, coneSpread } from '../core/math';
import type { EnvPreset } from '../render/Sky';

const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), _s = new THREE.Vector3(), _c = new THREE.Color();
const Z = new THREE.Vector3(0, 0, 1);

/* ───────────────────────── Decals ───────────────────────── */
class DecalSet {
  readonly mesh: THREE.InstancedMesh;
  private n = 0; private head = 0;
  constructor(tex: THREE.Texture, readonly cap: number, color = 0xffffff, lit = true) {
    const mat = lit
      ? new THREE.MeshLambertMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, color })
      : new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, color });
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, cap);
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.renderOrder = 3;
    this.mesh.receiveShadow = false;
  }
  add(p: THREE.Vector3, n: THREE.Vector3, size: number, rot: number): void {
    _q.setFromUnitVectors(Z, n);
    _v.copy(p).addScaledVector(n, 0.004);
    const rq = new THREE.Quaternion().setFromAxisAngle(Z, rot);
    _q.multiply(rq);
    _m.compose(_v, _q, _s.set(size, size, size));
    this.mesh.setMatrixAt(this.head, _m);
    this.head = (this.head + 1) % this.cap;
    this.n = Math.min(this.cap, this.n + 1);
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  clear(): void { this.n = 0; this.head = 0; this.mesh.count = 0; }
}

/* ───────────────────────── Tracer ───────────────────────── */
const TRACER_VERT = /* glsl */ `
attribute vec3 aTail; attribute vec3 aHead; attribute vec4 aColor; attribute float aWidth;
varying vec2 vUv; varying vec4 vColor;
uniform vec3 uCam;
void main() {
  vec4 a = viewMatrix * vec4( aTail, 1.0 ), b = viewMatrix * vec4( aHead, 1.0 );
  vec3 d = normalize( b.xyz - a.xyz + 1e-5 );
  vec3 mid = ( a.xyz + b.xyz ) * 0.5;
  vec3 side = normalize( cross( d, mid ) );
  float t = position.y + 0.5;
  vec3 p = mix( a.xyz, b.xyz, t ) + side * position.x * aWidth;
  gl_Position = projectionMatrix * vec4( p, 1.0 );
  float camDist = length( mix( aTail, aHead, t ) - uCam );
  vUv = vec2( position.x + 0.5, t );
  vColor = aColor;
  vColor.a *= smoothstep( 1.5, 7.0, camDist );
}`;
const TRACER_FRAG = /* glsl */ `
varying vec2 vUv; varying vec4 vColor;
void main() {
  float across = 1.0 - abs( vUv.x - 0.5 ) * 2.0;
  float along = smoothstep( 0.0, 0.85, vUv.y ) * smoothstep( 1.02, 0.9, vUv.y );
  float a = pow( across, 1.5 ) * along * vColor.a;
  gl_FragColor = vec4( vColor.rgb * a * 4.0, a );
}`;

interface Tracer { alive: boolean; sx: number; sy: number; sz: number; dx: number; dy: number; dz: number; dist: number; head: number; speed: number; len: number; r: number; g: number; b: number; w: number }

class TracerSet {
  readonly mesh: THREE.Mesh;
  private items: Tracer[] = [];
  private geo = new THREE.InstancedBufferGeometry();
  private aTail: THREE.InstancedBufferAttribute; private aHead: THREE.InstancedBufferAttribute; private aCol: THREE.InstancedBufferAttribute; private aW: THREE.InstancedBufferAttribute;
  private uCam = { value: new THREE.Vector3() };
  constructor(readonly max: number) {
    const q = new THREE.PlaneGeometry(1, 1);
    this.geo.index = q.index; this.geo.setAttribute('position', q.attributes.position);
    this.aTail = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aHead = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aCol = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.aW = new THREE.InstancedBufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute('aTail', this.aTail); this.geo.setAttribute('aHead', this.aHead); this.geo.setAttribute('aColor', this.aCol); this.geo.setAttribute('aWidth', this.aW);
    this.geo.instanceCount = 0;
    const mat = new THREE.ShaderMaterial({ vertexShader: TRACER_VERT, fragmentShader: TRACER_FRAG, uniforms: { uCam: this.uCam }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    this.mesh = new THREE.Mesh(this.geo, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 12;
    for (let i = 0; i < max; i++) this.items.push({ alive: false, sx: 0, sy: 0, sz: 0, dx: 0, dy: 0, dz: 0, dist: 0, head: 0, speed: 0, len: 0, r: 1, g: 1, b: 1, w: 0.02 });
  }
  add(a: THREE.Vector3, b: THREE.Vector3, speed: number, len: number, r: number, g: number, bl: number, w: number): void {
    let t = this.items.find((x) => !x.alive);
    if (!t) t = this.items[Math.floor(Math.random() * this.max)];
    const dist = a.distanceTo(b);
    if (dist < 0.5) return;
    t.alive = true; t.sx = a.x; t.sy = a.y; t.sz = a.z;
    t.dx = (b.x - a.x) / dist; t.dy = (b.y - a.y) / dist; t.dz = (b.z - a.z) / dist;
    t.dist = dist; t.head = 0; t.speed = speed; t.len = len; t.r = r; t.g = g; t.b = bl; t.w = w;
  }
  update(dt: number, cam: THREE.Vector3): void {
    this.uCam.value.copy(cam);
    let n = 0;
    const tp = this.aTail.array as Float32Array, hp = this.aHead.array as Float32Array, cp = this.aCol.array as Float32Array, wp = this.aW.array as Float32Array;
    for (const t of this.items) {
      if (!t.alive) continue;
      t.head += t.speed * dt;
      const tail = Math.max(0, t.head - t.len);
      if (tail >= t.dist) { t.alive = false; continue; }
      const h = Math.min(t.head, t.dist);
      tp[n * 3] = t.sx + t.dx * tail; tp[n * 3 + 1] = t.sy + t.dy * tail; tp[n * 3 + 2] = t.sz + t.dz * tail;
      hp[n * 3] = t.sx + t.dx * h; hp[n * 3 + 1] = t.sy + t.dy * h; hp[n * 3 + 2] = t.sz + t.dz * h;
      const fade = t.head > t.dist ? clamp(1 - (t.head - t.dist) / t.len, 0, 1) : 1;
      cp[n * 4] = t.r; cp[n * 4 + 1] = t.g; cp[n * 4 + 2] = t.b; cp[n * 4 + 3] = fade;
      wp[n] = t.w;
      n++;
    }
    this.geo.instanceCount = n;
    this.aTail.needsUpdate = this.aHead.needsUpdate = this.aCol.needsUpdate = this.aW.needsUpdate = n > 0;
    this.mesh.visible = n > 0;
  }
  clear(): void { for (const t of this.items) t.alive = false; this.geo.instanceCount = 0; this.mesh.visible = false; }
}

/* ───────────────────────── Debris / Hülsen ───────────────────────── */
type DebrisKind = 'brass' | 'shell' | 'chunk' | 'shard' | 'sniper';
interface Debris { alive: boolean; kind: DebrisKind; x: number; y: number; z: number; vx: number; vy: number; vz: number; rx: number; ry: number; rz: number; wx: number; wy: number; wz: number; life: number; size: number; rest: boolean; bounces: number; cr: number; cg: number; cb: number }

class DebrisSet {
  readonly meshes: Record<DebrisKind, THREE.InstancedMesh>;
  private items: Debris[] = [];
  private counts: Record<DebrisKind, number> = { brass: 0, shell: 0, chunk: 0, shard: 0, sniper: 0 };
  onBounce: ((kind: DebrisKind, x: number, y: number, z: number, speed: number) => void) | null = null;
  constructor(readonly max: number, private world: World) {
    const mk = (geo: THREE.BufferGeometry, mat: THREE.Material, cap: number): THREE.InstancedMesh => {
      const m = new THREE.InstancedMesh(geo, mat, cap); m.count = 0; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m;
    };
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd0a24a, metalness: 1, roughness: 0.3 });
    const shellMat = new THREE.MeshStandardMaterial({ color: 0xb02a20, metalness: 0, roughness: 0.5 });
    const chunkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 });
    const shardMat = new THREE.MeshStandardMaterial({ color: 0xbfe0e8, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const casing = new THREE.CylinderGeometry(0.0028, 0.0032, 0.019, 8); casing.rotateZ(Math.PI / 2);
    const shell = new THREE.CylinderGeometry(0.0095, 0.0095, 0.05, 8); shell.rotateZ(Math.PI / 2);
    const big = new THREE.CylinderGeometry(0.0045, 0.0055, 0.065, 8); big.rotateZ(Math.PI / 2);
    const chunk = new THREE.DodecahedronGeometry(0.5, 0);
    const shard = new THREE.BufferGeometry();
    shard.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.5, 0, -0.3, -0.4, 0, 0.35, -0.3, 0], 3));
    shard.computeVertexNormals();
    this.meshes = { brass: mk(casing, brassMat, 60), shell: mk(shell, shellMat, 24), sniper: mk(big, brassMat, 12), chunk: mk(chunk, chunkMat, max), shard: mk(shard, shardMat, 80) };
    this.meshes.chunk.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    for (let i = 0; i < max + 180; i++) this.items.push({ alive: false, kind: 'chunk', x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, wx: 0, wy: 0, wz: 0, life: 0, size: 1, rest: false, bounces: 0, cr: 1, cg: 1, cb: 1 });
  }
  get group(): THREE.Object3D[] { return Object.values(this.meshes); }
  spawn(kind: DebrisKind, x: number, y: number, z: number, vx: number, vy: number, vz: number, size = 1, color?: THREE.Color): void {
    const cap = this.meshes[kind].instanceMatrix.count;
    let used = 0; for (const d of this.items) if (d.alive && d.kind === kind) used++;
    let it: Debris | undefined;
    if (used >= cap) { it = this.items.find((d) => d.alive && d.kind === kind && d.rest); if (!it) return; } else it = this.items.find((d) => !d.alive);
    if (!it) return;
    it.alive = true; it.kind = kind; it.x = x; it.y = y; it.z = z; it.vx = vx; it.vy = vy; it.vz = vz;
    it.rx = rnd(0, 6.28); it.ry = rnd(0, 6.28); it.rz = rnd(0, 6.28); it.wx = rnd(-18, 18); it.wy = rnd(-18, 18); it.wz = rnd(-18, 18);
    it.life = kind === 'chunk' ? rnd(4, 7) : kind === 'shard' ? rnd(5, 8) : rnd(8, 14); it.size = size; it.rest = false; it.bounces = 0;
    if (color) { it.cr = color.r; it.cg = color.g; it.cb = color.b; } else { it.cr = it.cg = it.cb = 1; }
  }
  update(dt: number): void {
    const c = this.counts;
    c.brass = c.shell = c.chunk = c.shard = c.sniper = 0;
    for (const d of this.items) {
      if (!d.alive) continue;
      d.life -= dt;
      if (d.life <= 0) { d.alive = false; continue; }
      if (!d.rest) {
        d.vy -= 9.8 * dt;
        d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
        d.rx += d.wx * dt; d.ry += d.wy * dt; d.rz += d.wz * dt;
        const h = d.kind === 'chunk' ? d.size * 0.3 : d.kind === 'shard' ? 0.01 : 0.005;
        const g = d.y < 4.5 ? this.world.groundAt(d.x, d.z, d.y + 0.15, 0.01, 0.4) : -10;
        if (d.y - h <= g && d.vy < 0) {
          d.y = g + h;
          const sp = Math.abs(d.vy);
          if (sp > 0.8 && d.bounces < 3) { d.vy = -d.vy * 0.38; d.vx *= 0.6; d.vz *= 0.6; d.wx *= 0.5; d.wy *= 0.5; d.wz *= 0.5; d.bounces++; this.onBounce?.(d.kind, d.x, d.y, d.z, sp); }
          else { d.rest = true; d.vx = d.vy = d.vz = 0; d.rx = d.kind === 'shard' ? Math.PI / 2 : d.rx; }
        }
      }
      const mesh = this.meshes[d.kind];
      const idx = c[d.kind]++;
      if (idx >= mesh.instanceMatrix.count) { c[d.kind]--; continue; }
      const fade = d.life < 1 ? d.life : 1;
      const sc = d.kind === 'chunk' ? d.size * (0.6 + 0.4 * fade) : d.kind === 'shard' ? d.size * fade : fade;
      _q.setFromEuler(new THREE.Euler(d.rx, d.ry, d.rz));
      _m.compose(_v.set(d.x, d.y, d.z), _q, _s.set(sc * (d.kind === 'chunk' ? 1.2 : 1), sc * (d.kind === 'chunk' ? 0.8 : 1), sc));
      mesh.setMatrixAt(idx, _m);
      if (d.kind === 'chunk' && mesh.instanceColor) mesh.setColorAt(idx, _c.setRGB(d.cr, d.cg, d.cb));
    }
    for (const k of Object.keys(this.meshes) as DebrisKind[]) {
      const m = this.meshes[k]; m.count = c[k];
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
      m.visible = c[k] > 0;
    }
  }
  clear(): void { for (const d of this.items) d.alive = false; for (const m of Object.values(this.meshes)) { m.count = 0; m.visible = false; } }
}

/* ───────────────────────── Effekt-Zentrale ───────────────────────── */
export interface ImpactInfo { x: number; y: number; z: number; nx: number; ny: number; nz: number; surf: SurfId }

const SURF_DUST: Record<number, [number, number, number]> = {
  [Surf.Concrete]: [0.62, 0.6, 0.57], [Surf.Metal]: [0.5, 0.5, 0.52], [Surf.Wood]: [0.55, 0.42, 0.28], [Surf.Glass]: [0.75, 0.85, 0.9],
  [Surf.Dirt]: [0.5, 0.42, 0.32], [Surf.Sand]: [0.7, 0.6, 0.42], [Surf.Flesh]: [0.5, 0.05, 0.05], [Surf.Water]: [0.7, 0.8, 0.9],
};

export class Effects {
  readonly group = new THREE.Group();
  readonly particles: Particles;
  private holes: Record<'concrete' | 'metal' | 'wood', DecalSet>;
  private scorch: DecalSet;
  private bloodDecals: DecalSet;
  private tracers: TracerSet;
  readonly debris: DebrisSet;
  private q: QualityProfile;
  onExplosion: ((x: number, y: number, z: number, radius: number) => void) | null = null;
  private ringMesh: THREE.Mesh[] = [];
  private rings: { mesh: THREE.Mesh; t: number; dur: number; r: number }[] = [];
  private sunDir = new THREE.Vector3(); private sunColor = new THREE.Color(); private ambCol = new THREE.Color();
  private sunStrength = 0.3;
  private tmpHit = new THREE.Vector3(); private tmpN = new THREE.Vector3();
  indoor: (x: number, y: number, z: number) => boolean = () => false;

  constructor(private world: World, private lights: LightPool, q: QualityProfile) {
    this.q = q;
    this.particles = new Particles(q.particles);
    this.holes = {
      concrete: new DecalSet(bulletHoleTex('concrete'), q.decals), metal: new DecalSet(bulletHoleTex('metal'), Math.floor(q.decals * 0.6)), wood: new DecalSet(bulletHoleTex('wood'), Math.floor(q.decals * 0.5)),
    };
    this.scorch = new DecalSet(scorchTex(), 12);
    this.bloodDecals = new DecalSet(bloodTex(), Math.floor(q.decals * 0.5), 0xffffff, true);
    this.tracers = new TracerSet(48);
    this.debris = new DebrisSet(Math.max(30, Math.floor(q.particles * 0.08)), world);
    this.group.add(this.particles.group, this.tracers.mesh, this.scorch.mesh, this.bloodDecals.mesh, ...Object.values(this.holes).map((h) => h.mesh), ...this.debris.group);
    const ringGeo = new THREE.RingGeometry(0.2, 1, 32); ringGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      m.visible = false; m.renderOrder = 13; this.group.add(m); this.ringMesh.push(m);
    }
  }

  setQuality(q: QualityProfile): void { this.q = q; }

  setEnvironment(p: EnvPreset, sunDir: THREE.Vector3): void {
    this.sunDir.copy(sunDir);
    this.sunColor.setRGB(...p.sunColor);
    this.sunStrength = p.sunLight * 0.07;
    this.ambCol.setRGB(p.hemiSky[0] * p.hemiIntensity * 0.9 + 0.05, p.hemiSky[1] * p.hemiIntensity * 0.9 + 0.05, p.hemiSky[2] * p.hemiIntensity * 0.9 + 0.05);
  }

  update(dt: number, camera: THREE.PerspectiveCamera): void {
    camera.updateMatrixWorld();
    this.particles.setLight(camera, this.sunDir, this.sunColor, this.sunStrength, this.ambCol);
    this.particles.update(dt);
    this.tracers.update(dt, camera.position);
    this.debris.update(dt);
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i]; r.t += dt;
      const k = r.t / r.dur;
      if (k >= 1) { r.mesh.visible = false; this.rings.splice(i, 1); continue; }
      const s = r.r * (1 - Math.pow(1 - k, 3)); r.mesh.scale.set(s, 1, s);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.55;
    }
  }

  private lightFactor(x: number, y: number, z: number): number { return this.indoor(x, y, z) ? 0.12 : 1; }

  /** Rauchpuff mit Standardwerten. */
  puff(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number, col: [number, number, number], alpha = 0.5, grow = 2.5, drag = 2.2): void {
    this.particles.smoke.emit({ x, y, z, vx, vy, vz, life, size0: size, size1: size * grow, r: col[0], g: col[1], b: col[2], a: alpha, drag, rotSpeed: rnd(-0.8, 0.8), light: this.lightFactor(x, y, z), fadeIn: 0.15, fadePow: 1.3 });
  }

  /** Einschlag je nach Oberfläche. */
  impact(i: ImpactInfo, dirX: number, dirY: number, dirZ: number, scale = 1): void {
    const P = this.particles;
    const n = this.tmpN.set(i.nx, i.ny, i.nz);
    const col = SURF_DUST[i.surf] ?? SURF_DUST[0];
    const lf = this.lightFactor(i.x, i.y, i.z);
    // Decal
    if (i.surf !== Surf.Flesh && i.surf !== Surf.Glass) {
      const set = i.surf === Surf.Metal ? this.holes.metal : i.surf === Surf.Wood ? this.holes.wood : this.holes.concrete;
      set.add(this.tmpHit.set(i.x, i.y, i.z), n, rnd(0.07, 0.11) * scale, rnd(0, 6.28));
    }
    const nPuff = this.q.particles > 1000 ? 4 : 3;
    // Staub
    for (let k = 0; k < nPuff; k++) {
      this.puff(i.x + i.nx * 0.03, i.y + i.ny * 0.03, i.z + i.nz * 0.03, (i.nx + rnd(-0.6, 0.6)) * 0.9, (i.ny + rnd(-0.3, 0.8)) * 0.9, (i.nz + rnd(-0.6, 0.6)) * 0.9,
        rnd(0.07, 0.12) * scale, rnd(0.45, 0.9), col, 0.42 * Math.max(lf, 0.5), 3.2, 3);
    }
    const sparks = i.surf === Surf.Metal ? 10 : i.surf === Surf.Concrete ? 4 : i.surf === Surf.Wood ? 0 : 0;
    for (let k = 0; k < sparks; k++) {
      const sp = rnd(2.5, 7);
      P.spark.emit({ x: i.x, y: i.y, z: i.z, vx: (i.nx + rnd(-0.8, 0.8)) * sp, vy: (i.ny + rnd(-0.5, 0.9)) * sp, vz: (i.nz + rnd(-0.8, 0.8)) * sp, life: rnd(0.18, 0.45), size0: 0.012, size1: 0.006, r: 1.0, g: 0.62, b: 0.25, a: 1, gravity: 9, drag: 0.8, stretch: 0.022, bounce: 0.35, fadeIn: 0 });
    }
    // Funke kurzer Blitz
    if (i.surf === Surf.Metal) P.glow.emit({ x: i.x + i.nx * 0.02, y: i.y + i.ny * 0.02, z: i.z + i.nz * 0.02, life: 0.07, size0: 0.14 * scale, size1: 0.04, r: 2.4, g: 1.5, b: 0.7, a: 1, fadeIn: 0 });
    // Splitter / Brocken
    const chunks = i.surf === Surf.Concrete ? 3 : i.surf === Surf.Wood ? 3 : i.surf === Surf.Dirt ? 2 : 0;
    if (chunks && this.q.particles > 400) {
      const cc = _c.setRGB(col[0] * 0.8, col[1] * 0.8, col[2] * 0.8);
      for (let k = 0; k < chunks; k++) {
        this.debris.spawn('chunk', i.x + i.nx * 0.04, i.y + i.ny * 0.04, i.z + i.nz * 0.04, (i.nx + rnd(-0.7, 0.7)) * rnd(1.5, 4), (i.ny + rnd(0.1, 1.0)) * rnd(1.5, 4), (i.nz + rnd(-0.7, 0.7)) * rnd(1.5, 4), rnd(0.012, 0.03) * scale, cc);
      }
    }
    void dirX; void dirY; void dirZ;
  }

  /** Blut am Treffer (Partikel) + Spritzer auf dahinterliegender Fläche. */
  blood(x: number, y: number, z: number, dx: number, dy: number, dz: number, amount = 1, headshot = false): void {
    const P = this.particles;
    const n = Math.ceil((headshot ? 7 : 4) * amount);
    for (let k = 0; k < n; k++) {
      P.smoke.emit({ x, y, z, vx: dx * rnd(0.5, 2.5) + rnd(-0.8, 0.8), vy: dy * 1.5 + rnd(-0.3, 1), vz: dz * rnd(0.5, 2.5) + rnd(-0.8, 0.8), life: rnd(0.35, 0.7), size0: rnd(0.05, 0.09), size1: rnd(0.11, 0.2), r: 0.32, g: 0.02, b: 0.03, a: 0.75, drag: 3, gravity: 3.5, light: this.lightFactor(x, y, z) * 0.6 + 0.2, fadeIn: 0.05, fadePow: 1.6 });
    }
    for (let k = 0; k < 3 * amount; k++) {
      P.spark.emit({ x, y, z, vx: dx * rnd(1, 5) + rnd(-1.5, 1.5), vy: rnd(0, 3), vz: dz * rnd(1, 5) + rnd(-1.5, 1.5), life: rnd(0.25, 0.5), size0: 0.014, r: 0.5, g: 0.02, b: 0.03, a: 0.9, gravity: 10, drag: 0.5, stretch: 0.03, fadeIn: 0 });
    }
    // Spritzer auf Fläche hinter dem Opfer
    const hit = this.world.raycast(x, y, z, dx, dy, dz, 3.2, F.BULLET);
    if (hit && this.q.decals > 20) {
      this.bloodDecals.add(this.tmpHit.set(hit.x, hit.y, hit.z), this.tmpN.set(hit.nx, hit.ny, hit.nz), rnd(0.25, 0.6) * (headshot ? 1.4 : 1), rnd(0, 6.28));
    }
  }

  /** Mündungsrauch (Feuer-Licht ist Aufgabe des Waffensystems). */
  muzzleSmoke(p: THREE.Vector3, dir: THREE.Vector3, size = 1, strong = false): void {
    const lf = this.lightFactor(p.x, p.y, p.z);
    const n = strong ? 3 : 1;
    for (let k = 0; k < n; k++) {
      this.puff(p.x + dir.x * 0.1 * k, p.y + dir.y * 0.1 * k, p.z + dir.z * 0.1 * k, dir.x * rnd(1.5, 3.5) + rnd(-0.3, 0.3), dir.y * 1.2 + rnd(0.2, 0.7), dir.z * rnd(1.5, 3.5) + rnd(-0.3, 0.3), 0.06 * size, rnd(0.5, 0.9), [0.78, 0.76, 0.72], 0.22 * Math.max(lf, 0.5), 5, 2.6);
    }
    if (this.q.particles > 600) {
      for (let k = 0; k < 2; k++) this.particles.spark.emit({ x: p.x, y: p.y, z: p.z, vx: dir.x * rnd(5, 12) + rnd(-1.2, 1.2), vy: dir.y * rnd(5, 12) + rnd(-1, 1.5), vz: dir.z * rnd(5, 12) + rnd(-1.2, 1.2), life: rnd(0.08, 0.2), size0: 0.01, r: 1, g: 0.7, b: 0.35, a: 1, gravity: 4, drag: 1.8, stretch: 0.02, fadeIn: 0 });
    }
  }

  tracer(from: THREE.Vector3, to: THREE.Vector3, enemy = false): void {
    if (enemy) this.tracers.add(from, to, 260, 5.5, 1.0, 0.25, 0.12, 0.05);
    else this.tracers.add(from, to, 420, 9, 1.0, 0.82, 0.45, 0.035);
  }

  casing(kind: 'rifle' | 'shell' | 'sniper', p: THREE.Vector3, right: THREE.Vector3, up: THREE.Vector3): void {
    if (this.q.casings <= 0) return;
    const k = kind === 'rifle' ? 'brass' : kind === 'shell' ? 'shell' : 'sniper';
    const s = rnd(2.2, 3.6);
    this.debris.spawn(k, p.x, p.y, p.z, right.x * s + up.x * rnd(0.8, 1.8) + rnd(-0.3, 0.3), right.y * s + up.y * rnd(1.5, 2.6), right.z * s + up.z * rnd(0.8, 1.8) + rnd(-0.3, 0.3));
  }

  glassBreak(cx: number, cy: number, cz: number, nx: number, nz: number, w: number, h: number): void {
    const n = this.q.particles > 800 ? 26 : 14;
    for (let k = 0; k < n; k++) {
      this.debris.spawn('shard', cx + rnd(-w / 2, w / 2), cy + rnd(-h / 2, h / 2), cz + rnd(-w / 2, w / 2) * Math.abs(nx), nx * rnd(0.5, 2.5) + rnd(-0.5, 0.5), rnd(0, 1.5), nz * rnd(0.5, 2.5) + rnd(-0.5, 0.5), rnd(0.05, 0.14));
    }
    for (let k = 0; k < 6; k++) this.particles.glow.emit({ x: cx + rnd(-w / 2, w / 2), y: cy + rnd(-h / 2, h / 2), z: cz, life: rnd(0.1, 0.25), size0: 0.1, size1: 0.2, r: 1.2, g: 1.4, b: 1.5, a: 0.7, fadeIn: 0 });
    this.puff(cx, cy, cz, 0, 0.3, 0, 0.3, 0.9, [0.8, 0.85, 0.88], 0.25, 3);
  }

  /** Große Explosion: Feuerball, Rauch, Funken, Trümmer, Schockwelle, Licht. */
  explosion(x: number, y: number, z: number, radius = 5): void {
    const P = this.particles;
    const lf = this.lightFactor(x, y, z);
    const big = this.q.particles > 1000 ? 1 : 0.7;
    for (let k = 0; k < 14 * big; k++) {
      const a = rnd(0, 6.28), up = rnd(-0.1, 1.0), sp = rnd(1.5, 6);
      P.fire.emit({ x: x + rnd(-0.3, 0.3), y: y + rnd(0, 0.4), z: z + rnd(-0.3, 0.3), vx: Math.cos(a) * sp * 0.6, vy: up * sp + 0.8, vz: Math.sin(a) * sp * 0.6, life: rnd(0.5, 1.1), size0: rnd(0.9, 1.5), size1: rnd(2.2, 3.6), a: 1.15, drag: 2.0, rotSpeed: rnd(-1.5, 1.5), fadeIn: 0.02 });
    }
    for (let k = 0; k < 16 * big; k++) {
      const a = rnd(0, 6.28), sp = rnd(1, 4.5);
      this.puff(x + rnd(-0.5, 0.5), y + rnd(0.2, 1), z + rnd(-0.5, 0.5), Math.cos(a) * sp, rnd(1.5, 4.5), Math.sin(a) * sp, rnd(1.1, 1.9), rnd(2.2, 4.2), [0.18, 0.17, 0.16], 0.6 * Math.max(lf, 0.6), 2.2, 1.4);
    }
    for (let k = 0; k < 34 * big; k++) {
      const a = rnd(0, 6.28), e = rnd(0.1, 1.2), sp = rnd(4, 15);
      P.spark.emit({ x, y: y + 0.3, z, vx: Math.cos(a) * Math.cos(e) * sp, vy: Math.sin(e) * sp, vz: Math.sin(a) * Math.cos(e) * sp, life: rnd(0.6, 1.5), size0: 0.03, size1: 0.01, r: 1.3, g: 0.62, b: 0.2, a: 1, gravity: 10, drag: 0.5, stretch: 0.03, bounce: 0.4, fadeIn: 0 });
    }
    for (let k = 0; k < 10; k++) P.glow.emit({ x, y: y + 0.5, z, vx: rnd(-1, 1), vy: rnd(0, 2), vz: rnd(-1, 1), life: rnd(0.15, 0.4), size0: rnd(3, 5), size1: rnd(5, 8), r: 3, g: 1.6, b: 0.6, a: 0.6, fadeIn: 0 });
    if (this.q.particles > 500) {
      const cc = _c.setRGB(0.3, 0.3, 0.3);
      for (let k = 0; k < 14; k++) { const a = rnd(0, 6.28), sp = rnd(3, 9); this.debris.spawn('chunk', x, y + 0.3, z, Math.cos(a) * sp, rnd(4, 9), Math.sin(a) * sp, rnd(0.04, 0.12), cc); }
    }
    // Schockwelle (Ring am Boden)
    const ring = this.ringMesh.find((m) => !m.visible);
    if (ring) {
      ring.visible = true; ring.position.set(x, Math.max(0.05, y - 0.2), z); ring.scale.set(0.1, 1, 0.1);
      this.rings.push({ mesh: ring, t: 0, dur: 0.55, r: radius * 0.9 });
    }
    // Brandfleck am Boden
    const g = this.world.raycast(x, y + 0.5, z, 0, -1, 0, 3, F.BULLET);
    if (g) this.scorch.add(this.tmpHit.set(g.x, g.y, g.z), this.tmpN.set(g.nx, g.ny, g.nz), radius * rnd(0.9, 1.3), rnd(0, 6.28));
    // Licht
    this.lights.flash(this.tmpHit.set(x, y + 1, z), 0xffa050, 900, 0.7, radius * 3.5);
    this.onExplosion?.(x, y, z, radius);
  }

  /** Fußschritt-Staub (leicht). */
  footDust(x: number, y: number, z: number, sprint: boolean): void {
    if (this.q.particles < 600) return;
    this.puff(x, y + 0.03, z, rnd(-0.2, 0.2), 0.25, rnd(-0.2, 0.2), 0.08, 0.5, [0.55, 0.52, 0.48], sprint ? 0.16 : 0.09, 3, 3);
  }

  /** Funkenregen (z. B. getroffene Stromleitung). */
  sparkShower(x: number, y: number, z: number, n = 12): void {
    for (let k = 0; k < n; k++) this.particles.spark.emit({ x, y, z, vx: rnd(-2, 2), vy: rnd(0, 3), vz: rnd(-2, 2), life: rnd(0.3, 0.8), size0: 0.012, r: 1.2, g: 0.7, b: 0.3, a: 1, gravity: 9, drag: 0.4, stretch: 0.02, bounce: 0.4, fadeIn: 0 });
  }

  clear(): void {
    this.particles.clear(); this.tracers.clear(); this.debris.clear();
    for (const h of Object.values(this.holes)) h.clear();
    this.scorch.clear(); this.bloodDecals.clear();
    for (const r of this.rings) r.mesh.visible = false; this.rings.length = 0;
  }
}
export { coneSpread };

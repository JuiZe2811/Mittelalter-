import * as THREE from 'three';
import type { LightPool, Lamp } from '../render/Lighting';
import { lightPoolTex } from '../render/Sprites';

export type EmitterKind = 'smoke' | 'sparks' | 'steam' | 'fire' | 'embers';

export interface EmitterDef {
  kind: EmitterKind;
  pos: THREE.Vector3;
  dir: THREE.Vector3;
  /** Partikel pro Sekunde */
  rate: number;
  size: number;
  acc: number;
  /** Zufälliger Burst-Modus (Funken): mittlere Pause in Sekunden */
  interval?: number;
  next?: number;
  active: boolean;
}

export interface ShaftDef { a: THREE.Vector3; dir: THREE.Vector3; len: number; radius: number; color: THREE.Color }

const SHAFT_VERT = /* glsl */`
attribute vec4 aColor;
varying vec2 vUv; varying vec4 vCol; varying vec3 vN; varying vec3 vVd; varying float vDist;
void main(){
  vUv = uv; vCol = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vVd = normalize(-mv.xyz);
  vDist = length(mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const SHAFT_FRAG = /* glsl */`
varying vec2 vUv; varying vec4 vCol; varying vec3 vN; varying vec3 vVd; varying float vDist;
uniform float uTime, uIntensity;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){
  float f = abs(dot(normalize(vN), normalize(vVd)));
  float edge = pow(f, 1.3);
  float g = pow(clamp(vUv.y, 0.0, 1.0), 1.15);
  float nn = n(vec2(vUv.x * 7.0 + uTime * 0.03, vUv.y * 3.5 - uTime * 0.06)) * 0.5 + 0.5;
  float near = smoothstep(0.4, 4.0, vDist);
  float a = vCol.a * edge * g * nn * near * uIntensity;
  gl_FragColor = vec4(vCol.rgb, a);
}`;

/**
 * Umgebungs-Zustand der Arena: Lichtkegel/Lichtstrahlen (volumetrisch angedeutet), Boden-Lichtpfützen,
 * Partikel-Emitter (Rauch/Funken/Dampf/Feuer) und kleine Animationen.
 */
export class Environment {
  readonly emitters: EmitterDef[] = [];
  readonly shafts: ShaftDef[] = [];
  readonly animators: ((t: number, dt: number) => void)[] = [];
  readonly lamps: Lamp[] = [];
  readonly blink: THREE.MeshStandardMaterial[] = [];
  private shaftGeos: Record<string, THREE.BufferGeometry[]> = {};
  private poolGeos: Record<string, THREE.BufferGeometry[]> = {};
  readonly shaftMeshes: Record<string, THREE.Mesh> = {};
  readonly poolMeshes: Record<string, THREE.Mesh> = {};
  /** Aktuelle Gruppe für neue Strahlen/Pfützen: main | sun | flood */
  curGroup = 'main';
  private shaftMat: THREE.ShaderMaterial;
  shaftIntensity = 1;

  constructor(readonly lights: LightPool) {
    this.shaftMat = new THREE.ShaderMaterial({
      vertexShader: SHAFT_VERT, fragmentShader: SHAFT_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 }, uIntensity: { value: 1 } }, fog: false,
    });
  }

  addLamp(pos: THREE.Vector3, color: number, intensity: number, range: number, flicker = 0, tag?: string): Lamp {
    const l = this.lights.addLamp(pos, color, intensity, range, flicker, tag);
    this.lamps.push(l);
    return l;
  }

  /** Lichtkegel (Spitze oben bei a, nach unten entlang dir), z. B. Pendelleuchte. */
  addCone(a: THREE.Vector3, dir: THREE.Vector3, len: number, rTop: number, rBot: number, color: number, alpha: number, seg = 14, motes = true): void {
    const g = new THREE.CylinderGeometry(rTop, rBot, len, seg, 1, true);
    // CylinderGeometry: uv.y = 1 oben, 0 unten ✓
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.clone().normalize());
    const mid = a.clone().addScaledVector(dir.clone().normalize(), len / 2);
    g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
    this.pushColor(g, color, alpha);
    (this.shaftGeos[this.curGroup] ??= []).push(g);
    if (motes && this.curGroup === 'main') this.shafts.push({ a: a.clone(), dir: dir.clone().normalize(), len, radius: (rTop + rBot) / 2, color: new THREE.Color(color) });
  }

  /** Sonnenstrahl durch ein Fenster: Rechteck (4 Ecken) wird entlang offset extrudiert. */
  addBeam(corners: THREE.Vector3[], offset: THREE.Vector3, color: number, alpha: number, motes = true): void {
    const pos: number[] = [], uv: number[] = [], nor: number[] = [], idx: number[] = [];
    const far = corners.map((c) => c.clone().add(offset));
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const a = corners[i], b = corners[j], c = far[j], d = far[i];
      const base = pos.length / 3;
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
      uv.push(0, 1, 1, 1, 1, 0, 0, 0);
      const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(d, a)).normalize();
      for (let k = 0; k < 4; k++) nor.push(n.x, n.y, n.z);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    this.pushColor(g, color, alpha);
    (this.shaftGeos[this.curGroup] ??= []).push(g);
    if (motes) {
      const centre = corners.reduce((s, c) => s.add(c), new THREE.Vector3()).multiplyScalar(0.25);
      const w = corners[0].distanceTo(corners[1]), h = corners[1].distanceTo(corners[2]);
      this.shafts.push({ a: centre, dir: offset.clone().normalize(), len: offset.length(), radius: Math.max(w, h) * 0.4, color: new THREE.Color(color) });
    }
  }

  private pushColor(g: THREE.BufferGeometry, color: number, alpha: number): void {
    const c = new THREE.Color(color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { arr[i * 4] = c.r; arr[i * 4 + 1] = c.g; arr[i * 4 + 2] = c.b; arr[i * 4 + 3] = alpha; }
    g.setAttribute('aColor', new THREE.BufferAttribute(arr, 4));
    if (g.index) { /* indiziert OK */ }
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'aColor'].includes(name)) g.deleteAttribute(name);
  }

  /** Lichtpfütze am Boden (additives Quad). */
  addPool(x: number, y: number, z: number, radius: number, color: number, alpha: number, sx = 1, sz = 1, rot = 0): void {
    const g = new THREE.PlaneGeometry(radius * 2 * sx, radius * 2 * sz);
    g.rotateX(-Math.PI / 2);
    if (rot) g.rotateY(rot);
    g.translate(x, y + 0.02, z);
    const c = new THREE.Color(color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = c.r * alpha; arr[i * 3 + 1] = c.g * alpha; arr[i * 3 + 2] = c.b * alpha; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    (this.poolGeos[this.curGroup] ??= []).push(g);
  }

  emitter(kind: EmitterKind, pos: THREE.Vector3, rate: number, size = 1, dir?: THREE.Vector3, interval?: number): EmitterDef {
    const e: EmitterDef = { kind, pos: pos.clone(), dir: dir ? dir.clone().normalize() : new THREE.Vector3(0, 1, 0), rate, size, acc: 0, interval, next: Math.random() * (interval ?? 0), active: true };
    this.emitters.push(e);
    return e;
  }

  /** Erzeugt die gebündelten Meshes für Strahlen und Lichtpfützen (je Gruppe). */
  build(group: THREE.Group, mergeFn: (g: THREE.BufferGeometry[]) => THREE.BufferGeometry | null): void {
    for (const [name, list] of Object.entries(this.shaftGeos)) {
      if (!list.length) continue;
      const m = mergeFn(list.map((g) => (g.index ? g.toNonIndexed() : g)));
      if (!m) continue;
      const mesh = new THREE.Mesh(m, this.shaftMat);
      mesh.frustumCulled = false; mesh.renderOrder = 3; mesh.name = 'shaft_' + name;
      group.add(mesh);
      this.shaftMeshes[name] = mesh;
    }
    const poolMat = new THREE.MeshBasicMaterial({ map: lightPoolTex(), vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, toneMapped: false });
    for (const [name, list] of Object.entries(this.poolGeos)) {
      if (!list.length) continue;
      const m = mergeFn(list);
      if (!m) continue;
      const mesh = new THREE.Mesh(m, poolMat);
      mesh.renderOrder = 1; mesh.frustumCulled = false; mesh.name = 'pool_' + name;
      group.add(mesh);
      this.poolMeshes[name] = mesh;
    }
  }

  /** Sichtbarkeit der Gruppen je nach Tageszeit/Qualität. */
  setVariant(id: 'dusk' | 'night' | 'fog', shafts: boolean): void {
    const vis = (name: string): boolean => shafts && (name === 'main' || (name === 'sun' && id === 'dusk') || (name === 'flood' && id !== 'dusk'));
    for (const [n, m] of Object.entries(this.shaftMeshes)) m.visible = vis(n);
    for (const [n, m] of Object.entries(this.poolMeshes)) m.visible = n === 'main' || (n === 'flood' && id !== 'dusk') || n === 'sun';
    for (const l of this.lamps) {
      if (l.tag === 'flood') l.enabled = id !== 'dusk';
    }
  }

  update(dt: number, t: number): void {
    this.shaftMat.uniforms.uTime.value = t;
    this.shaftMat.uniforms.uIntensity.value = this.shaftIntensity;
    for (const a of this.animators) a(t, dt);
    // blinkende LEDs
    for (let i = 0; i < this.blink.length; i++) {
      const m = this.blink[i];
      const f = 0.6 + i * 0.37;
      m.emissiveIntensity = Math.sin(t * f * 3 + i) > (i % 2 ? 0.2 : -0.3) ? 3.4 : 0.15;
    }
  }
}

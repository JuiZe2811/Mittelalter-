import * as THREE from 'three';
import { fireTex, puffNormal, softDot, sparkTex } from '../render/Sprites';
import { clamp, rnd } from '../core/math';

export type BatchKind = 'lit' | 'fire' | 'spark' | 'soft';

export interface EmitOpts {
  x: number; y: number; z: number;
  vx?: number; vy?: number; vz?: number;
  life: number;
  size0: number; size1?: number;
  r?: number; g?: number; b?: number; a?: number;
  rot?: number; rotSpeed?: number;
  drag?: number; gravity?: number;
  fadeIn?: number;
  /** Streifenlänge pro m/s (nur Funken) */
  stretch?: number;
  /** Lichtfaktor 0..1 (nur beleuchteter Rauch) */
  light?: number;
  bounce?: number;
  variant?: number;
  /** Alpha-Verlauf-Exponent */
  fadePow?: number;
}

const VERT = /* glsl */ `
attribute vec3 aPos; attribute vec3 aVel; attribute vec4 aData; attribute vec4 aColor; attribute vec2 aMisc;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  vec4 mv = viewMatrix * vec4( aPos, 1.0 );
  vec2 q = position.xy;
  float size = aData.x; float rot = aData.y;
  vec2 off;
  #ifdef SPARK
    vec3 vv = ( viewMatrix * vec4( aVel, 0.0 ) ).xyz;
    vec2 dir = vv.xy; float dl = length( dir ); dir = dl > 1e-4 ? dir / dl : vec2( 0.0, 1.0 );
    float len = length( aVel ) * aMisc.y;
    vec2 perp = vec2( -dir.y, dir.x );
    off = dir * q.y * ( size + len ) + perp * q.x * size;
  #else
    float c = cos( rot ), s = sin( rot );
    off = vec2( c * q.x - s * q.y, s * q.x + c * q.y ) * size;
    vRot = vec2( c, s );
  #endif
  mv.xy += off;
  gl_Position = projectionMatrix * mv;
  vUv = q + 0.5; vColor = aColor; vAge = aData.z; vLight = aMisc.x;
}`;

const FRAG_LIT = /* glsl */ `
uniform sampler2D uTex; uniform vec3 uLightView; uniform vec3 uSun; uniform vec3 uAmb;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  // Textur dreht mit dem Sprite
  vec2 p = vUv - 0.5;
  vec2 uv = vec2( vRot.x * p.x + vRot.y * p.y, -vRot.y * p.x + vRot.x * p.y ) + 0.5;
  vec4 t = texture2D( uTex, uv );
  vec3 n = t.xyz * 2.0 - 1.0;
  n.xy = vec2( vRot.x * n.x - vRot.y * n.y, vRot.y * n.x + vRot.x * n.y );
  float ndl = dot( normalize( n ), uLightView ) * 0.5 + 0.5;
  vec3 col = vColor.rgb * ( uAmb + uSun * ndl * ndl * vLight );
  float a = t.a * vColor.a;
  if ( a < 0.003 ) discard;
  gl_FragColor = vec4( col, a );
}`;

const FRAG_FIRE = /* glsl */ `
uniform sampler2D uTex;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  vec2 p = vUv - 0.5;
  vec2 uv = vec2( vRot.x * p.x + vRot.y * p.y, -vRot.y * p.x + vRot.x * p.y ) + 0.5;
  float t = texture2D( uTex, uv ).a;
  // Farbverlauf nach Alter: weiß-gelb → orange → dunkelrot
  vec3 hot = vec3( 1.0, 0.86, 0.5 ), mid = vec3( 1.0, 0.42, 0.1 ), cool = vec3( 0.5, 0.08, 0.02 );
  vec3 c = mix( mix( hot, mid, smoothstep( 0.0, 0.35, vAge ) ), cool, smoothstep( 0.3, 1.0, vAge ) );
  gl_FragColor = vec4( c * vColor.rgb * t * vColor.a, t * vColor.a );
}`;

const FRAG_SIMPLE = /* glsl */ `
uniform sampler2D uTex;
varying vec2 vUv; varying vec4 vColor; varying vec2 vRot; varying float vAge; varying float vLight;
void main() {
  vec4 t = texture2D( uTex, vUv );
  gl_FragColor = vec4( vColor.rgb * t.a * vColor.a, t.a * vColor.a );
}`;

/** Eine Stapel-Zeichnung: viele Partikel gleicher Art in einem Draw-Call. */
class ParticleBatch {
  readonly mesh: THREE.Mesh;
  private geo = new THREE.InstancedBufferGeometry();
  n = 0;
  private pos: Float32Array; private vel: Float32Array; private data: Float32Array; private col: Float32Array; private misc: Float32Array;
  private life: Float32Array; private age: Float32Array; private s0: Float32Array; private s1: Float32Array; private rs: Float32Array;
  private drag: Float32Array; private grav: Float32Array; private a0: Float32Array; private fin: Float32Array; private bnc: Float32Array; private fpow: Float32Array;
  private aPos: THREE.InstancedBufferAttribute; private aVel: THREE.InstancedBufferAttribute; private aData: THREE.InstancedBufferAttribute;
  private aCol: THREE.InstancedBufferAttribute; private aMisc: THREE.InstancedBufferAttribute;
  readonly material: THREE.ShaderMaterial;

  constructor(readonly kind: BatchKind, readonly max: number, tex: THREE.Texture, additive: boolean, shared: { uLightView: THREE.IUniform; uSun: THREE.IUniform; uAmb: THREE.IUniform }) {
    const q = new THREE.PlaneGeometry(1, 1);
    this.geo.index = q.index;
    this.geo.setAttribute('position', q.attributes.position);
    this.geo.setAttribute('uv', q.attributes.uv);
    const mk = (n: number): [Float32Array, THREE.InstancedBufferAttribute] => {
      const a = new Float32Array(max * n); const at = new THREE.InstancedBufferAttribute(a, n); at.setUsage(THREE.DynamicDrawUsage); return [a, at];
    };
    [this.pos, this.aPos] = mk(3); [this.vel, this.aVel] = mk(3); [this.data, this.aData] = mk(4); [this.col, this.aCol] = mk(4); [this.misc, this.aMisc] = mk(2);
    this.geo.setAttribute('aPos', this.aPos); this.geo.setAttribute('aVel', this.aVel); this.geo.setAttribute('aData', this.aData);
    this.geo.setAttribute('aColor', this.aCol); this.geo.setAttribute('aMisc', this.aMisc);
    this.life = new Float32Array(max); this.age = new Float32Array(max); this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.rs = new Float32Array(max);
    this.drag = new Float32Array(max); this.grav = new Float32Array(max); this.a0 = new Float32Array(max); this.fin = new Float32Array(max); this.bnc = new Float32Array(max); this.fpow = new Float32Array(max);
    this.geo.instanceCount = 0;
    const defines: Record<string, string> = kind === 'spark' ? { SPARK: '' } : {};
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: kind === 'lit' ? FRAG_LIT : kind === 'fire' ? FRAG_FIRE : FRAG_SIMPLE,
      uniforms: { uTex: { value: tex }, uLightView: shared.uLightView, uSun: shared.uSun, uAmb: shared.uAmb },
      transparent: true, depthWrite: false, depthTest: true,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      defines, fog: false,
    });
    this.mesh = new THREE.Mesh(this.geo, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = additive ? 11 : 10;
  }

  emit(o: EmitOpts): void {
    let i: number;
    if (this.n >= this.max) { i = Math.floor(Math.random() * this.max); } // überschreibt zufällig → kein hartes Abschneiden
    else i = this.n++;
    const p3 = i * 3, c4 = i * 4;
    this.pos[p3] = o.x; this.pos[p3 + 1] = o.y; this.pos[p3 + 2] = o.z;
    this.vel[p3] = o.vx ?? 0; this.vel[p3 + 1] = o.vy ?? 0; this.vel[p3 + 2] = o.vz ?? 0;
    this.life[i] = o.life; this.age[i] = 0;
    this.s0[i] = o.size0; this.s1[i] = o.size1 ?? o.size0;
    this.rs[i] = o.rotSpeed ?? 0;
    this.data[c4] = o.size0; this.data[c4 + 1] = o.rot ?? rnd(0, 6.283); this.data[c4 + 2] = 0; this.data[c4 + 3] = o.a ?? 1;
    this.col[c4] = o.r ?? 1; this.col[c4 + 1] = o.g ?? 1; this.col[c4 + 2] = o.b ?? 1; this.col[c4 + 3] = o.a ?? 1;
    this.misc[i * 2] = o.light ?? 1; this.misc[i * 2 + 1] = o.stretch ?? 0.03;
    this.drag[i] = o.drag ?? 0; this.grav[i] = o.gravity ?? 0; this.a0[i] = o.a ?? 1; this.fin[i] = o.fadeIn ?? 0.08; this.bnc[i] = o.bounce ?? 0; this.fpow[i] = o.fadePow ?? 1;
  }

  private kill(i: number): void {
    const l = --this.n;
    if (i === l) return;
    const cp = (a: Float32Array, k: number): void => { for (let j = 0; j < k; j++) a[i * k + j] = a[l * k + j]; };
    cp(this.pos, 3); cp(this.vel, 3); cp(this.data, 4); cp(this.col, 4); cp(this.misc, 2);
    this.life[i] = this.life[l]; this.age[i] = this.age[l]; this.s0[i] = this.s0[l]; this.s1[i] = this.s1[l]; this.rs[i] = this.rs[l];
    this.drag[i] = this.drag[l]; this.grav[i] = this.grav[l]; this.a0[i] = this.a0[l]; this.fin[i] = this.fin[l]; this.bnc[i] = this.bnc[l]; this.fpow[i] = this.fpow[l];
  }

  update(dt: number): void {
    for (let i = this.n - 1; i >= 0; i--) {
      const a = (this.age[i] += dt);
      const life = this.life[i];
      if (a >= life) { this.kill(i); continue; }
      const t = a / life;
      const p3 = i * 3, c4 = i * 4;
      const vel = this.vel;
      vel[p3 + 1] -= this.grav[i] * dt;
      const dk = 1 / (1 + this.drag[i] * dt);
      vel[p3] *= dk; vel[p3 + 1] *= dk; vel[p3 + 2] *= dk;
      this.pos[p3] += vel[p3] * dt; this.pos[p3 + 1] += vel[p3 + 1] * dt; this.pos[p3 + 2] += vel[p3 + 2] * dt;
      if (this.bnc[i] > 0 && this.pos[p3 + 1] < 0.03 && vel[p3 + 1] < 0) { this.pos[p3 + 1] = 0.03; vel[p3 + 1] *= -this.bnc[i]; vel[p3] *= 0.7; vel[p3 + 2] *= 0.7; }
      const d = this.data;
      const e = 1 - (1 - t) * (1 - t);
      d[c4] = this.s0[i] + (this.s1[i] - this.s0[i]) * e;
      d[c4 + 1] += this.rs[i] * dt;
      d[c4 + 2] = t;
      const fi = this.fin[i];
      const fadeIn = fi > 0 ? clamp(t / fi, 0, 1) : 1;
      this.col[c4 + 3] = this.a0[i] * fadeIn * Math.pow(1 - t, this.fpow[i]);
    }
    this.geo.instanceCount = this.n;
    if (this.n > 0) {
      this.aPos.needsUpdate = true; this.aVel.needsUpdate = true; this.aData.needsUpdate = true; this.aCol.needsUpdate = true; this.aMisc.needsUpdate = true;
      // Nur den belegten Bereich hochladen
      for (const at of [this.aPos, this.aVel, this.aData, this.aCol, this.aMisc]) at.clearUpdateRanges(), at.addUpdateRange(0, this.n * at.itemSize);
    }
    this.mesh.visible = this.n > 0;
  }

  clear(): void { this.n = 0; this.geo.instanceCount = 0; this.mesh.visible = false; }
  dispose(): void { this.geo.dispose(); this.material.dispose(); }
}

/** Alle Partikelstapel (Rauch, Feuer, Funken, Glühen). */
export class Particles {
  readonly group = new THREE.Group();
  readonly smoke: ParticleBatch;
  readonly fire: ParticleBatch;
  readonly spark: ParticleBatch;
  readonly glow: ParticleBatch;
  private uni = {
    uLightView: { value: new THREE.Vector3(0.3, 0.8, 0.5) },
    uSun: { value: new THREE.Vector3(1, 0.8, 0.6) },
    uAmb: { value: new THREE.Vector3(0.3, 0.32, 0.38) },
  };
  scale = 1;

  constructor(maxParticles: number) {
    const m = Math.max(200, maxParticles);
    this.smoke = new ParticleBatch('lit', m, puffNormal(0), false, this.uni);
    this.fire = new ParticleBatch('fire', Math.floor(m * 0.4), fireTex(), true, this.uni);
    this.spark = new ParticleBatch('spark', Math.floor(m * 0.6), sparkTex(), true, this.uni);
    this.glow = new ParticleBatch('soft', Math.floor(m * 0.3), softDot(), true, this.uni);
    this.group.add(this.smoke.mesh, this.fire.mesh, this.spark.mesh, this.glow.mesh);
  }

  /** Beleuchtung aktualisieren (Sonnenrichtung im Blickraum, Farben). */
  setLight(camera: THREE.Camera, sunDir: THREE.Vector3, sunColor: THREE.Color, sunStrength: number, ambient: THREE.Color): void {
    this.uni.uLightView.value.copy(sunDir).transformDirection(camera.matrixWorldInverse).normalize();
    this.uni.uSun.value.set(sunColor.r * sunStrength, sunColor.g * sunStrength, sunColor.b * sunStrength);
    this.uni.uAmb.value.set(ambient.r, ambient.g, ambient.b);
  }

  update(dt: number): void {
    this.smoke.update(dt); this.fire.update(dt); this.spark.update(dt); this.glow.update(dt);
  }

  clear(): void { this.smoke.clear(); this.fire.clear(); this.spark.clear(); this.glow.clear(); }
  get count(): number { return this.smoke.n + this.fire.n + this.spark.n + this.glow.n; }
  dispose(): void { this.smoke.dispose(); this.fire.dispose(); this.spark.dispose(); this.glow.dispose(); }
}

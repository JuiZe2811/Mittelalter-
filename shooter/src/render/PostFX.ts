import * as THREE from 'three';

const FS_VERT = /* glsl */`
varying vec2 vUv;
void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const PREFILTER = /* glsl */`
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold;
vec3 fetch(vec2 uv){ return texture2D(tSrc, uv).rgb; }
void main(){
  // 4 Bilinear-Taps = 4x4 Box, mit Karis-Gewichtung gegen Fireflies
  vec3 a = fetch(vUv + uTexel * vec2(-1.0,-1.0)), b = fetch(vUv + uTexel * vec2(1.0,-1.0));
  vec3 c = fetch(vUv + uTexel * vec2(-1.0, 1.0)), d = fetch(vUv + uTexel * vec2(1.0, 1.0));
  float wa = 1.0 / (1.0 + dot(a, vec3(0.333))), wb = 1.0 / (1.0 + dot(b, vec3(0.333)));
  float wc = 1.0 / (1.0 + dot(c, vec3(0.333))), wd = 1.0 / (1.0 + dot(d, vec3(0.333)));
  vec3 col = (a*wa + b*wb + c*wc + d*wd) / (wa + wb + wc + wd);
  float br = max(col.r, max(col.g, col.b));
  float soft = clamp(br - uThreshold + 0.5, 0.0, 1.0); soft = soft * soft * 0.5;
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  gl_FragColor = vec4(col * contrib, 1.0);
}`;

const DOWN = /* glsl */`
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel;
void main(){
  vec3 col = texture2D(tSrc, vUv).rgb * 4.0;
  col += texture2D(tSrc, vUv + uTexel * vec2(-1.0,-1.0)).rgb; col += texture2D(tSrc, vUv + uTexel * vec2(1.0,-1.0)).rgb;
  col += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb; col += texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(col / 8.0, 1.0);
}`;

const UP = /* glsl */`
varying vec2 vUv; uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; uniform float uScatter;
void main(){
  vec3 s = texture2D(tSrc, vUv + uTexel * vec2(-1.0, 0.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 0.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.0,-1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.0, 1.0)).rgb;
  s += (texture2D(tSrc, vUv + uTexel * vec2(-1.0,-1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0,-1.0)).rgb
      + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb) * 0.5;
  s += texture2D(tSrc, vUv).rgb * 2.0;
  s /= 8.0;
  gl_FragColor = vec4(texture2D(tAdd, vUv).rgb + s * uScatter, 1.0);
}`;

const COMPOSITE = /* glsl */`
varying vec2 vUv;
uniform sampler2D tScene; uniform sampler2D tBloom;
uniform vec2 uTexel; uniform float uBloom, uExposure, uTime, uVignette, uGrain, uChroma, uSat, uContrast;
uniform float uDamage, uLowHp, uFlash, uBlur;
uniform vec3 uShadowTint, uHighTint;
uniform float uFxaa, uUseBloom;
vec3 aces(vec3 x){ const float a=2.51,b=0.03,c=2.43,d=0.59,e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0); }
vec3 tone(vec3 hdr){ return aces(hdr * uExposure); }
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
vec3 hdrAt(vec2 uv){
  vec3 c = texture2D(tScene, uv).rgb;
  if (uUseBloom > 0.5) c += texture2D(tBloom, uv).rgb * uBloom;
  return c;
}
vec3 ldrAt(vec2 uv){ return srgb(tone(hdrAt(uv))); }
float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
vec3 fxaa(vec2 uv){
  vec3 rgbNW = ldrAt(uv + uTexel * vec2(-1.0,-1.0)), rgbNE = ldrAt(uv + uTexel * vec2(1.0,-1.0));
  vec3 rgbSW = ldrAt(uv + uTexel * vec2(-1.0, 1.0)), rgbSE = ldrAt(uv + uTexel * vec2(1.0, 1.0));
  vec3 rgbM = ldrAt(uv);
  float lNW = luma(rgbNW), lNE = luma(rgbNE), lSW = luma(rgbSW), lSE = luma(rgbSE), lM = luma(rgbM);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.04, lMax * 0.125)) return rgbM;
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0/128.0);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * uTexel;
  vec3 rgbA = 0.5 * (ldrAt(uv + dir * (1.0/3.0 - 0.5)) + ldrAt(uv + dir * (2.0/3.0 - 0.5)));
  vec3 rgbB = rgbA * 0.5 + 0.25 * (ldrAt(uv + dir * -0.5) + ldrAt(uv + dir * 0.5));
  float lB = luma(rgbB);
  return (lB < lMin || lB > lMax) ? rgbA : rgbB;
}
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec2 uv = vUv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);
  vec3 col;
  if (uChroma > 0.0) {
    vec2 off = cc * r2 * uChroma;
    float cr = hdrAt(uv + off).r, cg = hdrAt(uv).g, cb = hdrAt(uv - off).b;
    col = srgb(tone(vec3(cr, cg, cb)));
  } else if (uFxaa > 0.5) {
    col = fxaa(uv);
  } else {
    col = ldrAt(uv);
  }
  // Grading (Anzeigeraum)
  float l = luma(col);
  col = mix(vec3(l), col, uSat * (1.0 - uLowHp * 0.7));
  col = (col - 0.5) * uContrast + 0.5;
  col *= mix(uShadowTint, uHighTint, smoothstep(0.1, 0.8, l));
  // Vignette
  float vg = smoothstep(0.18, 0.92, r2 * 2.2);
  col *= 1.0 - vg * (uVignette + uLowHp * 0.35);
  // Treffer: rotes Randglühen
  col = mix(col, col * vec3(1.6, 0.35, 0.3), uDamage * smoothstep(0.1, 0.8, r2 * 2.4));
  col += vec3(1.0, 0.82, 0.55) * uFlash * 0.55;
  // Filmkorn
  if (uGrain > 0.0) col += (hash12(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export interface PostParams {
  exposure: number; bloom: number; vignette: number; saturation: number; contrast: number;
  damage: number; lowHp: number; flash: number; time: number;
  shadowTint: THREE.Vector3; highTint: THREE.Vector3;
}

export interface PostConfig { msaa: number; bloom: boolean; fxaa: boolean; grain: boolean; chroma: boolean }

/** Eigene HDR-Pipeline: Szene (+Viewmodel) → Bloom-Kette → Composite (ACES, Grading, FXAA, Vignette, Korn). */
export class PostFX {
  private sceneRT: THREE.WebGLRenderTarget | null = null;
  private down: THREE.WebGLRenderTarget[] = [];
  private up: THREE.WebGLRenderTarget[] = [];
  private tri: THREE.Mesh;
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private matPre: THREE.ShaderMaterial;
  private matDown: THREE.ShaderMaterial;
  private matUp: THREE.ShaderMaterial;
  private matComp: THREE.ShaderMaterial;
  private w = 2; private h = 2; private scale = 1;
  cfg: PostConfig = { msaa: 0, bloom: true, fxaa: false, grain: false, chroma: false };
  private halfFloat: boolean;

  constructor(private renderer: THREE.WebGLRenderer) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const mk = (frag: string, uniforms: Record<string, THREE.IUniform>): THREE.ShaderMaterial =>
      new THREE.ShaderMaterial({ vertexShader: FS_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
    this.matPre = mk(PREFILTER, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 1.0 } });
    this.matDown = mk(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.matUp = mk(UP, { tSrc: { value: null }, tAdd: { value: null }, uTexel: { value: new THREE.Vector2() }, uScatter: { value: 0.85 } });
    this.matComp = mk(COMPOSITE, {
      tScene: { value: null }, tBloom: { value: null }, uTexel: { value: new THREE.Vector2() },
      uBloom: { value: 0.4 }, uExposure: { value: 1 }, uTime: { value: 0 }, uVignette: { value: 0.35 }, uGrain: { value: 0 }, uChroma: { value: 0 },
      uSat: { value: 1 }, uContrast: { value: 1 }, uDamage: { value: 0 }, uLowHp: { value: 0 }, uFlash: { value: 0 }, uBlur: { value: 0 },
      uShadowTint: { value: new THREE.Vector3(1, 1, 1) }, uHighTint: { value: new THREE.Vector3(1, 1, 1) }, uFxaa: { value: 0 }, uUseBloom: { value: 1 },
    });
    this.tri = new THREE.Mesh(g, this.matComp);
    this.tri.frustumCulled = false;
    const gl = renderer.getContext();
    this.halfFloat = !!(renderer.extensions.has('EXT_color_buffer_half_float') || renderer.extensions.has('EXT_color_buffer_float')) && gl instanceof WebGL2RenderingContext;
  }

  configure(cfg: PostConfig): void {
    const rebuild = cfg.msaa !== this.cfg.msaa;
    this.cfg = { ...cfg };
    if (rebuild) this.buildTargets();
  }

  /** w/h = Canvas-Größe in Pixeln, scale = dynamische Auflösung (0.5..1). */
  setSize(w: number, h: number, scale: number): void {
    const iw = Math.max(2, Math.floor(w * scale)), ih = Math.max(2, Math.floor(h * scale));
    if (iw === this.w && ih === this.h && this.sceneRT) { this.scale = scale; return; }
    this.w = iw; this.h = ih; this.scale = scale;
    this.buildTargets();
  }

  get internalSize(): [number, number] { return [this.w, this.h]; }

  private buildTargets(): void {
    this.sceneRT?.dispose();
    for (const t of this.down) t.dispose();
    for (const t of this.up) t.dispose();
    this.down = []; this.up = [];
    const type = this.halfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;
    this.sceneRT = new THREE.WebGLRenderTarget(this.w, this.h, {
      type, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      depthBuffer: true, stencilBuffer: false, samples: this.cfg.msaa, generateMipmaps: false,
    });
    let bw = Math.max(2, this.w >> 1), bh = Math.max(2, this.h >> 1);
    for (let i = 0; i < 5; i++) {
      const o = { type, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping } as const;
      this.down.push(new THREE.WebGLRenderTarget(bw, bh, o));
      this.up.push(new THREE.WebGLRenderTarget(bw, bh, o));
      bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1);
    }
  }

  private pass(mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null): void {
    this.tri.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.tri, this.cam);
  }

  render(world: THREE.Scene, cam: THREE.Camera, vm: THREE.Scene | null, vmCam: THREE.Camera | null, p: PostParams): void {
    const r = this.renderer;
    if (!this.sceneRT) this.buildTargets();
    const rt = this.sceneRT!;
    r.setRenderTarget(rt);
    r.autoClear = true;
    r.render(world, cam);
    if (vm && vmCam) {
      r.autoClear = false;
      r.clearDepth();
      r.render(vm, vmCam);
      r.autoClear = true;
    }
    let bloomTex: THREE.Texture = rt.texture;
    if (this.cfg.bloom) {
      const d = this.down, u = this.up;
      this.matPre.uniforms.tSrc.value = rt.texture;
      (this.matPre.uniforms.uTexel.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
      this.matPre.uniforms.uThreshold.value = 1.1;
      this.pass(this.matPre, d[0]);
      for (let i = 1; i < d.length; i++) {
        this.matDown.uniforms.tSrc.value = d[i - 1].texture;
        (this.matDown.uniforms.uTexel.value as THREE.Vector2).set(1 / d[i - 1].width, 1 / d[i - 1].height);
        this.pass(this.matDown, d[i]);
      }
      // Hoch-Mischen: up[last] = down[last]; up[i] = down[i] + tent(up[i+1])
      const last = d.length - 1;
      this.matUp.uniforms.tSrc.value = d[last].texture;
      this.matUp.uniforms.tAdd.value = d[last - 1].texture;
      (this.matUp.uniforms.uTexel.value as THREE.Vector2).set(1 / d[last].width, 1 / d[last].height);
      this.pass(this.matUp, u[last - 1]);
      for (let i = last - 2; i >= 0; i--) {
        this.matUp.uniforms.tSrc.value = u[i + 1].texture;
        this.matUp.uniforms.tAdd.value = d[i].texture;
        (this.matUp.uniforms.uTexel.value as THREE.Vector2).set(1 / u[i + 1].width, 1 / u[i + 1].height);
        this.pass(this.matUp, u[i]);
      }
      bloomTex = u[0].texture;
    }
    const U = this.matComp.uniforms;
    U.tScene.value = rt.texture; U.tBloom.value = bloomTex;
    (U.uTexel.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
    U.uBloom.value = p.bloom; U.uExposure.value = p.exposure; U.uTime.value = p.time;
    U.uVignette.value = p.vignette; U.uSat.value = p.saturation; U.uContrast.value = p.contrast;
    U.uDamage.value = p.damage; U.uLowHp.value = p.lowHp; U.uFlash.value = p.flash;
    U.uGrain.value = this.cfg.grain ? 0.035 : 0;
    U.uChroma.value = this.cfg.chroma ? 0.012 : 0;
    U.uFxaa.value = this.cfg.fxaa && !this.cfg.chroma ? 1 : 0;
    U.uUseBloom.value = this.cfg.bloom ? 1 : 0;
    (U.uShadowTint.value as THREE.Vector3).copy(p.shadowTint);
    (U.uHighTint.value as THREE.Vector3).copy(p.highTint);
    this.pass(this.matComp, null);
  }

  dispose(): void {
    this.sceneRT?.dispose();
    for (const t of this.down) t.dispose();
    for (const t of this.up) t.dispose();
    this.matPre.dispose(); this.matDown.dispose(); this.matUp.dispose(); this.matComp.dispose();
    this.tri.geometry.dispose();
  }
}

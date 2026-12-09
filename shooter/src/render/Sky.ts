import * as THREE from 'three';

export interface EnvPreset {
  id: 'dusk' | 'night' | 'fog';
  label: string;
  zenith: [number, number, number];
  horizon: [number, number, number];
  ground: [number, number, number];
  sunDir: [number, number, number];
  sunColor: [number, number, number];
  /** Intensität des Direktionallichts */
  sunLight: number;
  cloudCover: number;
  stars: number;
  fogColor: [number, number, number];
  fogDensity: number;
  hemiSky: [number, number, number];
  hemiGround: [number, number, number];
  hemiIntensity: number;
  envIntensity: number;
  exposure: number;
  /** Multiplikator für Lampenhelligkeit (Nacht heller) */
  lampBoost: number;
  /** Zusatzhelligkeit für die Waffe in der Ego-Ansicht (Hemisphären-Faktor, Standard 1) */
  vmFill?: number;
  bloom: number;
  saturation: number;
  contrast: number;
}

export const ENV_PRESETS: Record<EnvPreset['id'], EnvPreset> = {
  dusk: {
    id: 'dusk', label: 'Abenddämmerung',
    zenith: [0.035, 0.1, 0.22], horizon: [1.25, 0.58, 0.26], ground: [0.1, 0.08, 0.07],
    sunDir: [-0.74, 0.27, 0.62], sunColor: [1.0, 0.6, 0.3], sunLight: 5.4, cloudCover: 0.5, stars: 0,
    fogColor: [0.5, 0.36, 0.28], fogDensity: 0.0052,
    hemiSky: [0.58, 0.62, 0.74], hemiGround: [0.36, 0.27, 0.2], hemiIntensity: 0.85,
    envIntensity: 0.9, exposure: 1.1, lampBoost: 1, bloom: 0.42, saturation: 1.08, contrast: 1.06,
  },
  night: {
    id: 'night', label: 'Nachteinsatz',
    zenith: [0.002, 0.006, 0.02], horizon: [0.03, 0.05, 0.085], ground: [0.01, 0.012, 0.016],
    sunDir: [0.45, 0.6, -0.5], sunColor: [0.45, 0.6, 1.0], sunLight: 1.1, cloudCover: 0.25, stars: 1,
    fogColor: [0.02, 0.03, 0.05], fogDensity: 0.0085,
    hemiSky: [0.2, 0.28, 0.46], hemiGround: [0.07, 0.08, 0.1], hemiIntensity: 0.75,
    envIntensity: 0.5, exposure: 1.75, lampBoost: 1.5, bloom: 0.55, saturation: 1.0, contrast: 1.08, vmFill: 5,
  },
  fog: {
    id: 'fog', label: 'Nebel im Morgengrauen',
    zenith: [0.28, 0.35, 0.42], horizon: [0.6, 0.66, 0.7], ground: [0.2, 0.22, 0.23],
    sunDir: [-0.3, 0.5, 0.45], sunColor: [1.0, 0.88, 0.72], sunLight: 1.9, cloudCover: 0.9, stars: 0,
    fogColor: [0.5, 0.56, 0.6], fogDensity: 0.021,
    hemiSky: [0.62, 0.7, 0.78], hemiGround: [0.3, 0.32, 0.33], hemiIntensity: 0.85,
    envIntensity: 0.7, exposure: 1.1, lampBoost: 1.1, bloom: 0.5, saturation: 0.85, contrast: 1.02,
  },
};

const VERT = /* glsl */`
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = /* glsl */`
varying vec3 vDir;
uniform vec3 uZenith, uHorizon, uGround, uSunDir, uSunColor;
uniform float uCloud, uStars;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float a = 0.5, s = 0.0; for(int i=0;i<6;i++){ s += a*noise(p); p = p*2.03 + 17.1; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.42));
  col = mix(col, uGround, smoothstep(0.0, -0.12, h));
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  // Sonnenscheibe + Halo (HDR)
  col += uSunColor * (pow(s, 900.0) * 90.0 + pow(s, 80.0) * 1.1 + pow(s, 8.0) * 0.35);
  // Wolken
  if (h > -0.02) {
    vec2 p = d.xz / (h + 0.22) * 1.35;
    float n = fbm(p + vec2(3.7, 1.3));
    float cover = smoothstep(1.0 - uCloud, 1.05 - uCloud * 0.55, n);
    float n2 = fbm(p * 1.9 + vec2(9.2, 4.1) + 0.12);
    float lit = pow(s, 3.0) * 1.6 + 0.18;
    vec3 cloudCol = mix(uZenith * 1.1 + 0.04, uHorizon * 0.95 + uSunColor * 0.6, clamp(lit + n2 * 0.4, 0.0, 1.0));
    cloudCol *= 0.55 + 0.9 * (1.0 - n2) ;
    col = mix(col, cloudCol, cover * smoothstep(-0.02, 0.22, h) * 0.9);
  }
  if (uStars > 0.01 && h > 0.0) {
    vec2 sp = d.xz / (h + 0.4) * 60.0;
    float st = step(0.985, hash(floor(sp))) * smoothstep(0.1, 0.4, h);
    col += vec3(st) * uStars * 1.2;
  }
  gl_FragColor = vec4(col, 1.0);
}`;

/** Rendert den Himmel einmalig in eine Cubemap (Hintergrund) und leitet daraus per PMREM die Umgebungsbeleuchtung ab. */
export class SkyBox {
  private scene = new THREE.Scene();
  private mat: THREE.ShaderMaterial;
  private cubeRT: THREE.WebGLCubeRenderTarget;
  private pmrem: THREE.PMREMGenerator;
  envTex: THREE.Texture | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;

  constructor(private renderer: THREE.WebGLRenderer, size = 512) {
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, side: THREE.BackSide, depthWrite: false, depthTest: false,
      uniforms: {
        uZenith: { value: new THREE.Vector3() }, uHorizon: { value: new THREE.Vector3() }, uGround: { value: new THREE.Vector3() },
        uSunDir: { value: new THREE.Vector3() }, uSunColor: { value: new THREE.Vector3() }, uCloud: { value: 0.5 }, uStars: { value: 0 },
      },
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), this.mat);
    this.scene.add(mesh);
    this.cubeRT = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.pmrem = new THREE.PMREMGenerator(renderer);
  }

  get background(): THREE.Texture { return this.cubeRT.texture; }

  apply(p: EnvPreset): void {
    const u = this.mat.uniforms;
    (u.uZenith.value as THREE.Vector3).set(...p.zenith);
    (u.uHorizon.value as THREE.Vector3).set(...p.horizon);
    (u.uGround.value as THREE.Vector3).set(...p.ground);
    (u.uSunDir.value as THREE.Vector3).set(...p.sunDir).normalize();
    (u.uSunColor.value as THREE.Vector3).set(...p.sunColor);
    u.uCloud.value = p.cloudCover; u.uStars.value = p.stars;
    const cam = new THREE.CubeCamera(0.1, 100, this.cubeRT);
    const prevTarget = this.renderer.getRenderTarget();
    cam.update(this.renderer, this.scene);
    this.renderer.setRenderTarget(prevTarget);
    this.envRT?.dispose();
    this.envRT = this.pmrem.fromCubemap(this.cubeRT.texture);
    this.envTex = this.envRT.texture;
  }

  dispose(): void { this.cubeRT.dispose(); this.envRT?.dispose(); this.pmrem.dispose(); this.mat.dispose(); }
}

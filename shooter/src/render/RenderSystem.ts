import * as THREE from 'three';
import { PostFX, type PostParams } from './PostFX';
import { SkyBox, ENV_PRESETS, type EnvPreset } from './Sky';
import { LightPool } from './Lighting';
import { QUALITY, type QualityProfile } from '../game/Quality';
import { gpuName } from '../core/Platform';
import { damp } from '../core/math';

/** Zentrale Render-Einheit: Renderer, Szenen, Kameras, Licht, Schatten, Post-Processing, dynamische Auflösung. */
export class RenderSystem {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly vmScene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.06, 700);
  readonly vmCamera = new THREE.PerspectiveCamera(48, 16 / 9, 0.01, 10);
  readonly post: PostFX;
  readonly sky: SkyBox;
  readonly sun: THREE.DirectionalLight;
  readonly hemi: THREE.HemisphereLight;
  readonly vmSun: THREE.DirectionalLight;
  readonly vmHemi: THREE.HemisphereLight;
  lights: LightPool;
  quality: QualityProfile = QUALITY.medium;
  preset: EnvPreset = ENV_PRESETS.dusk;
  readonly gpu: string;
  dynScale = 1;
  userScale = 1;
  exposureScale = 1;
  private exposureCur = 1;
  private cw = 2; private ch = 2;
  readonly sunDir = new THREE.Vector3();
  readonly postParams: PostParams = {
    exposure: 1, bloom: 0.4, vignette: 0.32, saturation: 1.05, contrast: 1.05, damage: 0, lowHp: 0, flash: 0, time: 0,
    shadowTint: new THREE.Vector3(0.96, 1.0, 1.06), highTint: new THREE.Vector3(1.05, 1.0, 0.94),
  };
  onEnvChange: ((env: THREE.Texture | null, intensity: number) => void) | null = null;
  private lastShadowCenter = new THREE.Vector3();
  /** Sonnenlicht-Skalierung, z. B. wenn Spieler im Schatten steht (nur für Viewmodel) */
  vmSunScale = 1;

  constructor(readonly canvas: HTMLCanvasElement) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.autoClear = true;
    this.renderer = renderer;
    this.gpu = gpuName(renderer.getContext());
    this.post = new PostFX(renderer);
    this.sky = new SkyBox(renderer, 512);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.camera.near = 1; this.sun.shadow.camera.far = 220;
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.05;
    this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xaaccff, 0x442211, 0.5);
    this.scene.add(this.hemi);
    this.vmSun = new THREE.DirectionalLight(0xffffff, 2);
    this.vmHemi = new THREE.HemisphereLight(0xaaccff, 0x442211, 0.5);
    this.vmScene.add(this.vmSun, this.vmHemi, this.vmCamera);
    this.scene.add(this.camera);
    this.lights = new LightPool(this.scene, this.vmScene, 3);
  }

  applyQuality(q: QualityProfile): void {
    this.quality = q;
    const r = this.renderer;
    r.shadowMap.enabled = q.shadowMap > 0;
    this.sun.castShadow = q.shadowMap > 0;
    if (q.shadowMap > 0) {
      this.sun.shadow.mapSize.set(q.shadowMap, q.shadowMap);
      this.sun.shadow.map?.dispose();
      (this.sun.shadow as THREE.LightShadow).map = null;
      const c = this.sun.shadow.camera;
      c.left = -q.shadowRange; c.right = q.shadowRange; c.top = q.shadowRange; c.bottom = -q.shadowRange;
      c.updateProjectionMatrix();
    }
    // Materialien müssen neu kompiliert werden, damit sich Schatten-Defines ändern
    this.scene.traverse((o) => { const m = (o as THREE.Mesh).material; if (m) (Array.isArray(m) ? m : [m]).forEach((mm) => { mm.needsUpdate = true; }); });
    this.lights.rebuild(q.pointLights);
    this.post.configure({ msaa: q.msaa, bloom: q.bloom, fxaa: q.fxaa, grain: q.grain, chroma: q.chroma });
    this.resize();
  }

  applyPreset(p: EnvPreset): void {
    this.preset = p;
    this.sky.apply(p);
    this.scene.background = this.sky.background;
    this.scene.backgroundIntensity = 1;
    this.vmScene.environment = this.sky.envTex;
    this.scene.fog = new THREE.FogExp2(new THREE.Color(...p.fogColor), p.fogDensity);
    this.sunDir.set(...p.sunDir).normalize();
    this.sun.color.setRGB(...p.sunColor);
    this.sun.intensity = p.sunLight;
    this.hemi.color.setRGB(...p.hemiSky); this.hemi.groundColor.setRGB(...p.hemiGround); this.hemi.intensity = p.hemiIntensity;
    this.vmSun.color.copy(this.sun.color);
    this.vmHemi.color.copy(this.hemi.color); this.vmHemi.groundColor.copy(this.hemi.groundColor);
    this.vmHemi.intensity = 0.5 * (p.vmFill ?? 1);
    this.vmSun.position.copy(this.sunDir).multiplyScalar(10);
    this.lights.boost = p.lampBoost;
    this.postParams.bloom = p.bloom; this.postParams.saturation = p.saturation; this.postParams.contrast = p.contrast;
    this.postParams.exposure = p.exposure;
    this.exposureCur = p.exposure;
    this.onEnvChange?.(this.sky.envTex, p.envIntensity);
  }

  setFov(vertical: number): void {
    this.camera.fov = vertical;
    this.camera.updateProjectionMatrix();
  }

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, this.quality.pixelRatioCap);
    const w = Math.max(2, window.innerWidth), h = Math.max(2, window.innerHeight);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.cw = Math.floor(w * dpr); this.ch = Math.floor(h * dpr);
    this.post.setSize(this.cw, this.ch, Math.min(1, this.userScale * this.dynScale));
    const aspect = w / h;
    this.camera.aspect = aspect; this.camera.updateProjectionMatrix();
    this.vmCamera.aspect = aspect; this.vmCamera.updateProjectionMatrix();
  }

  setScale(user: number, dyn: number): void {
    this.userScale = user; this.dynScale = dyn;
    this.post.setSize(this.cw, this.ch, Math.min(1, user * dyn));
  }

  /** Schattenkamera folgt dem Fokuspunkt (mit Texel-Snapping gegen Flimmern). */
  private updateSun(focus: THREE.Vector3): void {
    const q = this.quality;
    const dir = this.sunDir;
    if (q.shadowMap > 0) {
      const texel = (q.shadowRange * 2) / q.shadowMap;
      const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
      const up = new THREE.Vector3().crossVectors(right, dir).normalize();
      const x = Math.round(focus.dot(right) / texel) * texel, y = Math.round(focus.dot(up) / texel) * texel;
      const z = focus.dot(dir);
      const target = right.multiplyScalar(x).addScaledVector(up, y).addScaledVector(dir, z);
      this.lastShadowCenter.copy(target);
      this.sun.target.position.copy(target);
      this.sun.position.copy(target).addScaledVector(dir, 100);
      this.sun.target.updateMatrixWorld();
    } else {
      this.sun.position.copy(focus).addScaledVector(dir, 100);
      this.sun.target.position.copy(focus);
      this.sun.target.updateMatrixWorld();
    }
  }

  render(dt: number, time: number, focus: THREE.Vector3, showViewmodel: boolean): void {
    this.updateSun(focus);
    this.lights.update(dt, time, this.camera.position);
    // Viewmodel-Kamera folgt der Hauptkamera exakt
    this.camera.updateMatrixWorld();
    this.vmCamera.position.copy(this.camera.position);
    this.vmCamera.quaternion.copy(this.camera.quaternion);
    this.vmCamera.updateMatrixWorld();
    this.vmSun.intensity = this.preset.sunLight * this.vmSunScale * 0.7;
    // Auto-Belichtung
    this.exposureCur = damp(this.exposureCur, this.preset.exposure * this.exposureScale, 1.6, dt);
    this.postParams.exposure = this.exposureCur;
    this.postParams.time = time;
    this.post.render(this.scene, this.camera, showViewmodel ? this.vmScene : null, this.vmCamera, this.postParams);
  }

  dispose(): void {
    this.post.dispose(); this.sky.dispose(); this.lights.dispose(); this.renderer.dispose();
  }
}

import * as THREE from 'three';
import type { PBRSet } from './Textures';
import { stencilTex } from './Sprites';

export interface MatDef {
  set: string;
  /** Kachelgröße in Metern (für Welt-UV) */
  tile: number;
  color?: number;
  roughness?: number;
  metalness?: number;
  normalScale?: number;
  vertexColors?: boolean;
  detail?: number; // 0 = aus, sonst Stärke
  env?: number;
  floorAO?: boolean;
}

const DEFS: Record<string, MatDef> = {
  concrete: { set: 'concrete', tile: 3, normalScale: 0.55, detail: 0.8, vertexColors: true, env: 0.55 },
  floor: { set: 'floorConcrete', tile: 4, normalScale: 0.5, detail: 0.6, vertexColors: true, env: 0.7, floorAO: true },
  asphalt: { set: 'asphalt', tile: 4, normalScale: 0.5, detail: 0.7, vertexColors: true, env: 0.6, floorAO: true },
  steel: { set: 'steel', tile: 2, normalScale: 0.6, detail: 0.4, vertexColors: true, env: 1.0 },
  corrugated: { set: 'corrugated', tile: 3, normalScale: 1.3, detail: 0.4, vertexColors: true, env: 0.9 },
  tread: { set: 'treadPlate', tile: 0.5, normalScale: 0.55, vertexColors: true, env: 1.0 },
  wood: { set: 'wood', tile: 1, normalScale: 0.9, vertexColors: true, env: 0.4 },
  block: { set: 'cinderblock', tile: 2, normalScale: 0.7, detail: 0.6, vertexColors: true, env: 0.45 },
  rubber: { set: 'grain', tile: 0.5, color: 0xffffff, normalScale: 0.8, vertexColors: true, env: 0.5 },
  dirt: { set: 'dirt', tile: 6, normalScale: 0.6, vertexColors: true, env: 0.3 },
  hazard: { set: 'hazard', tile: 1, normalScale: 0.5, vertexColors: true, env: 0.5 },
  burlap: { set: 'burlap', tile: 0.5, normalScale: 1.0, vertexColors: true, env: 0.3 },
  // Waffen/Gegner
  gunmetal: { set: 'gunmetal', tile: 0.4, normalScale: 0.4, vertexColors: false, env: 1.4 },
  polymer: { set: 'polymer', tile: 0.3, normalScale: 0.45, vertexColors: false, env: 0.9 },
  carbon: { set: 'carbon', tile: 0.25, normalScale: 0.5, vertexColors: false, env: 1.3 },
  camoDesert: { set: 'camoDesert', tile: 0.9, normalScale: 0.8, vertexColors: true, env: 0.35 },
  camoWood: { set: 'camoWood', tile: 0.9, normalScale: 0.8, vertexColors: true, env: 0.35 },
  camoUrban: { set: 'camoUrban', tile: 0.9, normalScale: 0.8, vertexColors: true, env: 0.35 },
};

export interface FloorAO { tex: THREE.Texture; minX: number; minZ: number; sizeX: number; sizeZ: number }

/**
 * Zentrale Materialbibliothek: PBR-Materialien aus den prozeduralen Texturen,
 * mit Detail-Map (Shader-Patch) und Boden-AO (gebackene Kontaktverschattung).
 */
export class MaterialLib {
  readonly mats: Record<string, THREE.MeshStandardMaterial> = {};
  readonly tiles: Record<string, number> = {};
  private env: THREE.Texture | null = null;
  private envIntensity = 1;
  private readonly floorUniforms = {
    uAO: { value: whiteTex() as THREE.Texture },
    uAORect: { value: new THREE.Vector4(0, 0, 0.01, 0.01) },
    uAOStr: { value: 0 },
  };
  private detail: PBRSet | null;
  readonly extra: Record<string, THREE.Material> = {};

  constructor(private sets: Record<string, PBRSet>) {
    this.detail = sets['detail'] ?? null;
    for (const key of Object.keys(DEFS)) this.mats[key] = this.make(key, DEFS[key]);
    this.buildSpecial();
  }

  private make(key: string, d: MatDef): THREE.MeshStandardMaterial {
    const s = this.sets[d.set];
    const m = new THREE.MeshStandardMaterial({
      map: s.map, normalMap: s.normalMap, roughnessMap: s.ormMap, metalnessMap: s.ormMap, aoMap: s.ormMap,
      color: d.color ?? 0xffffff, roughness: d.roughness ?? 1, metalness: d.metalness ?? 1,
      normalScale: new THREE.Vector2(d.normalScale ?? 1, d.normalScale ?? 1), vertexColors: d.vertexColors ?? false,
    });
    m.aoMapIntensity = 0.9;
    m.userData = { env: d.env ?? 1, key, base: d };
    this.tiles[key] = d.tile;
    if ((d.detail ?? 0) > 0 || d.floorAO) this.patch(m, d);
    return m;
  }

  /** Detail-Map + Boden-AO per Shader-Patch. */
  private patch(m: THREE.MeshStandardMaterial, d: MatDef): void {
    const detail = this.detail;
    const ds = d.detail ?? 0;
    const useAO = !!d.floorAO;
    const fu = this.floorUniforms;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uDetail = { value: detail?.map ?? null };
      sh.uniforms.uDetailN = { value: detail?.normalMap ?? null };
      sh.uniforms.uDetailStr = { value: ds };
      sh.uniforms.uAO = fu.uAO; sh.uniforms.uAORect = fu.uAORect; sh.uniforms.uAOStr = fu.uAOStr;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
          vec4 wpos_ = vec4( transformed, 1.0 );
          #ifdef USE_INSTANCING
            wpos_ = instanceMatrix * wpos_;
          #endif
          vWPos = ( modelMatrix * wpos_ ).xyz;`);
      let fs = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWPos;
        uniform sampler2D uDetail; uniform sampler2D uDetailN; uniform float uDetailStr;
        uniform sampler2D uAO; uniform vec4 uAORect; uniform float uAOStr;`);
      if (ds > 0 && detail) {
        fs = fs.replace('#include <map_fragment>', `#include <map_fragment>
          #ifdef USE_MAP
            float dtl_ = texture2D( uDetail, vMapUv * 7.31 + vec2( 0.37, 0.11 ) ).r;
            float dtl2_ = texture2D( uDetail, vMapUv * 2.13 + vec2( 0.71, 0.53 ) ).r;
            diffuseColor.rgb *= 1.0 + ( ( dtl_ - 0.5 ) * 0.5 + ( dtl2_ - 0.5 ) * 0.35 ) * uDetailStr;
          #endif`);
        fs = fs.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          #ifdef USE_NORMALMAP_TANGENTSPACE
            vec3 dn_ = texture2D( uDetailN, vNormalMapUv * 7.31 + vec2( 0.37, 0.11 ) ).xyz * 2.0 - 1.0;
            normal = normalize( normal + ( tbn * vec3( dn_.xy, 0.0 ) ) * 0.22 * uDetailStr );
          #endif`);
      }
      if (useAO) {
        fs = fs.replace('#include <map_fragment>', `#include <map_fragment>
          {
            vec2 aouv_ = ( vWPos.xz - uAORect.xy ) * uAORect.zw;
            float aov_ = texture2D( uAO, aouv_ ).r;
            diffuseColor.rgb *= mix( 1.0, aov_, uAOStr );
          }`);
      }
      sh.fragmentShader = fs;
    };
    m.customProgramCacheKey = () => `lib_${ds > 0 ? 'd' : ''}${useAO ? 'a' : ''}`;
  }

  private buildSpecial(): void {
    const glass = new THREE.MeshStandardMaterial({
      color: 0x9fb8bd, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.22, depthWrite: false,
      side: THREE.DoubleSide, vertexColors: false,
    });
    glass.userData = { env: 2.2 };
    this.extra.glass = glass;
    const emis = (key: string, color: number, intensity: number): void => {
      const m = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: color, emissiveIntensity: intensity, roughness: 0.4, metalness: 0, vertexColors: false });
      m.userData = { env: 0 };
      this.extra[key] = m;
    };
    emis('lampWarm', 0xffb066, 5.5);
    emis('lampCold', 0xcfe6ff, 5);
    emis('lampRed', 0xff2a1a, 4.5);
    emis('ledGreen', 0x2dff5a, 3.5);
    emis('ledRed', 0xff3322, 3.5);
    emis('ledAmber', 0xffa81f, 3.5);
    emis('screenBlue', 0x58b4ff, 2.2);
    // Maschendraht (Alpha-Test)
    {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const x = c.getContext('2d')!;
      x.clearRect(0, 0, 64, 64);
      x.strokeStyle = '#b9bec2'; x.lineWidth = 3.2;
      x.beginPath();
      for (let k = -1; k <= 2; k++) { x.moveTo(-8, k * 32 + 0); x.lineTo(72, k * 32 + 80); x.moveTo(-8, k * 32 + 80); x.lineTo(72, k * 32); }
      x.stroke();
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const m = new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.8, vertexColors: true });
      m.userData = { env: 0.8 };
      this.extra.chain = m; this.tiles.chain = 1.4;
    }
    const cable = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.6, metalness: 0.1 });
    cable.userData = { env: 0.6 };
    this.extra.cable = cable;
    const paint = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0.15, vertexColors: true });
    paint.userData = { env: 0.6 };
    this.mats.paint = paint;
    this.tiles.paint = 2;
  }

  get(key: string): THREE.MeshStandardMaterial { return this.mats[key]; }

  private external = new Set<THREE.Material>();

  /** Fremde (z. B. Waffen-)Materialien, die ebenfalls Umgebungsreflexionen erhalten sollen. */
  register<T extends THREE.Material>(m: T, env = 1): T {
    (m.userData as { env?: number }).env = env;
    this.external.add(m);
    mEnv(m as unknown as THREE.MeshStandardMaterial, this.env, this.envIntensity);
    return m;
  }

  /** Klon eines Bibliotheksmaterials (ohne Vertex-Farben), z. B. für Waffen und Figuren. */
  variant(key: string, over: Partial<{ color: number; roughness: number; metalness: number; env: number; normalScale: number }> = {}): THREE.MeshStandardMaterial {
    const m = this.mats[key].clone();
    m.vertexColors = false;
    m.onBeforeCompile = () => { /* kein Detail-Patch für Varianten */ };
    m.customProgramCacheKey = () => `var_${key}`;
    if (over.color !== undefined) m.color.setHex(over.color);
    if (over.roughness !== undefined) m.roughness = over.roughness;
    if (over.metalness !== undefined) m.metalness = over.metalness;
    if (over.normalScale !== undefined) m.normalScale.set(over.normalScale, over.normalScale);
    m.userData = { env: over.env ?? ((this.mats[key].userData as { env?: number }).env ?? 1), key };
    return this.register(m, m.userData.env as number);
  }

  /** Setzt Umgebungs-Reflexionen auf alle Materialien. */
  setEnvironment(env: THREE.Texture | null, intensity = 1): void {
    this.env = env; this.envIntensity = intensity;
    const apply = (m: THREE.Material): void => {
      const mm = m as THREE.MeshStandardMaterial;
      mm.envMap = env;
      mm.envMapIntensity = ((mm.userData as { env?: number }).env ?? 1) * intensity;
      mm.needsUpdate = true;
    };
    for (const m of Object.values(this.mats)) apply(m);
    for (const m of Object.values(this.extra)) apply(m);
    for (const m of this.external) apply(m);
  }

  get environment(): THREE.Texture | null { return this.env; }
  get envScale(): number { return this.envIntensity; }

  setFloorAO(ao: FloorAO | null, strength = 1): void {
    if (!ao) { this.floorUniforms.uAOStr.value = 0; return; }
    this.floorUniforms.uAO.value = ao.tex;
    this.floorUniforms.uAORect.value.set(ao.minX, ao.minZ, 1 / ao.sizeX, 1 / ao.sizeZ);
    this.floorUniforms.uAOStr.value = strength;
  }

  /** Erzeugt ein Material mit eigener Texturvariante (z. B. Container-Beschriftung). */
  stencil(text: string, opts: Parameters<typeof stencilTex>[1] = {}): THREE.MeshStandardMaterial {
    const t = stencilTex(text, { weathered: true, ...opts });
    const m = new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    m.userData = { env: 0.2 };
    mEnv(m, this.env, this.envIntensity);
    return m;
  }

  dispose(): void {
    for (const m of Object.values(this.mats)) m.dispose();
    for (const m of Object.values(this.extra)) m.dispose();
  }
}

function mEnv(m: THREE.MeshStandardMaterial, env: THREE.Texture | null, k: number): void {
  m.envMap = env;
  m.envMapIntensity = ((m.userData as { env?: number }).env ?? 1) * k;
}

function whiteTex(): THREE.DataTexture {
  const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, THREE.RGBAFormat);
  t.needsUpdate = true;
  return t;
}

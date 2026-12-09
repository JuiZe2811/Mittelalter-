import { isMobile } from '../core/Platform';

export type QualityId = 'ultra' | 'high' | 'medium' | 'low';
export type QualitySetting = QualityId | 'auto';

export interface QualityProfile {
  id: QualityId;
  label: string;
  /** Maximale Pixel-Ratio des Canvas */
  pixelRatioCap: number;
  /** Schattenmap-Größe (0 = aus) */
  shadowMap: number;
  /** Halbe Kantenlänge der Schattenkamera (m) */
  shadowRange: number;
  msaa: number;
  bloom: boolean;
  /** Anzahl dynamischer Punktlichter im Pool */
  pointLights: number;
  /** Multiplikator für Partikelanzahl */
  particles: number;
  decals: number;
  textureSize: number;
  anisotropy: number;
  enemyShadows: boolean;
  dustMotes: number;
  maxEnemies: number;
  grain: boolean;
  chroma: boolean;
  shafts: boolean;
  /** Sichtweite für Detail-Batches (Kleinteile) */
  detailDistance: number;
  fxaa: boolean;
  casings: number;
}

export const QUALITY: Record<QualityId, QualityProfile> = {
  ultra: {
    id: 'ultra', label: 'Ultra', pixelRatioCap: 2, shadowMap: 4096, shadowRange: 46, msaa: 4, bloom: true,
    pointLights: 6, particles: 1, decals: 220, textureSize: 1024, anisotropy: 8, enemyShadows: true, dustMotes: 260,
    maxEnemies: 12, grain: true, chroma: true, shafts: true, detailDistance: 90, fxaa: false, casings: 64,
  },
  high: {
    id: 'high', label: 'Hoch', pixelRatioCap: 1.6, shadowMap: 2048, shadowRange: 40, msaa: 4, bloom: true,
    pointLights: 4, particles: 0.85, decals: 150, textureSize: 512, anisotropy: 4, enemyShadows: true, dustMotes: 170,
    maxEnemies: 11, grain: true, chroma: true, shafts: true, detailDistance: 70, fxaa: false, casings: 40,
  },
  medium: {
    id: 'medium', label: 'Mittel', pixelRatioCap: 1.25, shadowMap: 1024, shadowRange: 32, msaa: 0, bloom: true,
    pointLights: 3, particles: 0.6, decals: 90, textureSize: 512, anisotropy: 2, enemyShadows: true, dustMotes: 100,
    maxEnemies: 9, grain: false, chroma: false, shafts: true, detailDistance: 52, fxaa: true, casings: 24,
  },
  low: {
    id: 'low', label: 'Niedrig', pixelRatioCap: 1, shadowMap: 0, shadowRange: 24, msaa: 0, bloom: false,
    pointLights: 2, particles: 0.35, decals: 48, textureSize: 256, anisotropy: 1, enemyShadows: false, dustMotes: 40,
    maxEnemies: 7, grain: false, chroma: false, shafts: false, detailDistance: 36, fxaa: true, casings: 8,
  },
};

export const QUALITY_ORDER: QualityId[] = ['low', 'medium', 'high', 'ultra'];

/** Startprofil für „Auto“: Smartphones starten auf Mittel, Desktop auf Hoch. */
export function autoQuality(gpu: string): QualityId {
  const g = gpu.toLowerCase();
  if (/swiftshader|llvmpipe|software/.test(g)) return 'low';
  if (isMobile) {
    if (/adreno \(?(7\d\d|8\d\d)|apple (a1[5-9]|m\d)|apple gpu|mali-g(7\d\d|[89]\d\d)|immortalis/.test(g)) return 'medium';
    return /adreno \(?[56]\d\d|mali-g[5-6]/.test(g) ? 'low' : 'medium';
  }
  if (/rtx|radeon rx|apple m|arc|geforce (gtx )?(10[6-9]|16|20|30|40)/.test(g)) return 'high';
  return 'high';
}

export type WeaponId = 'ar' | 'sg' | 'sr';
export const WEAPON_IDS: WeaponId[] = ['ar', 'sg', 'sr'];

export interface WeaponDef {
  id: WeaponId;
  name: string;
  tagline: string;
  desc: string;
  auto: boolean;
  /** Schuss pro Minute (bei Repetierern nur Obergrenze, Zyklus über cycleTime) */
  rpm: number;
  damage: number;
  pellets: number;
  headMul: number;
  limbMul: number;
  mag: number;
  reserve: number;
  /** Nachladezeiten (s) */
  reloadTime: number;
  reloadEmptyTime: number;
  /** Schrotflinte: Einzelpatronen */
  shell?: { start: number; per: number; end: number };
  /** Zeit nach einem Schuss, in der Pump/Verschluss bedient wird */
  cycleTime: number;
  /** Streuung (Grad, Halbwinkel) */
  hipSpread: number;
  adsSpread: number;
  moveSpread: number;
  perShotSpread: number;
  /** Rückstoß pro Schuss (Grad) */
  recoilPitch: [number, number];
  recoilYaw: [number, number];
  adsRecoilMul: number;
  /** Wiederholbares Seitenmuster des Rückstoßes (Faktoren −1…1 je Schuss einer Salve, wird wiederholt) */
  recoilPattern?: number[];
  kick: number;
  range: [number, number];
  farMul: number;
  adsTime: number;
  drawTime: number;
  /** Sichtfeld-Faktor bei ADS (1 = unverändert); Optik kann überschreiben */
  adsFov: number;
  scope: boolean;
  moveMul: number;
  flash: number;
  tracerEvery: number;
  /** Durchschlag durch dünne Deckung (Holz/Glas) */
  pierce: number;
  casing: 'rifle' | 'shell' | 'sniper';
  startMags: number;
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  ar: {
    id: 'ar', name: 'KS-4 Karabiner', tagline: 'Sturmgewehr · Vollautomat',
    desc: 'Zuverlässiges 5,56-mm-Sturmgewehr mit kontrollierbarem Rückstoß. Gut auf jede Distanz.',
    auto: true, rpm: 760, damage: 23, pellets: 1, headMul: 2.2, limbMul: 0.75, mag: 30, reserve: 180,
    reloadTime: 2.05, reloadEmptyTime: 2.55, cycleTime: 0,
    hipSpread: 2.1, adsSpread: 0.22, moveSpread: 1.4, perShotSpread: 0.16,
    recoilPitch: [0.38, 0.62], recoilYaw: [-0.26, 0.26], adsRecoilMul: 0.7,
    recoilPattern: [0, -0.35, -0.7, -0.9, -0.6, -0.1, 0.4, 0.8, 1, 0.85, 0.45, 0, -0.5, -0.9, -1, -0.55, 0, 0.5, 0.9, 1], kick: 0.018,
    range: [35, 90], farMul: 0.55, adsTime: 0.2, drawTime: 0.55, adsFov: 0.82, scope: false, moveMul: 1,
    flash: 1, tracerEvery: 3, pierce: 0.25, casing: 'rifle', startMags: 5,
  },
  sg: {
    id: 'sg', name: 'M-870 Pumpgun', tagline: 'Schrotflinte · Pump-Action',
    desc: 'Verheerend im Nahkampf. 8 Schrotkugeln pro Schuss, jede Patrone wird einzeln nachgeladen.',
    auto: false, rpm: 90, damage: 12.5, pellets: 9, headMul: 1.6, limbMul: 0.8, mag: 8, reserve: 48,
    reloadTime: 0, reloadEmptyTime: 0, shell: { start: 0.55, per: 0.52, end: 0.5 }, cycleTime: 0.62,
    hipSpread: 3.9, adsSpread: 2.6, moveSpread: 1.0, perShotSpread: 0, recoilPitch: [3.2, 4.0], recoilYaw: [-0.9, 0.9],
    adsRecoilMul: 0.8, kick: 0.07, range: [9, 26], farMul: 0.2, adsTime: 0.24, drawTime: 0.65, adsFov: 0.92, scope: false, moveMul: 0.96,
    flash: 1.4, tracerEvery: 0, pierce: 0, casing: 'shell', startMags: 3,
  },
  sr: {
    id: 'sr', name: 'Falke-7 Scharfschütze', tagline: 'Repetierer · 6× Zielfernrohr',
    desc: 'Ein Schuss, ein Treffer. Kopftreffer töten fast alles, aber jeder Schuss muss sitzen.',
    auto: false, rpm: 60, damage: 118, pellets: 1, headMul: 2.6, limbMul: 0.8, mag: 5, reserve: 30,
    reloadTime: 2.9, reloadEmptyTime: 2.9, cycleTime: 1.05,
    hipSpread: 5.2, adsSpread: 0.02, moveSpread: 2.2, perShotSpread: 0, recoilPitch: [2.6, 3.0], recoilYaw: [-0.3, 0.3],
    adsRecoilMul: 0.8, kick: 0.09, range: [120, 300], farMul: 0.9, adsTime: 0.3, drawTime: 0.8, adsFov: 0.17, scope: true, moveMul: 0.9,
    flash: 1.6, tracerEvery: 1, pierce: 0.8, casing: 'sniper', startMags: 3,
  },
};

export const FIRE_INTERVAL = (d: WeaponDef): number => 60 / d.rpm;

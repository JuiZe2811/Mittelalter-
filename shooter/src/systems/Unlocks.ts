/** Kosmetische Freischaltungen – kein Pay-to-Win, ausschließlich Fortschritt (Rang / Bestleistung). */
export interface Unlockable {
  id: string;
  name: string;
  desc: string;
  /** benötigter Rang */
  rank?: number;
  /** benötigte Bestwelle */
  wave?: number;
  /** Farbwerte für Vorschau/Material */
  color?: string;
  accent?: string;
  pattern?: 'solid' | 'camo-desert' | 'camo-wood' | 'camo-arctic' | 'camo-urban' | 'carbon' | 'gold';
}

export const WEAPON_SKINS: Unlockable[] = [
  { id: 'black', name: 'Taktisch Schwarz', desc: 'Standard', rank: 1, color: '#1b1d20', pattern: 'solid' },
  { id: 'tan', name: 'Wüsten-Beige', desc: 'Rang 2', rank: 2, color: '#a08b64', pattern: 'solid' },
  { id: 'wood', name: 'Waldtarn', desc: 'Rang 4', rank: 4, color: '#4a5a32', pattern: 'camo-wood' },
  { id: 'arctic', name: 'Arktis', desc: 'Rang 6', rank: 6, color: '#cfd6dc', pattern: 'camo-arctic' },
  { id: 'urban', name: 'Urban Digital', desc: 'Rang 9', rank: 9, color: '#59616b', pattern: 'camo-urban' },
  { id: 'carbon', name: 'Carbon', desc: 'Rang 13', rank: 13, color: '#16181b', pattern: 'carbon' },
  { id: 'gold', name: 'Gold-Veredelung', desc: 'Rang 20', rank: 20, color: '#c9a24a', pattern: 'gold' },
];

export const GLOVES: Unlockable[] = [
  { id: 'black', name: 'Schwarz', desc: 'Standard', rank: 1, color: '#1d1f22', accent: '#2c3036' },
  { id: 'tan', name: 'Coyote', desc: 'Rang 3', rank: 3, color: '#8b7650', accent: '#6a5a3c' },
  { id: 'olive', name: 'Oliv', desc: 'Rang 5', rank: 5, color: '#4b5238', accent: '#353b27' },
  { id: 'grey', name: 'Grau-Orange', desc: 'Rang 8', rank: 8, color: '#5c6269', accent: '#d9701c' },
  { id: 'white', name: 'Schnee', desc: 'Rang 11', rank: 11, color: '#c9ced3', accent: '#8a9199' },
  { id: 'red', name: 'Rot-Akzent', desc: 'Rang 15', rank: 15, color: '#26282c', accent: '#b3261e' },
];

export const SLEEVES: Unlockable[] = [
  { id: 'olive', name: 'Oliv', desc: 'Standard', rank: 1, color: '#4d5538', pattern: 'solid' },
  { id: 'black', name: 'Schwarz', desc: 'Rang 3', rank: 3, color: '#212326', pattern: 'solid' },
  { id: 'desert', name: 'Wüstentarn', desc: 'Rang 6', rank: 6, color: '#9b8860', pattern: 'camo-desert' },
  { id: 'wood', name: 'Waldtarn', desc: 'Rang 10', rank: 10, color: '#4a5a32', pattern: 'camo-wood' },
  { id: 'urban', name: 'Urban Digital', desc: 'Rang 14', rank: 14, color: '#59616b', pattern: 'camo-urban' },
];

export const OPTICS: Unlockable[] = [
  { id: 'iron', name: 'Kimme & Korn', desc: 'Offene Visierung', rank: 1 },
  { id: 'reddot', name: 'Rotpunkt', desc: 'Standard', rank: 1 },
  { id: 'holo', name: 'Holo-Visier', desc: 'Rang 5', rank: 5 },
  { id: 'acog', name: 'ACOG 3,5×', desc: 'Rang 8', rank: 8 },
];

export const ARENAS: Unlockable[] = [
  { id: 'dusk', name: 'Abenddämmerung', desc: 'Standard', wave: 0 },
  { id: 'night', name: 'Nachteinsatz', desc: 'Erreiche Welle 5', wave: 5 },
  { id: 'fog', name: 'Nebel im Morgengrauen', desc: 'Erreiche Welle 8', wave: 8 },
];

export const TITLES = ['Rekrut', 'Soldat', 'Gefreiter', 'Obergefreiter', 'Stabsgefreiter', 'Unteroffizier', 'Feldwebel', 'Oberfeldwebel', 'Leutnant', 'Oberleutnant', 'Hauptmann', 'Major', 'Oberstleutnant', 'Oberst', 'Brigadegeneral'];

export function xpForRank(rank: number): number {
  const r = rank - 1;
  return Math.round(600 * r * (1 + r * 0.15));
}
export function rankFromXp(xp: number): number {
  let r = 1;
  while (r < 60 && xp >= xpForRank(r + 1)) r++;
  return r;
}
export function rankTitle(rank: number): string {
  return TITLES[Math.min(TITLES.length - 1, Math.floor((rank - 1) / 2))];
}
export function isUnlocked(u: Unlockable, rank: number, bestWave: number): boolean {
  return rank >= (u.rank ?? 0) && bestWave >= (u.wave ?? 0);
}

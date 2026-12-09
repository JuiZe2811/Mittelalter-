import { Save } from './SaveSystem';
import { rankFromXp, xpForRank, rankTitle, WEAPON_SKINS, GLOVES, SLEEVES, OPTICS, ARENAS, isUnlocked, type Unlockable } from './Unlocks';
import type { WeaponId } from '../weapons/WeaponDefs';

export interface KillInfo {
  weapon: WeaponId;
  headshot: boolean;
  dist: number;
  base: number;
  barrel: boolean;
  type: string;
}

export interface ChallengeDef {
  id: string;
  name: string;
  desc: string;
  target: number;
  xp: number;
}

export interface ChallengeState { def: ChallengeDef; progress: number; done: boolean }

const POOL: ChallengeDef[] = [
  { id: 'head', name: 'Präzisionsarbeit', desc: '8 Kopfschüsse', target: 8, xp: 260 },
  { id: 'sg', name: 'Nahkampfspezialist', desc: '6 Kills mit der Pumpgun', target: 6, xp: 240 },
  { id: 'far', name: 'Weitschuss', desc: 'Ein Kill aus über 60 m', target: 1, xp: 280 },
  { id: 'barrel', name: 'Kettenreaktion', desc: '3 Kills durch explosive Fässer', target: 3, xp: 300 },
  { id: 'clean', name: 'Unantastbar', desc: 'Eine Welle ohne Treffer überstehen', target: 1, xp: 320 },
  { id: 'multi', name: 'Serienkiller', desc: 'Einen Dreifach-Kill erzielen', target: 1, xp: 300 },
  { id: 'sr', name: 'Scharfschütze', desc: '5 Kills mit dem Scharfschützengewehr', target: 5, xp: 250 },
  { id: 'wave', name: 'Durchhalten', desc: 'Welle 6 erreichen', target: 6, xp: 350 },
  { id: 'heavy', name: 'Schwergewicht', desc: '2 Schwere Schützen ausschalten', target: 2, xp: 330 },
  { id: 'ar', name: 'Feuerstoß', desc: '25 Kills mit dem Karabiner', target: 25, xp: 280 },
];

export interface RunSummary {
  score: number; kills: number; headshots: number; wave: number; time: number;
  accuracy: number; maxCombo: number; multiKills: number; longestKill: number; xpGained: number;
  rankBefore: number; rankAfter: number; newBest: boolean; newBestWave: boolean;
  unlocked: Unlockable[];
  challenges: ChallengeState[];
  damage: number;
  weaponKills: Record<string, number>;
}

/** Punkte, Combo, Multi-Kills, Aufgaben und Erfahrung eines Durchlaufs. */
export class Run {
  score = 0; kills = 0; headshots = 0; combo = 0; maxCombo = 0; multiKills = 0;
  wave = 0; time = 0; longestKill = 0; damageTaken = 0; waveDamage = 0;
  weaponKills: Record<string, number> = { ar: 0, sg: 0, sr: 0 };
  challenges: ChallengeState[] = [];
  xpBonus = 0;
  private comboT = 0;
  private recent: number[] = [];
  private barrelKills = 0;
  shots = 0; hits = 0; damage = 0;

  onPoints: ((pts: number, label: string, headshot: boolean) => void) | null = null;
  onMulti: ((n: number, bonus: number) => void) | null = null;
  onCombo: ((n: number, mult: number) => void) | null = null;
  onChallenge: ((c: ChallengeState) => void) | null = null;

  constructor() { this.reset(); }

  reset(): void {
    this.score = 0; this.kills = 0; this.headshots = 0; this.combo = 0; this.maxCombo = 0; this.multiKills = 0;
    this.wave = 0; this.time = 0; this.longestKill = 0; this.damageTaken = 0; this.waveDamage = 0;
    this.weaponKills = { ar: 0, sg: 0, sr: 0 };
    this.comboT = 0; this.recent = []; this.barrelKills = 0; this.xpBonus = 0;
    this.shots = this.hits = this.damage = 0;
    // Drei zufällige Aufgaben
    const pool = POOL.slice();
    this.challenges = [];
    for (let i = 0; i < 3 && pool.length; i++) {
      const k = Math.floor(Math.random() * pool.length);
      this.challenges.push({ def: pool.splice(k, 1)[0], progress: 0, done: false });
    }
  }

  get multiplier(): number { return 1 + Math.min(this.combo, 12) * 0.1; }
  get comboTime(): number { return this.comboT; }

  update(dt: number): void {
    this.time += dt;
    if (this.comboT > 0) {
      this.comboT -= dt;
      if (this.comboT <= 0 && this.combo > 0) { this.combo = 0; this.onCombo?.(0, 1); }
    }
    const now = this.time;
    while (this.recent.length && now - this.recent[0] > 2.2) this.recent.shift();
  }

  private addProgress(id: string, n = 1): void {
    const c = this.challenges.find((x) => x.def.id === id);
    if (!c || c.done) return;
    c.progress = Math.min(c.def.target, c.progress + n);
    if (c.progress >= c.def.target) { c.done = true; this.xpBonus += c.def.xp; Save.profile.stats.challengesDone++; this.onChallenge?.(c); }
  }
  private setProgress(id: string, n: number): void {
    const c = this.challenges.find((x) => x.def.id === id);
    if (!c || c.done) return;
    c.progress = Math.min(c.def.target, Math.max(c.progress, n));
    if (c.progress >= c.def.target) { c.done = true; this.xpBonus += c.def.xp; Save.profile.stats.challengesDone++; this.onChallenge?.(c); }
  }

  addKill(k: KillInfo): number {
    this.kills++;
    this.weaponKills[k.weapon] = (this.weaponKills[k.weapon] ?? 0) + 1;
    this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo);
    this.comboT = 4.5;
    this.recent.push(this.time);
    let pts = k.base;
    let label = k.headshot ? 'KOPFSCHUSS' : 'ABGESCHOSSEN';
    if (k.headshot) { pts *= 1.5; this.headshots++; this.addProgress('head'); }
    if (k.dist > 40) { pts += Math.round((k.dist - 40) * 2.5); if (k.dist > 60) { this.addProgress('far'); label = 'WEITSCHUSS'; } }
    if (k.barrel) { pts += 60; label = 'EXPLOSION'; this.barrelKills++; this.addProgress('barrel'); }
    if (k.weapon === 'sg') this.addProgress('sg');
    if (k.weapon === 'sr') this.addProgress('sr');
    if (k.weapon === 'ar') this.addProgress('ar');
    if (k.type === 'heavy') this.addProgress('heavy');
    pts = Math.round(pts * this.multiplier);
    this.score += pts;
    this.longestKill = Math.max(this.longestKill, k.dist);
    this.onPoints?.(pts, label, k.headshot);
    this.onCombo?.(this.combo, this.multiplier);
    // Multi-Kill: mehrere Kills innerhalb von 2,2 s
    const n = this.recent.length;
    if (n >= 2) {
      this.multiKills++;
      const bonus = (n - 1) * 75 * n;
      this.score += bonus;
      this.onMulti?.(n, bonus);
      if (n >= 3) this.addProgress('multi');
    }
    return pts;
  }

  /** Spieler wurde getroffen */
  taken(amount: number): void { this.damageTaken += amount; this.waveDamage += amount; }

  waveStarted(w: number): void {
    this.wave = w; this.waveDamage = 0;
    this.setProgress('wave', w);
  }

  /** Welle abgeschlossen: Bonus berechnen */
  waveCleared(w: number): number {
    let bonus = 150 + w * 50;
    if (this.waveDamage <= 0.01) { bonus += 200; this.addProgress('clean'); }
    this.score += bonus;
    return bonus;
  }

  /** Durchlauf beenden: Statistik und Erfahrung speichern. */
  finish(shots: number, hits: number, damage: number): RunSummary {
    const prof = Save.profile, st = prof.stats;
    const rankBefore = rankFromXp(prof.xp);
    const xpGained = Math.round(this.score / 12 + this.wave * 40 + this.xpBonus);
    const newBest = this.score > st.bestScore;
    const newBestWave = this.wave > st.bestWave && this.score > 0;
    const bestWaveBefore = st.bestWave;
    st.games++; st.kills += this.kills; st.headshots += this.headshots; st.shotsFired += shots; st.shotsHit += hits;
    st.deaths++; st.bestWave = Math.max(st.bestWave, this.wave); st.bestScore = Math.max(st.bestScore, this.score);
    st.totalScore += this.score; st.playTime += this.time; st.damageDealt += damage; st.longestKill = Math.max(st.longestKill, this.longestKill);
    st.maxCombo = Math.max(st.maxCombo, this.maxCombo); st.multiKills += this.multiKills;
    for (const k of Object.keys(this.weaponKills)) st.weaponKills[k] = (st.weaponKills[k] ?? 0) + this.weaponKills[k];
    prof.xp += xpGained;
    const rankAfter = rankFromXp(prof.xp);
    Save.saveNow();
    const unlocked: Unlockable[] = [];
    for (const list of [WEAPON_SKINS, GLOVES, SLEEVES, OPTICS, ARENAS]) {
      for (const u of list) {
        if (isUnlocked(u, rankAfter, st.bestWave) && !isUnlocked(u, rankBefore, bestWaveBefore)) unlocked.push(u);
      }
    }
    return {
      score: this.score, kills: this.kills, headshots: this.headshots, wave: this.wave, time: this.time,
      accuracy: shots > 0 ? hits / shots : 0, maxCombo: this.maxCombo, multiKills: this.multiKills, longestKill: this.longestKill,
      xpGained, rankBefore, rankAfter, newBest, newBestWave, unlocked, challenges: this.challenges.map((c) => ({ ...c })), damage,
      weaponKills: { ...this.weaponKills },
    };
  }
}

export { rankFromXp, xpForRank, rankTitle };

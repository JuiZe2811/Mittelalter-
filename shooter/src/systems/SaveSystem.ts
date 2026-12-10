import type { QualitySetting } from '../game/Quality';

/** Position (Anteil des sicheren Bereichs), Größenfaktor und optionale eigene Deckkraft eines Touch-Elements */
export interface TouchButtonLayout { x: number; y: number; s: number; o?: number }

export interface Settings {
  quality: QualitySetting;
  resolutionScale: number;
  fov: number;
  sensMouse: number;
  sensTouch: number;
  /** vertikale Empfindlichkeit relativ zur horizontalen (Maus und Touch) */
  sensY: number;
  adsSens: number;
  invertY: boolean;
  aimAssist: boolean;
  masterVol: number;
  sfxVol: number;
  musicVol: number;
  haptics: boolean;
  showFps: boolean;
  touchOpacity: number;
  touchScale: number;
  leftFire: boolean;
  autoSprint: boolean;
  crouchToggle: boolean;
  adsToggle: boolean;
  screenShake: number;
  /** Wisch-Beschleunigung (0 = linear, 1 = stark) */
  touchAccel: number;
  /** Joystick: fest an einer Position oder dynamisch dort, wo der Daumen aufsetzt */
  joyMode: 'fixed' | 'dynamic';
  joySize: number;
  joySens: number;
  /** Layout spiegeln: Joystick rechts, Kamera/Feuer links */
  leftHanded: boolean;
  /** Finger auf der Feuer-Taste ziehen = gleichzeitig umsehen */
  fireDrag: boolean;
  /** Stärke von Kopfwippen (Kamera) und Waffenwippen; 0 = aus */
  headBob: number;
  weaponBob: number;
  /** schießt automatisch, solange man zielt und das Fadenkreuz auf einem Gegner liegt (nicht Scharfschütze) */
  autoFire: boolean;
  touchLayoutVer: number;
  touchLayout: Record<string, TouchButtonLayout>;
}

export interface Loadout { skin: string; gloves: string; sleeves: string; optic: string; arena: string }

export interface Stats {
  games: number;
  kills: number;
  headshots: number;
  shotsFired: number;
  shotsHit: number;
  deaths: number;
  bestWave: number;
  bestScore: number;
  totalScore: number;
  playTime: number;
  damageDealt: number;
  longestKill: number;
  maxCombo: number;
  multiKills: number;
  challengesDone: number;
  weaponKills: Record<string, number>;
}

export interface Profile { xp: number; stats: Stats; loadout: Loadout }

export interface SaveData { v: number; settings: Settings; profile: Profile }

export const DEFAULT_SETTINGS: Settings = {
  quality: 'auto', resolutionScale: 1, fov: 62, sensMouse: 1, sensTouch: 1, sensY: 1, adsSens: 0.7, invertY: false,
  aimAssist: true, masterVol: 0.8, sfxVol: 1, musicVol: 0.55, haptics: true, showFps: false,
  touchOpacity: 0.85, touchScale: 1, leftFire: false, autoSprint: true, crouchToggle: true, adsToggle: false, screenShake: 1,
  touchAccel: 0.5, joyMode: 'fixed', joySize: 1, joySens: 1, leftHanded: false, fireDrag: true, headBob: 1, weaponBob: 1,
  autoFire: false, touchLayoutVer: 3, touchLayout: {},
};

export const DEFAULT_STATS: Stats = {
  games: 0, kills: 0, headshots: 0, shotsFired: 0, shotsHit: 0, deaths: 0, bestWave: 0, bestScore: 0, totalScore: 0,
  playTime: 0, damageDealt: 0, longestKill: 0, maxCombo: 0, multiKills: 0, challengesDone: 0,
  weaponKills: { ar: 0, sg: 0, sr: 0 },
};

export const DEFAULT_LOADOUT: Loadout = { skin: 'black', gloves: 'black', sleeves: 'olive', optic: 'reddot', arena: 'dusk' };

const KEY = 'kestrel.save.v1';

function clone<T>(o: T): T { return JSON.parse(JSON.stringify(o)) as T; }

/** Spielstände: localStorage mit Fallback auf Speicher (z. B. privater Modus). */
class SaveSystemImpl {
  data: SaveData = { v: 1, settings: clone(DEFAULT_SETTINGS), profile: { xp: 0, stats: clone(DEFAULT_STATS), loadout: clone(DEFAULT_LOADOUT) } };
  private timer = 0;

  load(): SaveData {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<SaveData>;
        const st = { ...clone(DEFAULT_SETTINGS), ...(p.settings ?? {}) };
        // Neues Standard-Layout der Touch-Tasten: alte, gespeicherte Anordnung einmalig zurücksetzen
        if (st.touchLayoutVer !== DEFAULT_SETTINGS.touchLayoutVer) { st.touchLayout = {}; st.leftFire = DEFAULT_SETTINGS.leftFire; st.touchLayoutVer = DEFAULT_SETTINGS.touchLayoutVer; }
        this.data = {
          v: 1,
          settings: st,
          profile: {
            xp: p.profile?.xp ?? 0,
            stats: { ...clone(DEFAULT_STATS), ...(p.profile?.stats ?? {}), weaponKills: { ...DEFAULT_STATS.weaponKills, ...(p.profile?.stats?.weaponKills ?? {}) } },
            loadout: { ...clone(DEFAULT_LOADOUT), ...(p.profile?.loadout ?? {}) },
          },
        };
      }
    } catch { /* beschädigt → Standardwerte */ }
    return this.data;
  }

  get settings(): Settings { return this.data.settings; }
  get profile(): Profile { return this.data.profile; }

  /** verzögertes Speichern (bündelt schnelle Änderungen, z. B. Slider) */
  save(): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.saveNow(), 250);
  }

  saveNow(): void {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* Speicher voll / gesperrt */ }
  }

  resetProgress(): void {
    this.data.profile = { xp: 0, stats: clone(DEFAULT_STATS), loadout: clone(DEFAULT_LOADOUT) };
    this.saveNow();
  }
}

export const Save = new SaveSystemImpl();

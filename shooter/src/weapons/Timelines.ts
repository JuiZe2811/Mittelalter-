import type { WeaponId } from './WeaponDefs';

/** Kanäle einer Waffenanimation. Positionen in Metern, Winkel in Radiant (Waffen-Offset in Kamera-Raum). */
export type Chan =
  | 'wx' | 'wy' | 'wz' | 'wrx' | 'wry' | 'wrz'
  | 'lh' | 'rh' | 'mag' | 'hm' | 'charge' | 'pump' | 'bolt' | 'handle' | 'magY' | 'lhCurl' | 'trig';

export type Key = { t: number } & Partial<Record<Chan, number>>;
export interface Timeline { keys: Key[]; events: [number, string][] }

/** Diskrete Kanäle schalten sprunghaft, alle anderen werden weich interpoliert. */
const STEPPED: ReadonlySet<Chan> = new Set<Chan>(['mag', 'hm']);

const smooth = (x: number): number => x * x * (3 - 2 * x);

export class TimelinePlayer {
  private tracks = new Map<Chan, [number, number][]>();
  constructor(readonly tl: Timeline) {
    for (const k of tl.keys) {
      for (const c of Object.keys(k) as (Chan | 't')[]) {
        if (c === 't') continue;
        let a = this.tracks.get(c);
        if (!a) { a = []; this.tracks.set(c, a); }
        a.push([k.t, k[c] as number]);
      }
    }
  }
  sample(t: number, out: Partial<Record<Chan, number>>): void {
    for (const [c, arr] of this.tracks) {
      if (t <= arr[0][0]) { out[c] = arr[0][1]; continue; }
      const last = arr[arr.length - 1];
      if (t >= last[0]) { out[c] = last[1]; continue; }
      let i = 0;
      while (i < arr.length - 2 && arr[i + 1][0] <= t) i++;
      const [t0, v0] = arr[i], [t1, v1] = arr[i + 1];
      if (STEPPED.has(c)) { out[c] = v0; continue; }
      out[c] = v0 + (v1 - v0) * smooth((t - t0) / (t1 - t0));
    }
  }
}

const K = (t: number, o: Partial<Record<Chan, number>>): Key => ({ t, ...o });

/** lh-Kette (linke Hand): 0 = Vorderschaft, 1 = Magazin/Ladeöffnung, 2 = Gürteltasche, 3 = Ladegriff */
const AR_RELOAD: Timeline = {
  keys: [
    K(0, { wx: 0, wy: 0, wz: 0, wrx: 0, wry: 0, wrz: 0, lh: 0, rh: 0, mag: 1, hm: 0, charge: 0, magY: 0, lhCurl: 0.75 }),
    K(0.1, { wy: -0.01, wrz: -0.22, wrx: 0.06, wry: 0.05, lh: 1, lhCurl: 0.7 }),
    K(0.22, { lh: 1, lhCurl: 0.5, magY: 0 }),
    K(0.3, { mag: 0, hm: 1, lh: 1.15, magY: -0.02 }),
    K(0.4, { lh: 2, lhCurl: 0.35, wrz: -0.28 }),
    K(0.44, { hm: 0 }),
    K(0.52, { lh: 2, lhCurl: 0.45 }),
    K(0.54, { hm: 1 }),
    K(0.66, { lh: 1.08, lhCurl: 0.5, wrz: -0.22 }),
    K(0.74, { lh: 1, magY: 0.0, hm: 1 }),
    K(0.78, { mag: 1, hm: 0, magY: 0, wz: 0.025, wrx: 0.1 }),
    K(0.86, { lh: 0.6, wz: 0, wrx: 0.04, lhCurl: 0.6 }),
    K(0.96, { lh: 0, wrz: 0, wrx: 0, wry: 0, wy: 0, lhCurl: 0.75 }),
    K(1, { lh: 0 }),
  ],
  events: [[0.28, 'magOut'], [0.41, 'pouch'], [0.76, 'magIn'], [0.98, 'done']],
};

const AR_RELOAD_EMPTY: Timeline = {
  keys: [
    K(0, { wx: 0, wy: 0, wz: 0, wrx: 0, wry: 0, wrz: 0, lh: 0, rh: 0, mag: 1, hm: 0, charge: 0, magY: 0, lhCurl: 0.75 }),
    K(0.08, { wy: -0.01, wrz: -0.22, wrx: 0.06, wry: 0.05, lh: 1, lhCurl: 0.7 }),
    K(0.17, { lh: 1, lhCurl: 0.5 }),
    K(0.22, { mag: 0, hm: 1, lh: 1.15, magY: -0.02 }),
    K(0.31, { lh: 2, lhCurl: 0.35, wrz: -0.28 }),
    K(0.34, { hm: 0 }),
    K(0.42, { lh: 2, lhCurl: 0.45 }),
    K(0.44, { hm: 1 }),
    K(0.55, { lh: 1.08, lhCurl: 0.5, wrz: -0.22 }),
    K(0.61, { lh: 1, hm: 1 }),
    K(0.65, { mag: 1, hm: 0, wz: 0.025, wrx: 0.1 }),
    K(0.72, { lh: 3, wz: 0, wrx: 0.0, wrz: -0.1, lhCurl: 0.45, charge: 0 }),
    K(0.78, { charge: 0.04, wrz: -0.1 }),
    K(0.84, { charge: 0, wz: 0.02 }),
    K(0.93, { lh: 0, wz: 0, wrz: 0, wry: 0, wy: 0, lhCurl: 0.75 }),
    K(1, { lh: 0 }),
  ],
  events: [[0.2, 'magOut'], [0.32, 'pouch'], [0.64, 'magIn'], [0.75, 'charge'], [0.84, 'chargeRelease'], [0.99, 'done']],
};

const SG_START: Timeline = {
  keys: [
    K(0, { wx: 0, wy: 0, wz: 0, wrx: 0, wry: 0, wrz: 0, lh: 0, rh: 0, hm: 0, pump: 0, lhCurl: 0.7 }),
    K(0.6, { wrz: 0.32, wrx: 0.1, wry: -0.08, wy: -0.015, lh: 0, lhCurl: 0.6 }),
    K(1, { wrz: 0.34, wrx: 0.1, wry: -0.08, wy: -0.015 }),
  ],
  events: [],
};

/** Eine einzelne Patrone laden. lh: 2 = Tasche, 1 = Ladeöffnung */
const SG_SHELL: Timeline = {
  keys: [
    K(0, { wrz: 0.34, wrx: 0.1, wry: -0.08, wy: -0.015, lh: 2, hm: 0, lhCurl: 0.3 }),
    K(0.08, { lh: 2, lhCurl: 0.5 }),
    K(0.1, { hm: 1 }),
    K(0.46, { lh: 1.0, lhCurl: 0.55, hm: 1 }),
    K(0.62, { lh: 1.0, hm: 1, lhCurl: 0.45, wx: 0, wz: 0 }),
    K(0.68, { hm: 0, wz: 0.012, lhCurl: 0.3 }),
    K(0.78, { lh: 1.5, wz: 0 }),
    K(1, { lh: 2, lhCurl: 0.3 }),
  ],
  events: [[0.64, 'shellIn']],
};

const SG_END: Timeline = {
  keys: [
    K(0, { wrz: 0.34, wrx: 0.1, wry: -0.08, wy: -0.015, lh: 2, hm: 0, pump: 0 }),
    K(0.25, { wrz: 0.1, wrx: 0.04, wry: -0.03, lh: 0, wy: 0 }),
    K(0.45, { lh: 0, pump: 0.075, wz: 0.02, lhCurl: 0.7 }),
    K(0.7, { pump: 0, wz: -0.01 }),
    K(1, { wrz: 0, wrx: 0, wry: 0, wy: 0, wz: 0, lh: 0 }),
  ],
  events: [[0.45, 'pumpBack'], [0.7, 'pumpFwd']],
};

const SG_PUMP: Timeline = {
  keys: [
    K(0, { pump: 0, lh: 0, wz: 0 }),
    K(0.12, { pump: 0.0, lh: 0, wz: 0 }),
    K(0.4, { pump: 0.085, wz: 0.012, lhCurl: 0.8 }),
    K(0.62, { pump: 0.085 }),
    K(0.9, { pump: 0, wz: 0 }),
    K(1, { pump: 0 }),
  ],
  events: [[0.4, 'pumpBack'], [0.88, 'pumpFwd']],
};

const SR_BOLT: Timeline = {
  keys: [
    K(0, { rh: 0, handle: 0, bolt: 0, wrz: 0 }),
    K(0.12, { rh: 1, handle: 0, wrz: 0.05 }),
    K(0.26, { rh: 1, handle: 1.25, bolt: 0, wrz: 0.07 }),
    K(0.46, { rh: 1, handle: 1.25, bolt: 0.075, wrz: 0.06 }),
    K(0.58, { rh: 1, handle: 1.25, bolt: 0.075 }),
    K(0.76, { rh: 1, handle: 1.25, bolt: 0 }),
    K(0.88, { rh: 1, handle: 0, bolt: 0, wrz: 0.02 }),
    K(1, { rh: 0, wrz: 0 }),
  ],
  events: [[0.26, 'boltUp'], [0.46, 'boltBack'], [0.76, 'boltFwd'], [0.88, 'boltDown']],
};

const SR_RELOAD: Timeline = {
  keys: [
    K(0, { wx: 0, wy: 0, wz: 0, wrx: 0, wry: 0, wrz: 0, lh: 0, rh: 0, mag: 1, hm: 0, handle: 0, bolt: 0, lhCurl: 0.7 }),
    K(0.1, { wrz: -0.2, wrx: 0.05, wy: -0.01, lh: 1, lhCurl: 0.5 }),
    K(0.2, { lh: 1, mag: 1, lhCurl: 0.5 }),
    K(0.26, { mag: 0, hm: 1, lh: 1.15 }),
    K(0.38, { lh: 2, lhCurl: 0.35, hm: 1, wrz: -0.26 }),
    K(0.42, { hm: 0 }),
    K(0.52, { lh: 2, lhCurl: 0.45 }),
    K(0.54, { hm: 1 }),
    K(0.7, { lh: 1.08, wrz: -0.2, lhCurl: 0.5 }),
    K(0.76, { lh: 1, hm: 1 }),
    K(0.8, { mag: 1, hm: 0, wz: 0.02 }),
    K(0.86, { lh: 0, wz: 0, wrz: 0, wrx: 0, wy: 0, lhCurl: 0.7, rh: 0, handle: 0 }),
    K(1, { lh: 0 }),
  ],
  events: [[0.25, 'magOut'], [0.4, 'pouch'], [0.78, 'magIn'], [0.99, 'done']],
};

const DRAW: Timeline = {
  keys: [
    K(0, { wy: -0.26, wz: 0.06, wrx: -0.85, wrz: 0.25, wry: 0.2, lh: 0, rh: 0 }),
    K(0.55, { wy: -0.04, wz: 0.01, wrx: -0.15, wrz: 0.05, wry: 0.04 }),
    K(1, { wy: 0, wz: 0, wrx: 0, wrz: 0, wry: 0 }),
  ],
  events: [[0.4, 'drawClick']],
};

const HOLSTER: Timeline = {
  keys: [
    K(0, { wy: 0, wz: 0, wrx: 0, wrz: 0, wry: 0 }),
    K(1, { wy: -0.3, wz: 0.06, wrx: -0.9, wrz: 0.25, wry: 0.2 }),
  ],
  events: [],
};

const TIMELINES: Record<string, Timeline> = {
  'ar.reload': AR_RELOAD, 'ar.reloadEmpty': AR_RELOAD_EMPTY,
  'sg.shellStart': SG_START, 'sg.shell': SG_SHELL, 'sg.shellEnd': SG_END, 'sg.pump': SG_PUMP,
  'sr.bolt': SR_BOLT, 'sr.reload': SR_RELOAD, 'sr.reloadEmpty': SR_RELOAD,
  draw: DRAW, holster: HOLSTER,
};

const cache = new Map<string, TimelinePlayer>();
export function getTimeline(weapon: WeaponId, name: string): TimelinePlayer | null {
  const key = name === 'draw' || name === 'holster' ? name : `${weapon}.${name}`;
  const tl = TIMELINES[key];
  if (!tl) return null;
  let p = cache.get(key);
  if (!p) { p = new TimelinePlayer(tl); cache.set(key, p); }
  return p;
}

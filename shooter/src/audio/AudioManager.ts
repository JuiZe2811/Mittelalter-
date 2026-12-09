import type * as THREE from 'three';
import { Surf, type SurfId } from '../arena/Collision';
import type { WeaponDef, WeaponId } from '../weapons/WeaponDefs';
import type { EnemyType } from '../enemies/EnemyModel';
import { clamp, rnd } from '../core/math';

type Mode = 'menu' | 'game' | 'over';

/** Positions-Ziel für räumliche Töne: Weltposition + Hörerposition. */
interface Spat { x: number; y: number; z: number }

const NOTE = (n: number): number => 440 * Math.pow(2, (n - 69) / 12);

/**
 * Komplett synthetisierter Klang (Web Audio): Waffen, Schritte, Stimmen, Explosionen,
 * Räumlichkeit (Panner + Luftabsorption + Hall) und eine prozedurale, adaptive Musik.
 */
export class AudioManager {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfxBus!: GainNode;
  private musicBus!: GainNode;
  private sfxFilter!: BiquadFilterNode;
  private comp!: DynamicsCompressorNode;
  private verb!: ConvolverNode;
  private verbSend!: GainNode;
  private noiseBuf!: AudioBuffer;
  private vol = { master: 0.8, sfx: 1, music: 0.55 };
  private mode: Mode = 'menu';
  private paused = false;
  private voices = 0;
  private indoor = false;
  private listener: Spat = { x: 0, y: 0, z: 0 };
  private deafen = 0;
  private tinnitus: { osc: OscillatorNode; gain: GainNode } | null = null;
  // Musik
  private intensity = 0; private targetIntensity = 0;
  private nextStep = 0; private step = 0; private bar = 0;
  private musicOn = false;
  private ambient: { wind: GainNode; windF: BiquadFilterNode; drone: GainNode } | null = null;
  private ambT = 6;
  private heartT = 0;
  private lowHp = false;
  private lastStepSfx = 0;
  private lastImpact = 0;
  private lastEnemyVoice = 0;
  private listenerFwd = { x: 0, y: 0, z: -1 };

  get ready(): boolean { return !!this.ctx && this.ctx.state === 'running'; }

  /* ───────────────────────── Start / Lautstärken ───────────────────────── */
  unlock(): void {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try { this.ctx = new AC({ latencyHint: 'interactive' }); } catch { return; }
      this.build();
    }
    if (this.ctx && this.ctx.state !== 'running') void this.ctx.resume().catch(() => {});
  }

  private build(): void {
    const c = this.ctx!;
    this.master = c.createGain();
    this.comp = c.createDynamicsCompressor();
    this.comp.threshold.value = -14; this.comp.knee.value = 18; this.comp.ratio.value = 5; this.comp.attack.value = 0.004; this.comp.release.value = 0.22;
    this.master.connect(this.comp); this.comp.connect(c.destination);
    this.sfxFilter = c.createBiquadFilter(); this.sfxFilter.type = 'lowpass'; this.sfxFilter.frequency.value = 20000; this.sfxFilter.Q.value = 0.4;
    this.sfxBus = c.createGain();
    this.sfxBus.connect(this.sfxFilter); this.sfxFilter.connect(this.master);
    this.musicBus = c.createGain(); this.musicBus.connect(this.master);
    // Rauschpuffer
    const len = c.sampleRate * 2;
    this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // Hall
    this.verb = c.createConvolver();
    this.verb.buffer = this.makeImpulse(1.9, 2.6);
    this.verbSend = c.createGain(); this.verbSend.gain.value = 1;
    const vr = c.createGain(); vr.gain.value = 0.55;
    this.verbSend.connect(this.verb); this.verb.connect(vr); vr.connect(this.sfxFilter);
    this.applyVolumes();
    // Ambiente
    this.buildAmbient();
    this.nextStep = c.currentTime + 0.1;
  }

  private makeImpulse(sec: number, decay: number): AudioBuffer {
    const c = this.ctx!;
    const n = Math.floor(c.sampleRate * sec);
    const b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n;
        const env = Math.pow(1 - t, decay) * (i < 400 ? i / 400 : 1);
        lp += (Math.random() * 2 - 1 - lp) * (0.25 + 0.5 * (1 - t));
        d[i] = lp * env;
      }
    }
    return b;
  }

  setVolumes(master: number, sfx: number, music: number): void {
    this.vol.master = master; this.vol.sfx = sfx; this.vol.music = music;
    this.applyVolumes();
  }
  private applyVolumes(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.vol.master, t, 0.05);
    this.sfxBus.gain.setTargetAtTime(this.vol.sfx * (this.paused ? 0.15 : 1), t, 0.08);
    this.musicBus.gain.setTargetAtTime(this.vol.music * (this.paused ? 0.35 : 1) * 0.7, t, 0.15);
  }

  setPaused(p: boolean): void {
    this.paused = p;
    this.applyVolumes();
    if (this.ctx) this.sfxFilter.frequency.setTargetAtTime(p ? 900 : 20000, this.ctx.currentTime, 0.1);
  }

  setMode(m: Mode): void {
    this.mode = m;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (this.ambient) {
      this.ambient.wind.gain.setTargetAtTime(m === 'over' ? 0.03 : m === 'menu' ? 0.09 : 0.06, t, 1);
      this.ambient.drone.gain.setTargetAtTime(m === 'game' ? 0.05 : m === 'menu' ? 0.035 : 0.05, t, 1.5);
    }
    this.step = 0; this.bar = 0; this.nextStep = t + 0.15;
  }

  setIndoor(b: boolean): void {
    if (b === this.indoor) return;
    this.indoor = b;
    if (this.ctx) this.verbSend.gain.setTargetAtTime(b ? 1.6 : 0.8, this.ctx.currentTime, 0.2);
  }

  setIntensity(alive: number, hpFrac: number, calm: boolean): void {
    this.targetIntensity = calm ? 0.05 : clamp(alive / 5, 0, 1) * 0.85 + (hpFrac < 0.4 ? 0.15 : 0);
    this.lowHp = hpFrac < 0.32 && hpFrac > 0;
  }

  /* ───────────────────────── Grundbausteine ───────────────────────── */
  /** Spatialisierte Ausgabe: gibt den Knoten zurück, in den eine Quelle schreiben soll. */
  private out(pos: Spat | null, cam: Spat | null, prio = 1, wet = 0.35): AudioNode | null {
    const c = this.ctx;
    if (!c || c.state !== 'running') return null;
    if (this.voices > 46 && prio < 2) return null;
    if (!pos || !cam) {
      const g = c.createGain(); g.connect(this.sfxBus);
      if (wet > 0) { const s = c.createGain(); s.gain.value = wet * (this.indoor ? 1.5 : 0.8); g.connect(s); s.connect(this.verbSend); }
      return g;
    }
    const dx = pos.x - cam.x, dy = pos.y - cam.y, dz = pos.z - cam.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist > 220) return null;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = clamp(18000 / (1 + dist / 12), 700, 18000);
    const p = c.createPanner();
    p.panningModel = 'equalpower'; p.distanceModel = 'inverse'; p.refDistance = 5; p.maxDistance = 220; p.rolloffFactor = 1.15;
    p.positionX.value = pos.x; p.positionY.value = pos.y; p.positionZ.value = pos.z;
    f.connect(p); p.connect(this.sfxBus);
    if (wet > 0) {
      const s = c.createGain(); s.gain.value = wet * clamp(0.5 + dist / 40, 0.5, 1.8) * (this.indoor ? 1.4 : 0.8);
      p.connect(s); s.connect(this.verbSend);
    }
    return f;
  }

  private track(src: AudioScheduledSourceNode): void {
    this.voices++;
    src.addEventListener('ended', () => { this.voices--; });
  }

  /** Rauschstoß mit Filter und Hüllkurve. */
  private noise(dest: AudioNode, t: number, dur: number, type: BiquadFilterType, f0: number, f1: number, q: number, gain: number, attack = 0.002): void {
    const c = this.ctx!;
    const src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const off = Math.random() * 1.5;
    const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(dest);
    src.start(t, off); src.stop(t + dur + 0.02);
    this.track(src);
  }

  /** Ton mit Frequenzverlauf. */
  private tone(dest: AudioNode, t: number, dur: number, type: OscillatorType, f0: number, f1: number, gain: number, attack = 0.003): void {
    const c = this.ctx!;
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
    this.track(o);
  }

  private now(): number { return this.ctx!.currentTime; }

  /* ───────────────────────── Waffen ───────────────────────── */
  shot(id: WeaponId, def: WeaponDef, indoor: boolean): void {
    const o = this.out(null, null, 3, indoor ? 0.9 : 0.55);
    if (!o) return;
    const t = this.now();
    const j = rnd(0.94, 1.06);
    if (id === 'ar') {
      this.noise(o, t, 0.035, 'highpass', 2600 * j, 5000, 0.7, 0.55, 0.0005);
      this.noise(o, t, 0.14, 'lowpass', 2600 * j, 380, 0.8, 0.8);
      this.tone(o, t, 0.1, 'sine', 170 * j, 52, 0.85);
      this.noise(o, t + 0.01, 0.34, 'bandpass', 900, 220, 0.5, 0.25, 0.02);
    } else if (id === 'sg') {
      this.noise(o, t, 0.05, 'highpass', 1800, 4200, 0.6, 0.6, 0.0005);
      this.noise(o, t, 0.33, 'lowpass', 2000 * j, 170, 0.7, 1.0);
      this.tone(o, t, 0.24, 'sine', 120 * j, 34, 1.1);
      this.noise(o, t + 0.02, 0.6, 'bandpass', 600, 140, 0.4, 0.3, 0.03);
    } else {
      this.noise(o, t, 0.03, 'highpass', 3500, 7000, 0.7, 0.7, 0.0004);
      this.noise(o, t, 0.28, 'lowpass', 3200 * j, 260, 0.8, 1.0);
      this.tone(o, t, 0.2, 'sine', 150 * j, 38, 1.15);
      this.noise(o, t + 0.03, 0.9, 'bandpass', 700, 120, 0.45, 0.35, 0.04);
    }
    void def;
  }

  dryFire(): void {
    const o = this.out(null, null, 2, 0.1);
    if (!o) return;
    const t = this.now();
    this.noise(o, t, 0.02, 'bandpass', 3200, 2400, 3, 0.35, 0.0005);
    this.tone(o, t, 0.03, 'square', 900, 500, 0.06);
  }

  weaponEvent(name: string, id: WeaponId): void {
    const o = this.out(null, null, 2, 0.15);
    if (!o) return;
    const t = this.now();
    switch (name) {
      case 'magOut': this.noise(o, t, 0.05, 'bandpass', 1500, 900, 2, 0.4); this.tone(o, t, 0.06, 'triangle', 240, 140, 0.25); break;
      case 'magIn': this.tone(o, t, 0.07, 'triangle', 190, 90, 0.5); this.noise(o, t, 0.04, 'bandpass', 2400, 1600, 3, 0.45); this.noise(o, t + 0.06, 0.03, 'bandpass', 3000, 2200, 4, 0.3); break;
      case 'pouch': this.noise(o, t, 0.13, 'bandpass', 700, 1100, 0.8, 0.12, 0.03); break;
      case 'charge': this.noise(o, t, 0.1, 'bandpass', 2000, 4200, 2.5, 0.35, 0.01); this.tone(o, t, 0.05, 'square', 1100, 600, 0.05); break;
      case 'chargeRelease': this.noise(o, t, 0.03, 'bandpass', 3400, 2600, 4, 0.55); this.tone(o, t, 0.05, 'triangle', 320, 160, 0.4); break;
      case 'shellIn': this.tone(o, t, 0.05, 'triangle', 600, 300, 0.2); this.noise(o, t, 0.03, 'bandpass', 2800, 2000, 4, 0.3); break;
      case 'pumpBack': this.noise(o, t, 0.07, 'bandpass', 1400, 700, 2, 0.55); this.tone(o, t, 0.09, 'triangle', 200, 100, 0.45); break;
      case 'pumpFwd': this.tone(o, t, 0.08, 'triangle', 180, 80, 0.6); this.noise(o, t, 0.05, 'bandpass', 2000, 1200, 3, 0.55); break;
      case 'boltUp': this.noise(o, t, 0.04, 'bandpass', 2600, 1800, 4, 0.4); break;
      case 'boltBack': this.noise(o, t, 0.08, 'bandpass', 1800, 900, 2, 0.5); this.tone(o, t, 0.08, 'triangle', 260, 120, 0.4); break;
      case 'boltFwd': this.tone(o, t, 0.07, 'triangle', 220, 90, 0.55); this.noise(o, t, 0.04, 'bandpass', 2400, 1400, 3, 0.5); break;
      case 'boltDown': this.noise(o, t, 0.04, 'bandpass', 3000, 2000, 5, 0.45); break;
      case 'drawClick': this.noise(o, t, 0.05, 'bandpass', 1800, 1000, 2, 0.3); this.tone(o, t, 0.05, 'triangle', 280, 140, 0.3); break;
      default: break;
    }
    void id;
  }

  switchWeapon(id: WeaponId): void {
    const o = this.out(null, null, 2, 0.1);
    if (!o) return;
    this.noise(o, this.now(), 0.16, 'bandpass', 800, 500, 0.7, 0.2, 0.02);
    void id;
  }

  hitMarker(head: boolean, killed: boolean): void {
    const o = this.out(null, null, 3, 0);
    if (!o) return;
    const t = this.now();
    if (killed) { this.tone(o, t, 0.12, 'sine', head ? 1500 : 1100, head ? 1100 : 800, 0.22); this.tone(o, t + 0.04, 0.12, 'sine', head ? 2200 : 1700, 1200, 0.14); this.tone(o, t, 0.18, 'sine', 120, 60, 0.35); }
    else this.tone(o, t, head ? 0.07 : 0.045, 'sine', head ? 2300 : 1700, head ? 2000 : 1400, head ? 0.2 : 0.14);
  }

  impact(surf: SurfId, x: number, y: number, z: number, cam: THREE.Vector3): void {
    const now = performance.now();
    if (now - this.lastImpact < 28) return;
    this.lastImpact = now;
    const o = this.out({ x, y, z }, cam, 1, 0.25);
    if (!o) return;
    const t = this.now();
    switch (surf) {
      case Surf.Metal: this.noise(o, t, 0.05, 'bandpass', 3400, 2400, 5, 0.55); this.tone(o, t, 0.28, 'sine', rnd(1700, 2500), rnd(1500, 2100), 0.16); break;
      case Surf.Wood: this.noise(o, t, 0.09, 'lowpass', 1600, 400, 1, 0.65); this.tone(o, t, 0.09, 'triangle', 180, 90, 0.4); break;
      case Surf.Glass: for (let i = 0; i < 4; i++) this.tone(o, t + i * 0.015, 0.2, 'sine', rnd(3000, 6500), rnd(2500, 5000), 0.1); break;
      case Surf.Flesh: this.noise(o, t, 0.08, 'lowpass', 900, 250, 1, 0.65); this.tone(o, t, 0.09, 'sine', 110, 60, 0.5); break;
      case Surf.Dirt: case Surf.Sand: this.noise(o, t, 0.12, 'lowpass', 1200, 300, 0.7, 0.5); break;
      default: this.noise(o, t, 0.06, 'bandpass', 2400, 1400, 2, 0.6); this.noise(o, t, 0.1, 'lowpass', 1400, 300, 0.7, 0.4); this.tone(o, t, 0.05, 'sine', 400, 200, 0.2); break;
    }
    // Querschläger-Pfeifen (selten)
    if (surf === Surf.Concrete || surf === Surf.Metal) {
      if (Math.random() < 0.12) this.tone(o, t + 0.02, 0.3, 'sine', rnd(2600, 3600), rnd(900, 1500), 0.05);
    }
  }

  /* ───────────────────────── Gegner ───────────────────────── */
  enemyShot(type: EnemyType, origin: THREE.Vector3, dist: number, cam: THREE.Vector3): void {
    const o = this.out({ x: origin.x, y: origin.y, z: origin.z }, cam, 1, 0.5);
    if (!o) return;
    const t = this.now();
    const j = rnd(0.92, 1.08);
    const near = clamp(1 - dist / 80, 0.25, 1);
    if (type === 'heavy') {
      this.noise(o, t, 0.2, 'lowpass', 2200 * j, 220, 0.8, 0.9 * near); this.tone(o, t, 0.16, 'sine', 130 * j, 42, 0.9 * near);
    } else if (type === 'tactical') {
      this.noise(o, t, 0.03, 'highpass', 3200, 6000, 0.7, 0.4 * near, 0.0005); this.noise(o, t, 0.1, 'lowpass', 3000 * j, 420, 0.8, 0.6 * near); this.tone(o, t, 0.07, 'sine', 210 * j, 70, 0.55 * near);
    } else {
      this.noise(o, t, 0.035, 'highpass', 2400, 4800, 0.7, 0.45 * near, 0.0005); this.noise(o, t, 0.13, 'lowpass', 2400 * j, 340, 0.8, 0.7 * near); this.tone(o, t, 0.09, 'sine', 160 * j, 50, 0.7 * near);
    }
  }

  enemyReload(pos: THREE.Vector3, cam: THREE.Vector3): void {
    const o = this.out({ x: pos.x, y: pos.y + 1, z: pos.z }, cam, 1, 0.2);
    if (!o) return;
    const t = this.now();
    this.noise(o, t, 0.05, 'bandpass', 1500, 900, 2, 0.4); this.tone(o, t + 0.5, 0.07, 'triangle', 200, 90, 0.45); this.noise(o, t + 0.9, 0.04, 'bandpass', 2400, 1600, 3, 0.4);
  }

  whiz(x: number, y: number, z: number): void {
    if (!this.ctx) return;
    const o = this.out({ x, y, z }, this.listener, 2, 0.1);
    if (!o) return;
    const t = this.now();
    this.noise(o, t, 0.2, 'bandpass', 4200, 1100, 4, 0.5, 0.01);
    this.noise(o, t, 0.04, 'highpass', 3000, 6000, 0.7, 0.2, 0.001);
  }

  /** Stimmen: Sägezahn-Quelle durch zwei Formantfilter (Vokalfärbung). */
  private voice(pos: THREE.Vector3, cam: THREE.Vector3, base: number, vowel: [number, number], dur: number, contour: number, gain: number, breath = 0.2): void {
    const c = this.ctx;
    if (!c) return;
    const now = performance.now();
    if (now - this.lastEnemyVoice < 140) return;
    this.lastEnemyVoice = now;
    const o = this.out({ x: pos.x, y: pos.y + 1.6, z: pos.z }, cam, 1, 0.3);
    if (!o) return;
    const t = c.currentTime;
    const osc = c.createOscillator(); osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(base * 1.05, t); osc.frequency.linearRampToValueAtTime(base * contour, t + dur);
    const vib = c.createOscillator(); vib.frequency.value = 5.5; const vg = c.createGain(); vg.gain.value = base * 0.02; vib.connect(vg); vg.connect(osc.frequency);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.04); g.gain.setValueAtTime(gain, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const f of vowel) {
      const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 6;
      const bg = c.createGain(); bg.gain.value = f < 900 ? 1.0 : 0.5;
      osc.connect(b); b.connect(bg); bg.connect(g);
    }
    g.connect(o);
    osc.start(t); osc.stop(t + dur + 0.05); vib.start(t); vib.stop(t + dur + 0.05);
    this.track(osc);
    this.noise(o, t, dur, 'bandpass', 2400, 1800, 0.8, gain * breath, 0.03);
  }

  enemySpot(type: EnemyType, pos: THREE.Vector3, cam: THREE.Vector3): void {
    const base = type === 'heavy' ? 88 : type === 'tactical' ? 128 : 112;
    this.voice(pos, cam, base * rnd(0.93, 1.07), Math.random() < 0.5 ? [700, 1220] : [570, 840], 0.38, 1.25, 0.2);
  }

  enemyDeath(type: EnemyType, pos: THREE.Vector3, head: boolean, cam: THREE.Vector3): void {
    const base = type === 'heavy' ? 80 : type === 'tactical' ? 120 : 104;
    if (head) { const o = this.out({ x: pos.x, y: pos.y + 1.5, z: pos.z }, cam, 1, 0.2); if (o) this.noise(o, this.now(), 0.1, 'lowpass', 900, 200, 1, 0.5); return; }
    this.voice(pos, cam, base * rnd(0.95, 1.05), [500, 900], 0.6, 0.55, 0.22, 0.35);
  }

  glass(x: number, y: number, z: number, cam: THREE.Vector3): void {
    const o = this.out({ x, y, z }, cam, 2, 0.4);
    if (!o) return;
    const t = this.now();
    this.noise(o, t, 0.5, 'highpass', 3000, 7000, 0.7, 0.6, 0.002);
    for (let i = 0; i < 9; i++) this.tone(o, t + Math.random() * 0.35, 0.18, 'sine', rnd(2800, 7000), rnd(2200, 5000), rnd(0.04, 0.1));
  }

  explosion(x: number, y: number, z: number, r: number, cam: THREE.Vector3): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const o = this.out({ x, y, z }, cam, 3, 1.1);
    if (!o) return;
    const t = c.currentTime;
    this.tone(o, t, 1.1, 'sine', 90, 24, 1.8);
    this.noise(o, t, 0.1, 'highpass', 1500, 4000, 0.7, 0.9, 0.0005);
    this.noise(o, t, 1.8, 'lowpass', 1800, 90, 0.8, 1.6, 0.005);
    this.noise(o, t + 0.1, 1.4, 'bandpass', 500, 120, 0.5, 0.5, 0.05);
    for (let i = 0; i < 6; i++) this.noise(o, t + 0.25 + Math.random() * 0.9, 0.2, 'bandpass', rnd(900, 2800), 500, 3, rnd(0.1, 0.25));
    // Nahe Explosion: Gehör dämpfen + Tinnitus
    const d = Math.hypot(x - cam.x, y - cam.y, z - cam.z);
    if (d < r * 3.2) this.startDeafen(clamp(1 - d / (r * 3.2), 0.2, 1));
  }

  private startDeafen(k: number): void {
    const c = this.ctx;
    if (!c) return;
    this.deafen = Math.max(this.deafen, 2.6 * k + 0.6);
    const t = c.currentTime;
    this.sfxFilter.frequency.cancelScheduledValues(t);
    this.sfxFilter.frequency.setValueAtTime(this.paused ? 900 : 700, t);
    if (!this.tinnitus) {
      const osc = c.createOscillator(); osc.type = 'sine'; osc.frequency.value = 5800;
      const g = c.createGain(); g.gain.value = 0;
      osc.connect(g); g.connect(this.sfxBus); osc.start();
      this.tinnitus = { osc, gain: g };
    }
    this.tinnitus.gain.gain.cancelScheduledValues(t);
    this.tinnitus.gain.gain.setValueAtTime(0.05 * k, t);
    this.tinnitus.gain.gain.exponentialRampToValueAtTime(0.0005, t + 3.2 * k + 0.8);
  }

  casing(kind: string, x: number, y: number, z: number, cam: THREE.Vector3): void {
    const o = this.out({ x, y, z }, cam, 0, 0.1);
    if (!o) return;
    const t = this.now();
    if (kind === 'shell') { this.tone(o, t, 0.1, 'triangle', rnd(700, 900), rnd(400, 500), 0.12); this.noise(o, t, 0.04, 'bandpass', 2400, 1500, 3, 0.1); }
    else this.tone(o, t, 0.12, 'sine', rnd(4200, 5600), rnd(3800, 4800), 0.07);
  }

  /* ───────────────────────── Spieler ───────────────────────── */
  footstep(surf: SurfId, sprint: boolean, crouch: boolean): void {
    const o = this.out(null, null, 1, 0.1);
    if (!o) return;
    const t = this.now();
    const v = (crouch ? 0.4 : sprint ? 1 : 0.7) * rnd(0.85, 1.1);
    switch (surf) {
      case Surf.Metal: this.noise(o, t, 0.07, 'bandpass', 1200, 700, 2, 0.35 * v); this.tone(o, t, 0.2, 'sine', rnd(420, 520), 380, 0.07 * v); break;
      case Surf.Wood: this.noise(o, t, 0.07, 'lowpass', 900, 300, 1, 0.4 * v); this.tone(o, t, 0.08, 'triangle', 150, 90, 0.3 * v); break;
      case Surf.Dirt: case Surf.Sand: this.noise(o, t, 0.11, 'lowpass', 1100, 350, 0.7, 0.35 * v, 0.01); break;
      case Surf.Glass: this.noise(o, t, 0.1, 'highpass', 2500, 5000, 0.7, 0.2 * v); this.noise(o, t, 0.07, 'lowpass', 900, 300, 1, 0.3 * v); break;
      default: this.noise(o, t, 0.06, 'bandpass', 600, 280, 1.2, 0.5 * v, 0.003); this.tone(o, t, 0.06, 'sine', 90, 55, 0.3 * v); break;
    }
    this.lastStepSfx = t;
  }

  land(speed: number, surf: SurfId): void {
    const o = this.out(null, null, 2, 0.15);
    if (!o) return;
    const t = this.now();
    const v = clamp(speed / 8, 0.3, 1.2);
    this.noise(o, t, 0.12, 'lowpass', 900, 200, 1, 0.7 * v); this.tone(o, t, 0.14, 'sine', 100, 45, 0.7 * v);
    if (surf === Surf.Metal) this.tone(o, t, 0.25, 'sine', 460, 380, 0.1 * v);
  }

  jump(): void { const o = this.out(null, null, 0, 0); if (o) this.noise(o, this.now(), 0.1, 'bandpass', 500, 700, 0.8, 0.12, 0.02); }

  hurt(amount: number, low: boolean): void {
    const o = this.out(null, null, 3, 0.3);
    if (!o) return;
    const t = this.now();
    const k = clamp(amount / 12, 0.4, 1.4);
    this.noise(o, t, 0.1, 'lowpass', 1000, 220, 1, 0.8 * k); this.tone(o, t, 0.16, 'sine', 95, 45, 0.9 * k);
    if (low) this.noise(o, t + 0.02, 0.4, 'bandpass', 500, 300, 0.6, 0.15, 0.05);
  }

  death(): void {
    const c = this.ctx;
    if (!c) return;
    const o = this.out(null, null, 3, 1);
    if (!o) return;
    const t = c.currentTime;
    this.tone(o, t, 1.6, 'sine', 80, 24, 1.0); this.noise(o, t, 1.2, 'lowpass', 1200, 80, 0.8, 0.6);
    this.sfxFilter.frequency.cancelScheduledValues(t); this.sfxFilter.frequency.setValueAtTime(1200, t); this.sfxFilter.frequency.exponentialRampToValueAtTime(380, t + 2.2);
  }

  heal(): void { const o = this.out(null, null, 2, 0.2); if (!o) return; const t = this.now(); this.tone(o, t, 0.3, 'sine', 660, 660, 0.12); this.tone(o, t + 0.09, 0.4, 'sine', 880, 880, 0.12); }

  pickup(kind: 'health' | 'ammo'): void {
    const o = this.out(null, null, 2, 0.2);
    if (!o) return;
    const t = this.now();
    if (kind === 'health') { this.tone(o, t, 0.35, 'sine', 523, 523, 0.14); this.tone(o, t + 0.08, 0.35, 'sine', 659, 659, 0.14); this.tone(o, t + 0.16, 0.5, 'sine', 784, 784, 0.14); }
    else { this.noise(o, t, 0.05, 'bandpass', 2000, 1200, 3, 0.5); this.tone(o, t + 0.06, 0.07, 'triangle', 240, 110, 0.5); this.noise(o, t + 0.11, 0.04, 'bandpass', 2800, 2000, 4, 0.45); this.tone(o, t + 0.15, 0.25, 'sine', 880, 880, 0.08); }
  }

  /* ───────────────────────── Interface & Ereignisse ───────────────────────── */
  uiClick(): void { const o = this.out(null, null, 3, 0); if (!o) return; const t = this.now(); this.tone(o, t, 0.06, 'triangle', 700, 520, 0.16); this.noise(o, t, 0.02, 'bandpass', 3000, 2400, 3, 0.1); }
  uiHover(): void { const o = this.out(null, null, 0, 0); if (!o) return; this.tone(o, this.now(), 0.04, 'sine', 1300, 1200, 0.05); }
  uiConfirm(): void { const o = this.out(null, null, 3, 0.1); if (!o) return; const t = this.now(); this.tone(o, t, 0.14, 'triangle', 440, 440, 0.15); this.tone(o, t + 0.07, 0.22, 'triangle', 660, 660, 0.15); }
  uiBack(): void { const o = this.out(null, null, 3, 0); if (!o) return; this.tone(o, this.now(), 0.1, 'triangle', 500, 340, 0.14); }

  multiKill(n: number): void {
    const o = this.out(null, null, 3, 0.4);
    if (!o) return;
    const t = this.now();
    for (let i = 0; i < Math.min(n, 5); i++) this.tone(o, t + i * 0.07, 0.3, 'triangle', NOTE(60 + i * 3 + 7 * (i > 2 ? 1 : 0)), NOTE(60 + i * 3 + 7 * (i > 2 ? 1 : 0)), 0.14);
    this.tone(o, t, 0.5, 'sine', 70, 40, 0.5);
  }

  challenge(): void {
    const o = this.out(null, null, 3, 0.5);
    if (!o) return;
    const t = this.now();
    [64, 68, 71, 76].forEach((n, i) => this.tone(o, t + i * 0.09, 0.5, 'sine', NOTE(n), NOTE(n), 0.13));
  }

  waveStart(w: number): void {
    const o = this.out(null, null, 3, 0.9);
    if (!o) return;
    const t = this.now();
    this.tone(o, t, 1.3, 'sawtooth', 55, 55, 0.12, 0.3); this.tone(o, t, 1.3, 'sawtooth', 82.4, 82.4, 0.08, 0.3);
    this.noise(o, t, 1.2, 'lowpass', 300, 1400, 0.8, 0.25, 0.5);
    this.tone(o, t + 0.9, 0.5, 'sine', 70, 35, 0.6);
    void w;
  }

  waveClear(): void {
    const o = this.out(null, null, 3, 0.7);
    if (!o) return;
    const t = this.now();
    [57, 60, 64, 69].forEach((n, i) => { this.tone(o, t + i * 0.1, 1.2, 'triangle', NOTE(n), NOTE(n), 0.1, 0.02); });
  }

  /* ───────────────────────── Ambiente ───────────────────────── */
  private buildAmbient(): void {
    const c = this.ctx!;
    const src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.6;
    const g = c.createGain(); g.gain.value = 0.08;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.11; const lg = c.createGain(); lg.gain.value = 220;
    lfo.connect(lg); lg.connect(f.frequency);
    src.connect(f); f.connect(g); g.connect(this.sfxBus);
    src.start(); lfo.start();
    // tiefes Dröhnen (Lüftung/Generator)
    const dr = c.createGain(); dr.gain.value = 0.04;
    for (const fr of [55, 82.6, 110.3]) {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = fr;
      const og = c.createGain(); og.gain.value = fr === 55 ? 1 : 0.35;
      o.connect(og); og.connect(dr); o.start();
    }
    dr.connect(this.sfxBus);
    this.ambient = { wind: g, windF: f, drone: dr };
  }

  /** Ferne Geräusche (Donner, Kampfgeräusche, Metall) */
  private ambientEvent(): void {
    const c = this.ctx;
    if (!c) return;
    const o = this.out(null, null, 0, 1.0);
    if (!o) return;
    const t = c.currentTime;
    const r = Math.random();
    const g = c.createGain(); g.gain.value = 0.25; g.connect(o);
    if (r < 0.4) { this.noise(g, t, 1.6, 'lowpass', 400, 60, 0.8, 0.8, 0.1); this.tone(g, t, 1.4, 'sine', 62, 30, 0.6); }
    else if (r < 0.75) { for (let i = 0; i < 4; i++) { const tt = t + i * 0.09; this.noise(g, tt, 0.16, 'lowpass', 700, 200, 0.8, 0.7); } }
    else { this.tone(g, t, 1.2, 'triangle', rnd(180, 240), rnd(150, 200), 0.1, 0.1); this.noise(g, t, 0.8, 'bandpass', 900, 700, 5, 0.1, 0.2); }
  }

  /* ───────────────────────── Musik ───────────────────────── */
  private static readonly CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  private static readonly ROOT = [33, 29, 36, 31];

  private scheduleMusic(): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const bpm = this.mode === 'menu' ? 80 : this.mode === 'over' ? 66 : 98;
    const stepDur = 60 / bpm / 4;
    let guard = 0;
    while (this.nextStep < c.currentTime + 0.3 && guard++ < 8) {
      this.musicStep(this.nextStep, this.step % 16, Math.floor(this.step / 16) % 4, stepDur);
      this.step++; this.nextStep += stepDur;
    }
  }

  private musicStep(t: number, s: number, bar: number, stepDur: number): void {
    const c = this.ctx!;
    const I = this.intensity;
    const dest = this.musicBus;
    const root = AudioManager.ROOT[bar];
    // Flächenklang zu Taktbeginn
    if (s === 0) {
      const ch = AudioManager.CH[bar];
      const barDur = stepDur * 16;
      const padGain = this.mode === 'game' ? 0.05 + I * 0.02 : 0.07;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(900 + I * 1400, t + barDur * 0.6); lp.frequency.linearRampToValueAtTime(500, t + barDur);
      lp.connect(dest);
      for (const n of ch) {
        for (const det of [-6, 6]) {
          const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = NOTE(n) * (this.mode === 'over' ? 0.5 : 1); o.detune.value = det;
          const g = c.createGain();
          g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(padGain * 0.35, t + barDur * 0.35); g.gain.linearRampToValueAtTime(0.0001, t + barDur * 1.05);
          o.connect(g); g.connect(lp); o.start(t); o.stop(t + barDur * 1.1);
        }
      }
    }
    if (this.mode === 'menu') {
      // spärliche Töne
      if (s === 0 || s === 6 || s === 10) { if (Math.random() < 0.7) this.pluck(t, NOTE(AudioManager.CH[bar][Math.floor(Math.random() * 3)] + 12), 0.06); }
      if (s === 0) this.sub(t, NOTE(root), stepDur * 14, 0.14);
      return;
    }
    if (this.mode === 'over') { if (s === 0) this.sub(t, NOTE(root), stepDur * 15, 0.16); return; }
    // Spiel: Bass
    const bassPat = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0];
    if (bassPat[s]) {
      const o = c.createOscillator(); o.type = 'sawtooth';
      const f = NOTE(root + (s === 6 || s === 14 ? 12 : 0));
      o.frequency.value = f;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(180 + I * 900, t); lp.frequency.exponentialRampToValueAtTime(90, t + stepDur * 2); lp.Q.value = 3;
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.1 + I * 0.07, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + stepDur * 2.2);
      o.connect(lp); lp.connect(g); g.connect(dest); o.start(t); o.stop(t + stepDur * 2.4);
    }
    if (s === 0) this.sub(t, NOTE(root), stepDur * 16, 0.12 + I * 0.06);
    // Schlagzeug
    if (I > 0.22) {
      if (s % 4 === 0 || (I > 0.62 && (s === 10 || s === 14))) this.kick(t, 0.5 + I * 0.25);
      if (I > 0.48 && (s === 4 || s === 12)) this.snare(t, 0.22 + I * 0.1);
      if (I > 0.4 && s % 2 === 0) this.hat(t, s % 4 === 2 ? 0.07 : 0.04);
    }
    // Arpeggio bei hoher Intensität
    if (I > 0.55 && s % 2 === 0) {
      const seq = [69, 72, 76, 79, 76, 72, 71, 67];
      this.pluck(t, NOTE(seq[(s / 2 + bar * 2) % seq.length]), 0.035 + I * 0.025, true);
    }
  }

  private sub(t: number, f: number, dur: number, g0: number): void {
    const c = this.ctx!;
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(g0, t + 0.1); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.musicBus); o.start(t); o.stop(t + dur + 0.05);
  }
  private pluck(t: number, f: number, g0: number, square = false): void {
    const c = this.ctx!;
    const o = c.createOscillator(); o.type = square ? 'square' : 'triangle'; o.frequency.value = f;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = square ? 1800 : 3200;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(g0, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + (square ? 0.18 : 1.4));
    o.connect(lp); lp.connect(g); g.connect(this.musicBus);
    const s = c.createGain(); s.gain.value = 0.5; g.connect(s); s.connect(this.verbSend);
    o.start(t); o.stop(t + (square ? 0.22 : 1.5));
  }
  private kick(t: number, g0: number): void {
    const c = this.ctx!;
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.14);
    const g = c.createGain(); g.gain.setValueAtTime(g0, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g); g.connect(this.musicBus); o.start(t); o.stop(t + 0.32);
  }
  private snare(t: number, g0: number): void {
    const c = this.ctx!;
    const src = c.createBufferSource(); src.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.8;
    const g = c.createGain(); g.gain.setValueAtTime(g0, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    src.connect(f); f.connect(g); g.connect(this.musicBus);
    const s = c.createGain(); s.gain.value = 0.5; g.connect(s); s.connect(this.verbSend);
    src.start(t, Math.random()); src.stop(t + 0.22);
  }
  private hat(t: number, g0: number): void {
    const c = this.ctx!;
    const src = c.createBufferSource(); src.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7500;
    const g = c.createGain(); g.gain.setValueAtTime(g0, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(f); f.connect(g); g.connect(this.musicBus);
    src.start(t, Math.random()); src.stop(t + 0.06);
  }

  /* ───────────────────────── Aktualisierung ───────────────────────── */
  update(dt: number, cam: THREE.Camera): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    // Hörer
    const p = cam.position;
    this.listener.x = p.x; this.listener.y = p.y; this.listener.z = p.z;
    const m = cam.matrixWorld.elements;
    const fx = -m[8], fy = -m[9], fz = -m[10];
    this.listenerFwd.x = fx; this.listenerFwd.y = fy; this.listenerFwd.z = fz;
    const L = c.listener;
    if (L.positionX) {
      L.positionX.value = p.x; L.positionY.value = p.y; L.positionZ.value = p.z;
      L.forwardX.value = fx; L.forwardY.value = fy; L.forwardZ.value = fz; L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0;
    }
    // Intensität
    this.intensity += (this.targetIntensity - this.intensity) * Math.min(1, dt * 0.6);
    this.scheduleMusic();
    // Gehörschutz-Erholung
    if (this.deafen > 0) {
      this.deafen -= dt;
      if (this.deafen <= 0) this.sfxFilter.frequency.setTargetAtTime(this.paused ? 900 : 20000, c.currentTime, 0.6);
    }
    // Herzschlag bei niedriger Gesundheit
    if (this.lowHp && this.mode === 'game') {
      this.heartT -= dt;
      if (this.heartT <= 0) {
        this.heartT = 0.85;
        const o = this.out(null, null, 2, 0);
        if (o) { const t = c.currentTime; this.tone(o, t, 0.14, 'sine', 62, 38, 0.55); this.tone(o, t + 0.2, 0.12, 'sine', 56, 36, 0.4); }
      }
    }
    // Ferne Geräusche
    if (this.mode !== 'over') {
      this.ambT -= dt;
      if (this.ambT <= 0) { this.ambT = rnd(7, 18); this.ambientEvent(); }
    }
  }
}

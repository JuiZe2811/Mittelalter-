import * as THREE from 'three';
import { RenderSystem } from '../render/RenderSystem';
import { buildTextureSets } from '../render/Textures';
import { MaterialLib } from '../render/Materials';
import { Arena } from '../arena/Arena';
import { F } from '../arena/Collision';
import { QUALITY, QUALITY_ORDER, autoQuality, type QualityId, type QualityProfile } from './Quality';
import { ENV_PRESETS } from '../render/Sky';
import { InputState, DesktopInput } from '../player/Input';
import { Player } from '../player/Player';
import { Save } from '../systems/SaveSystem';
import { clamp, damp } from '../core/math';
import { Viewmodel } from '../weapons/Viewmodel';
import { WeaponSystem, type HitInfo } from '../weapons/WeaponSystem';
import type { WeaponId } from '../weapons/WeaponDefs';
import { Effects } from '../effects/Effects';
import { Ballistics } from '../combat/Ballistics';
import { Hazards } from '../combat/Hazards';
import { Pickups, type PickupKind } from '../combat/Pickups';
import { EnemyManager } from '../enemies/EnemyManager';
import { ENEMY_DEFS, type Enemy } from '../enemies/Enemy';
import { WaveManager, type WaveCfg } from '../enemies/WaveManager';
import { Run, type RunSummary, type ChallengeState } from '../systems/Progress';
import { Emitter } from '../core/Events';
import { AudioManager } from '../audio/AudioManager';
import type { MobileControls } from '../ui/MobileControls';

export type GameState = 'loading' | 'menu' | 'playing' | 'paused' | 'over';
type ArenaId = 'dusk' | 'night' | 'fog';

export interface GameEvents extends Record<string, unknown> {
  hit: HitInfo;
  points: { pts: number; label: string; headshot: boolean };
  multi: { n: number; bonus: number };
  combo: { n: number; mult: number };
  challenge: ChallengeState;
  waveStart: WaveCfg;
  waveClear: { wave: number; bonus: number };
  intermission: { seconds: number; next: number };
  damage: { amount: number; angle: number };
  state: GameState;
  pickup: PickupKind;
  gameover: RunSummary;
  toast: { text: string; kind: 'info' | 'warn' | 'good' };
  quality: QualityId;
}

/** Hallen (für Licht-/Rauchabdunklung bei Effekten). */
const INDOOR: [number, number, number, number][] = [[-35.5, -19.5, 7.5, 19.5], [24, 26, 40, 38]];
/** Sichtweiten-Faktor der Gegner je Umgebung */
const VIS: Record<ArenaId, number> = { dusk: 1, night: 0.7, fog: 0.55 };

/** Verbindet alle Systeme und betreibt die Hauptschleife. */
export class Game {
  readonly canvas: HTMLCanvasElement;
  readonly rs: RenderSystem;
  readonly input = new InputState();
  readonly events = new Emitter<GameEvents>();
  readonly run = new Run();
  desktop!: DesktopInput;
  arena!: Arena;
  lib!: MaterialLib;
  player!: Player;
  vm!: Viewmodel;
  fx!: Effects;
  ballistics!: Ballistics;
  enemies!: EnemyManager;
  weapons!: WeaponSystem;
  hazards!: Hazards;
  pickups!: Pickups;
  waves!: WaveManager;
  readonly audio = new AudioManager();
  mobile: MobileControls | null = null;
  private preview: WeaponId | null = null;
  quality!: QualityProfile;
  qualityId: QualityId = 'medium';
  state: GameState = 'loading';
  time = 0;
  frame = 0;
  fps = 60;
  frameMs = 16;
  summary: RunSummary | null = null;
  envId: ArenaId = 'dusk';
  private last = 0;
  private fpsAcc = 0; private fpsN = 0;
  private dmgFlash = 0;
  private deadT = 0;
  private timeScale = 1;
  private menuT = 0;
  private menuPos!: THREE.CatmullRomCurve3;
  private menuLook!: THREE.CatmullRomCurve3;
  private adaptT = 0; private adaptSlow = 0; private adaptFast = 0;
  private dynScale = 1;
  private regenWait = 0;
  private running = false;
  private wallPush = 0;
  private lowAmmoWarned = false;
  /** Zusätzliche Aufgaben pro Frame (z. B. Debug, UI-Updates) */
  hooks: ((dt: number) => void)[] = [];

  constructor() {
    this.canvas = document.getElementById('gl') as HTMLCanvasElement;
    this.rs = new RenderSystem(this.canvas);
  }

  async init(progress: (p: number, text: string) => void): Promise<void> {
    Save.load();
    const params = new URLSearchParams(location.search);
    const qs = Save.settings.quality;
    const forced = params.get('q') as QualityId | null;
    this.qualityId = forced && forced in QUALITY ? forced : qs === 'auto' ? autoQuality(this.rs.gpu) : qs;
    this.quality = QUALITY[this.qualityId];
    this.rs.applyQuality(this.quality);
    progress(0.05, 'Texturen werden erzeugt …');
    const sets = await buildTextureSets(this.quality.textureSize, this.quality.anisotropy, (p) => progress(0.05 + p * 0.5, 'Texturen werden erzeugt …'));
    this.lib = new MaterialLib(sets);
    this.rs.onEnvChange = (env, k) => this.lib.setEnvironment(env, k);
    this.envId = (Save.profile.loadout.arena as ArenaId) in ENV_PRESETS ? (Save.profile.loadout.arena as ArenaId) : 'dusk';
    this.rs.applyPreset(ENV_PRESETS[this.envId]);
    progress(0.6, 'Arena wird gebaut …');
    await nextFrame();
    this.arena = new Arena(this.lib, this.rs.lights);
    this.arena.build();
    this.rs.scene.add(this.arena.group);
    this.arena.setVariant(this.envId, this.quality);
    progress(0.8, 'Waffen und Gegner werden vorbereitet …');
    await nextFrame();
    this.player = new Player(this.arena.world);
    this.vm = new Viewmodel(this.lib, this.rs.vmScene, this.rs.vmCamera);
    const lo = Save.profile.loadout;
    this.vm.setLoadout(lo.skin, lo.gloves, lo.sleeves, lo.optic);
    this.fx = new Effects(this.arena.world, this.rs.lights, this.quality);
    this.fx.indoor = (x, y, z) => { if (y > 12) return false; for (const r of INDOOR) if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) return true; return false; };
    this.fx.setEnvironment(this.rs.preset, this.rs.sunDir);
    this.rs.scene.add(this.fx.group);
    this.ballistics = new Ballistics(this.arena.world, this.arena, this.fx);
    this.enemies = new EnemyManager({
      world: this.arena.world, nav: this.arena.nav, player: this.player, fx: this.fx, lights: this.rs.lights, lib: this.lib, ballistics: this.ballistics, visibility: VIS[this.envId],
    }, this.quality.enemyShadows);
    this.rs.scene.add(this.enemies.group);
    this.enemies.prewarm();
    this.weapons = new WeaponSystem(this.player, this.input, this.vm, this.fx, this.rs.lights, this.ballistics, this.enemies, this.rs.camera);
    this.weapons.setOptic(lo.optic);
    this.hazards = new Hazards(this.arena, this.enemies, this.player, this.fx);
    this.pickups = new Pickups(this.arena.world, this.player, this.rs.lights);
    this.rs.scene.add(this.pickups.group);
    this.waves = new WaveManager(this.enemies, this.arena, this.player);
    this.waves.setMaxAlive(this.quality.maxEnemies);
    this.waves.prepare();
    this.desktop = new DesktopInput(this.input, this.canvas);
    this.wire();
    // Menükamera
    const mi = this.arena.info;
    this.menuPos = new THREE.CatmullRomCurve3(mi.menuPath, true, 'catmullrom', 0.5);
    this.menuLook = new THREE.CatmullRomCurve3(mi.menuLook, true, 'catmullrom', 0.5);
    window.addEventListener('resize', () => this.rs.resize());
    this.rs.resize();
    this.applySettings();
    progress(1, 'Bereit');
  }

  /* ───────────────────────── Verdrahtung ───────────────────────── */
  private wire(): void {
    const p = this.player, w = this.weapons, run = this.run, a = this.audio;
    // Spieler
    p.ev.onDamage = (amount, angle) => {
      this.dmgFlash = Math.min(1, this.dmgFlash + 0.35 + amount * 0.02);
      this.regenWait = 6.5;
      run.taken(amount);
      this.events.emit('damage', { amount, angle });
      a.hurt(amount, p.health < 30);
      this.vm.jolt((Math.random() - 0.5) * 0.02, -0.01, 0.02);
    };
    p.ev.onDeath = () => { this.onPlayerDeath(); };
    p.ev.onFootstep = (surf, sprint, crouch) => { a.footstep(surf, sprint, crouch); };
    p.ev.onLand = (speed, surf) => { a.land(speed, surf); if (speed > 4) this.vm.jolt(0, -0.02, 0.01); };
    p.ev.onJump = () => a.jump();
    p.ev.onHeal = () => a.heal();
    // Waffen
    w.onShot = (id, def, origin) => { a.shot(id, def, this.fx.indoor(origin.x, origin.y, origin.z)); };
    w.onDry = () => a.dryFire();
    w.onViewEvent = (name, id) => a.weaponEvent(name, id);
    w.onImpact = (surf, x, y, z) => a.impact(surf, x, y, z, this.rs.camera.position);
    w.onHit = (h) => { this.events.emit('hit', h); a.hitMarker(h.headshot, h.killed); };
    w.onKill = (h) => { this.onEnemyKilled(h.enemy, h.headshot, h.weapon, h.dist, false); };
    w.onSwitch = (id) => a.switchWeapon(id);
    // Gegner
    const m = this.enemies;
    m.onEnemyShoot = (e, origin, dist) => a.enemyShot(e.type, origin, dist, this.rs.camera.position);
    m.onEnemyReload = (e) => a.enemyReload(e.pos, this.rs.camera.position);
    m.onWhiz = (_e, x, y, z) => a.whiz(x, y, z);
    m.onSpotted = (e) => a.enemySpot(e.type, e.pos, this.rs.camera.position);
    m.onPlayerShot = (_e, hit) => { if (hit) this.vm.jolt((Math.random() - 0.5) * 0.015, 0.01, 0.015); };
    m.onStuck = (e) => this.waves.relocate(e);
    m.onEnemyKilled = (e, head) => { a.enemyDeath(e.type, e.pos, head, this.rs.camera.position); };
    // Fässer & Glas
    this.ballistics.onBarrelHit = (def, dmg) => this.hazards.hit(def, dmg);
    this.ballistics.onGlassBreak = (g) => { a.glass(g.pos.x, g.pos.y, g.pos.z, this.rs.camera.position); this.enemies.noise(g.pos.x, g.pos.y, g.pos.z, 28, false); };
    this.fx.onExplosion = (x, y, z, r) => a.explosion(x, y, z, r, this.rs.camera.position);
    this.fx.debris.onBounce = (kind, x, y, z, speed) => { if (speed > 1.4) a.casing(kind, x, y, z, this.rs.camera.position); };
    this.hazards.onKill = (e) => this.onEnemyKilled(e, false, 'ar', Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z), true);
    // Pickups
    this.pickups.onPickup = (kind) => {
      if (kind === 'health') { if (p.health >= p.maxHealth) return false; p.heal(35); a.pickup('health'); }
      else { if (!w.addAmmo(0.45)) return false; a.pickup('ammo'); }
      this.events.emit('pickup', kind);
      return true;
    };
    // Punkte
    run.onPoints = (pts, label, headshot) => this.events.emit('points', { pts, label, headshot });
    run.onMulti = (n, bonus) => { this.events.emit('multi', { n, bonus }); a.multiKill(n); };
    run.onCombo = (n, mult) => this.events.emit('combo', { n, mult });
    run.onChallenge = (c) => { this.events.emit('challenge', c); a.challenge(); };
    // Wellen
    const wv = this.waves;
    wv.onWaveStart = (cfg) => { run.waveStarted(cfg.wave); this.events.emit('waveStart', cfg); a.waveStart(cfg.wave); this.lowAmmoWarned = false; };
    wv.onWaveClear = (wave) => {
      const bonus = run.waveCleared(wave);
      p.heal(30); w.addAmmo(0.35);
      this.events.emit('waveClear', { wave, bonus });
      a.waveClear();
    };
    wv.onIntermission = (seconds, next) => this.events.emit('intermission', { seconds, next });
    // Eingabe
    this.desktop.onPause = () => { if (this.state === 'playing') this.pause(); };
    this.desktop.onLockChange = (locked) => { if (!locked && this.state === 'playing' && !this.input.touchActive && this.player.alive) this.pause(); };
  }

  private onEnemyKilled(e: Enemy, head: boolean, weapon: WeaponId, dist: number, barrel: boolean): void {
    this.run.addKill({ weapon, headshot: head, dist, base: ENEMY_DEFS[e.type].score, barrel, type: e.type });
    // Beute
    const r = Math.random();
    const needHp = this.player.health < this.player.maxHealth * 0.7;
    const pHp = needHp ? 0.26 : 0.1;
    if (r < pHp) this.pickups.spawn('health', e.pos.x, e.pos.z);
    else if (r < pHp + (this.weapons.ammoFraction() < 0.6 ? 0.34 : 0.14)) this.pickups.spawn('ammo', e.pos.x + 0.4, e.pos.z);
  }

  private onPlayerDeath(): void {
    this.deadT = 0;
    this.audio.death();
    this.player.frozen = true;
    this.input.reset();
  }

  /** Waffenvorschau im Ausrüstungsmenü (Drehteller ohne Arme). */
  setPreview(id: WeaponId | null): void {
    this.preview = id;
    if (!this.vm) return;
    this.vm.arms.root.visible = id === null;
    if (id) this.vm.equip(id);
    else { this.vm.debugPose = null; this.vm.equip(this.weapons.current); }
  }

  /* ───────────────────────── Einstellungen / Qualität ───────────────────────── */
  applySettings(): void {
    const s = Save.settings;
    this.rs.setFov(s.fov);
    this.rs.setScale(s.resolutionScale, this.dynScale);
    this.audio.setVolumes(s.masterVol, s.sfxVol, s.musicVol);
  }

  setQuality(id: QualityId): void {
    this.qualityId = id; this.quality = QUALITY[id];
    this.rs.applyQuality(this.quality);
    this.fx.setQuality(this.quality);
    this.enemies.setShadows(this.quality.enemyShadows);
    this.waves.setMaxAlive(this.quality.maxEnemies);
    this.arena.setVariant(this.envId, this.quality);
    this.events.emit('quality', id);
  }

  setArena(id: ArenaId): void {
    this.envId = id;
    const preset = ENV_PRESETS[id];
    this.rs.applyPreset(preset);
    this.arena.setVariant(id, this.quality);
    this.fx.setEnvironment(preset, this.rs.sunDir);
    this.enemies.ctx.visibility = VIS[id];
    Save.profile.loadout.arena = id;
    Save.save();
  }

  applyLoadout(): void {
    const lo = Save.profile.loadout;
    this.vm.setLoadout(lo.skin, lo.gloves, lo.sleeves, lo.optic);
    this.weapons.setOptic(lo.optic);
    if (lo.arena !== this.envId && lo.arena in ENV_PRESETS) this.setArena(lo.arena as ArenaId);
  }

  /** Adaptive Qualität: dynamische Auflösung, bei dauerhaft niedriger Bildrate Profil absenken. */
  private adaptive(dt: number): void {
    this.adaptT += dt;
    if (this.adaptT < 0.5) return;
    const avgMs = this.frameMs;
    this.adaptT = 0;
    if (avgMs > 21) { this.adaptSlow++; this.adaptFast = 0; }
    else if (avgMs < 13.5) { this.adaptFast++; this.adaptSlow = 0; }
    else { this.adaptSlow = Math.max(0, this.adaptSlow - 1); this.adaptFast = Math.max(0, this.adaptFast - 1); }
    if (this.adaptSlow >= 3 && this.dynScale > 0.62) {
      this.dynScale = Math.max(0.62, this.dynScale - 0.08);
      this.rs.setScale(Save.settings.resolutionScale, this.dynScale); this.adaptSlow = 0;
    } else if (this.adaptSlow >= 6 && Save.settings.quality === 'auto') {
      const i = QUALITY_ORDER.indexOf(this.qualityId);
      if (i > 0) { this.dynScale = 1; this.setQuality(QUALITY_ORDER[i - 1]); this.rs.setScale(Save.settings.resolutionScale, 1); }
      this.adaptSlow = 0;
    } else if (this.adaptFast >= 8 && this.dynScale < 1) {
      this.dynScale = Math.min(1, this.dynScale + 0.05);
      this.rs.setScale(Save.settings.resolutionScale, this.dynScale); this.adaptFast = 0;
    }
  }

  /* ───────────────────────── Zustände ───────────────────────── */
  private setState(s: GameState): void { this.state = s; this.events.emit('state', s); }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.toMenu();
    const loop = (): void => {
      const now = performance.now();
      const raw = Math.min(0.1, (now - this.last) / 1000);
      this.last = now;
      this.frameMs = damp(this.frameMs, raw * 1000, 3, Math.min(0.1, raw));
      this.update(Math.min(0.05, raw));
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  toMenu(): void {
    this.enemies.clear(); this.pickups.clear(); this.fx.clear(); this.arena.reset(); this.hazards.reset();
    this.waves.reset();
    this.desktop.setEnabled(false); this.desktop.unlock();
    this.input.reset();
    this.timeScale = 1;
    this.player.frozen = true;
    this.menuT = Math.random() * 40;
    this.setState('menu');
    this.audio.setMode('menu');
  }

  /** Neuer Durchlauf (auch Neustart nach Game Over). */
  startRun(): void {
    this.audio.unlock();
    this.setPreview(null);
    this.enemies.clear(); this.pickups.clear(); this.fx.clear(); this.arena.reset(); this.hazards.reset();
    this.run.reset();
    this.summary = null;
    const i = this.arena.info.playerSpawn;
    this.player.spawn(i.x, i.z, i.yaw);
    this.player.frozen = false;
    this.weapons.reset();
    this.applyLoadout();
    this.input.reset();
    this.desktop.setEnabled(true);
    this.dmgFlash = 0; this.deadT = 0; this.timeScale = 1; this.regenWait = 0; this.wallPush = 0;
    this.lowAmmoWarned = false;
    this.rs.postParams.damage = 0; this.rs.postParams.lowHp = 0;
    this.waves.start();
    this.setState('playing');
    this.audio.setMode('game');
    if (!this.input.touchActive) this.desktop.lock();
  }

  pause(): void {
    if (this.state !== 'playing') return;
    this.input.reset();
    this.desktop.unlock();
    this.setState('paused');
    this.audio.setPaused(true);
  }

  resume(): void {
    if (this.state !== 'paused') return;
    this.setState('playing');
    this.audio.setPaused(false);
    if (!this.input.touchActive) this.desktop.lock();
  }

  /* ───────────────────────── Hauptschleife ───────────────────────── */
  update(rawDt: number): void {
    this.frame++;
    this.fpsAcc += rawDt; this.fpsN++;
    if (this.fpsAcc > 0.5) { this.fps = this.fpsN / this.fpsAcc; this.fpsAcc = 0; this.fpsN = 0; }
    const cam = this.rs.camera;
    switch (this.state) {
      case 'menu': this.updateMenu(rawDt); break;
      case 'playing': case 'over': this.updateSim(rawDt); break;
      default: break;
    }
    for (const h of this.hooks) h(rawDt);
    if (this.state === 'playing') this.adaptive(rawDt);
    const inWorld = this.state === 'playing' || this.state === 'paused' || this.state === 'over';
    const showVm = (inWorld && !this.weapons.scoped && this.player.alive) || (this.state === 'menu' && this.preview !== null);
    this.rs.postParams.damage = this.dmgFlash;
    this.rs.postParams.lowHp = this.state === 'playing' ? clamp(1 - this.player.health / 38, 0, 1) : 0;
    this.rs.render(this.state === 'paused' ? 0 : rawDt, this.time, cam.position, showVm);
    this.audio.update(rawDt, cam);
  }

  private updateMenu(dt: number): void {
    this.time += dt; this.menuT += dt * 0.022;
    const t = this.menuT % 1;
    const cam = this.rs.camera;
    this.menuPos.getPointAt(t, cam.position);
    this.menuLook.getPointAt((t + 0.03) % 1, _look);
    cam.position.y += Math.sin(this.time * 0.5) * 0.04;
    cam.lookAt(_look);
    cam.fov = Save.settings.fov;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    this.arena.update(dt, this.time, cam.position);
    this.fx.update(dt, cam);
    if (this.preview) {
      const t = this.time;
      this.vm.debugPose = { p: [0.52, -0.1, -1.6], r: [0.12, Math.PI * 0.5 + Math.sin(t * 0.45) * 0.75, 0.0] };
      this.vm.update(dt, { ads: 0, sprint: false, speed01: 0, onGround: true, crouch: 0, swayX: 0, swayY: 0, wallPush: 0, time: t, firing: false });
    }
  }

  private updateSim(rawDt: number): void {
    let dt = rawDt;
    const p = this.player;
    if (!p.alive) {
      this.deadT += rawDt;
      this.timeScale = damp(this.timeScale, 0.25, 3, rawDt);
      dt = rawDt * this.timeScale;
      if (this.deadT > 2.4 && this.state === 'playing') this.finishRun();
    }
    this.time += dt;
    const cam = this.rs.camera;
    p.update(dt, this.input);
    p.applyCamera(cam, Save.settings.fov);
    cam.updateMatrixWorld();
    this.weapons.update(dt);
    this.run.update(dt);
    this.enemies.update(dt, this.time);
    this.hazards.update(dt);
    this.pickups.update(dt);
    this.waves.update(dt);
    this.arena.update(dt, this.time, cam.position);
    this.fx.update(dt, cam);
    // Regeneration bis 60 %
    if (p.alive) {
      this.regenWait -= dt;
      if (this.regenWait <= 0 && p.health < p.maxHealth * 0.6) p.health = Math.min(p.maxHealth * 0.6, p.health + 7 * dt);
    }
    this.dmgFlash = Math.max(0, this.dmgFlash - dt * 1.6);
    this.updateWallPush(dt);
    const w = this.weapons;
    this.vm.bobScale = Save.settings.weaponBob;
    this.vm.update(dt, {
      ads: w.adsAmount, sprint: p.sprinting, speed01: p.speed / 4.3, onGround: p.onGround, crouch: p.crouch,
      swayX: p.swayX, swayY: p.swayY, wallPush: this.wallPush, time: this.time, firing: w.vmFiring,
    });
    if (!this.lowAmmoWarned && w.ammoFraction() < 0.2 && p.alive) { this.lowAmmoWarned = true; this.events.emit('toast', { text: 'Munition knapp – Kisten einsammeln', kind: 'warn' }); }
    this.audio.setIntensity(this.enemies.aliveCount, p.health / p.maxHealth, this.waves.phase === 'intermission');
    this.audio.setIndoor(this.fx.indoor(p.pos.x, p.pos.y, p.pos.z));
    this.input.clearEdges(); // erst nach Spieler + Waffen, sonst gehen Wechsel/Nachladen verloren
  }

  private updateWallPush(dt: number): void {
    const cam = this.rs.camera;
    const p = this.player;
    _look.set(0, 0, -1).applyQuaternion(cam.quaternion);
    const hit = this.arena.world.raycast(cam.position.x, cam.position.y, cam.position.z, _look.x, _look.y, _look.z, 0.85, F.MOVE | F.BULLET, false);
    const target = hit ? clamp(1 - hit.t / 0.85, 0, 1) : 0;
    this.wallPush = damp(this.wallPush, target * (p.alive ? 1 : 0), target > this.wallPush ? 16 : 9, dt);
  }

  private finishRun(): void {
    const s = this.weapons.stats;
    this.run.wave = Math.max(this.run.wave, this.waves.wave);
    const sum = this.run.finish(s.shots, s.hits, s.damage);
    this.summary = sum;
    this.desktop.setEnabled(false); this.desktop.unlock();
    this.setState('over');
    this.audio.setMode('over');
    this.events.emit('gameover', sum);
  }
}

const _look = new THREE.Vector3();
function nextFrame(): Promise<void> { return new Promise((r) => requestAnimationFrame(() => r())); }

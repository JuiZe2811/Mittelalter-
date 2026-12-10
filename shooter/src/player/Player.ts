import * as THREE from 'three';
import { F, Surf, type SurfId, type World } from '../arena/Collision';
import { clamp, damp, lerp, DEG } from '../core/math';
import type { InputState } from './Input';
import { Save } from '../systems/SaveSystem';

const RADIUS = 0.34;
const H_STAND = 1.82, H_CROUCH = 1.12;
const EYE_STAND = 1.66, EYE_CROUCH = 1.0;
const STEP = 0.52;
const GRAV = 19;
const JUMP_V = 5.6;

export interface PlayerEvents {
  onFootstep?: (surf: SurfId, sprint: boolean, crouch: boolean) => void;
  onLand?: (speed: number, surf: SurfId) => void;
  onJump?: () => void;
  onDamage?: (amount: number, dirAngle: number) => void;
  onDeath?: () => void;
  onHeal?: () => void;
}

/** Erste-Person-Spielerfigur: Bewegung, Kollision, Kamera, Gesundheit. */
export class Player {
  readonly pos = new THREE.Vector3();
  readonly vel = new THREE.Vector3();
  yaw = 0;
  pitch = 0;
  onGround = true;
  crouch = 0; // 0..1 (Interpolation)
  wantCrouch = false;
  sprinting = false;
  moving = 0; // horizontale Geschwindigkeit
  health = 100;
  maxHealth = 100;
  alive = true;
  lastDamageT = -99;
  time = 0;
  ev: PlayerEvents = {};

  // Kamera-Zusatzbewegung
  private bobPhase = 0;
  private bobAmp = 0;
  private landDip = 0;
  private landVel = 0;
  private stepSmooth = 0;
  private stride = 0;
  private trauma = 0;
  private shakeT = 0;
  readonly recoil = { pitch: 0, yaw: 0, roll: 0 };
  /** zusätzliche Kameraoffsets, die der Waffenlogik gehören (z. B. Kick) */
  readonly camKick = { pitch: 0, yaw: 0, roll: 0, back: 0 };
  /** Sway (Waffen-Verzögerung): letzte Blickänderung in rad/s */
  swayX = 0; swayY = 0;
  /** Zielzoom/ADS-Faktor, den die Waffe vorgibt (1 = Hüftschuss) */
  fovScale = 1;
  adsAmount = 0;
  sensScale = 1;
  readonly eye = new THREE.Vector3();
  readonly forward = new THREE.Vector3();
  private surf: SurfId = Surf.Concrete;
  private hitInvuln = 0;
  /** Eingeschränkt: Eingabe wird ignoriert (Menü, Tod) */
  frozen = false;
  /** Erreichbare Fläche, wenn der Spieler in der Welt feststeckt */
  private safePos = new THREE.Vector3();
  private safeT = 0;

  constructor(private world: World) {}

  get height(): number { return lerp(H_STAND, H_CROUCH, this.crouch); }
  get eyeHeight(): number { return lerp(EYE_STAND, EYE_CROUCH, this.crouch); }
  get radius(): number { return RADIUS; }
  get speed(): number { return Math.hypot(this.vel.x, this.vel.z); }
  get isCrouching(): boolean { return this.crouch > 0.5; }

  spawn(x: number, z: number, yaw: number): void {
    this.pos.set(x, this.world.groundAt(x, z, 1, RADIUS, 1.5), z);
    this.vel.set(0, 0, 0);
    this.yaw = yaw; this.pitch = 0;
    this.health = this.maxHealth; this.alive = true;
    this.crouch = 0; this.wantCrouch = false; this.sprinting = false;
    this.recoil.pitch = this.recoil.yaw = this.recoil.roll = 0;
    this.camKick.pitch = this.camKick.yaw = this.camKick.roll = this.camKick.back = 0;
    this.trauma = 0; this.landDip = 0; this.landVel = 0; this.stepSmooth = 0; this.bobAmp = 0;
    this.onGround = true; this.lastDamageT = -99; this.hitInvuln = 0;
    this.safePos.copy(this.pos); this.frozen = false;
    this.updateEye();
  }

  addShake(t: number): void { this.trauma = Math.min(1, this.trauma + t * Save.settings.screenShake); }

  /** Wird vom Waffensystem aufgerufen: bleibender Rückstoß, der langsam zurückgeführt wird. */
  addRecoil(pitchUp: number, yawKick: number): void {
    this.recoil.pitch += pitchUp; this.recoil.yaw += yawKick;
  }

  heal(n: number): void {
    if (!this.alive) return;
    this.health = Math.min(this.maxHealth, this.health + n);
    this.ev.onHeal?.();
  }

  damage(amount: number, fromX: number, fromZ: number): void {
    if (!this.alive || this.hitInvuln > 0) return;
    this.health -= amount;
    this.lastDamageT = this.time;
    const ang = Math.atan2(fromX - this.pos.x, fromZ - this.pos.z); // Welt-Winkel zur Quelle
    this.ev.onDamage?.(amount, ang);
    this.addShake(0.25 + amount * 0.015);
    this.camKick.roll += (Math.random() - 0.5) * 0.05;
    this.camKick.pitch += 0.015;
    if (this.health <= 0) { this.health = 0; this.alive = false; this.ev.onDeath?.(); }
  }

  /** Dauerhafte Blicksteuerung (Pixel → Radiant). */
  private look(input: InputState, dt: number): void {
    const s = Save.settings;
    const base = (input.touchActive ? 0.0036 * s.sensTouch : 0.0021 * s.sensMouse) * this.sensScale;
    const inv = s.invertY ? -1 : 1;
    let gain = 1;
    if (input.touchActive && dt > 0 && s.touchAccel > 0) {
      // Langsame Wischer = präzise, schnelle Wischer = größere Drehung (px/s → Faktor 1 … 1 + 1.4·accel)
      const speed = Math.hypot(input.lookX, input.lookY) / dt;
      const t = clamp((speed - 250) / 2200, 0, 1);
      gain = 1 + s.touchAccel * 1.4 * t * t * (3 - 2 * t);
      if (this.adsAmount > 0.5) gain = 1 + (gain - 1) * 0.5; // beim Zielen weniger Beschleunigung
    }
    const dx = input.lookX * base * gain, dy = input.lookY * base * inv * gain * s.sensY;
    input.lookX = 0; input.lookY = 0;
    this.yaw -= dx;
    this.pitch = clamp(this.pitch - dy, -85 * DEG, 85 * DEG);
    // Sway = Blickgeschwindigkeit (geglättet)
    const k = dt > 0 ? 1 / dt : 0;
    this.swayX = damp(this.swayX, clamp(-dx * k, -6, 6), 14, dt);
    this.swayY = damp(this.swayY, clamp(-dy * k, -6, 6), 14, dt);
  }

  update(dt: number, input: InputState): void {
    this.time += dt;
    this.hitInvuln = Math.max(0, this.hitInvuln - dt);
    if (this.frozen || !this.alive) {
      input.lookX = input.lookY = 0;
      this.moveVec(dt, 0, 0, false);
      this.updateCamera(dt, 0);
      return;
    }
    this.look(input, dt);

    // Haltung
    if (Save.settings.crouchToggle && input.touchActive) {
      if (input.consume('crouchToggle')) this.wantCrouch = !this.wantCrouch;
    } else this.wantCrouch = input.crouchHeld;
    const standingBlocked = this.crouch > 0.01 && this.world.ceilingAt(this.pos.x, this.pos.z, this.pos.y + H_CROUCH, RADIUS * 0.9) < this.pos.y + H_STAND + 0.02;
    const targetCrouch = this.wantCrouch || (standingBlocked && this.crouch > 0.5) ? 1 : 0;
    this.crouch = damp(this.crouch, targetCrouch, 14, dt);
    if (Math.abs(this.crouch - targetCrouch) < 0.01) this.crouch = targetCrouch;

    // Wunschbewegung
    let mx = input.moveX, my = input.moveY;
    const ml = Math.hypot(mx, my);
    if (ml > 1) { mx /= ml; my /= ml; }
    const fwd = my > 0.3 && Math.abs(mx) < 0.75;
    const wantSprint = (input.sprintHeld || (Save.settings.autoSprint && input.touchActive && ml > 0.92)) && fwd && !input.ads && this.crouch < 0.3 && this.adsAmount < 0.3 && this.onGround; // Zielen bricht den Sprint ab
    this.sprinting = wantSprint && !input.fire;
    this.moveVec(dt, mx, my, this.sprinting);

    if (input.consume('jump') && this.onGround && this.crouch < 0.4) {
      this.vel.y = JUMP_V; this.onGround = false; this.ev.onJump?.();
      if (this.wantCrouch) this.wantCrouch = false;
    }
    this.updateCamera(dt, ml);
  }

  /** Beschleunigung, Reibung, Kollision, Schwerkraft. */
  private moveVec(dt: number, mx: number, my: number, sprint: boolean): void {
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    // Blickrichtung: yaw dreht um Y; vorwärts = (-sin, -cos)
    const dirX = -sy * my + cy * mx;
    const dirZ = -cy * my - sy * mx;
    let max = 4.3;
    if (sprint) max = 7.0;
    if (this.crouch > 0.5) max = 2.3;
    if (this.adsAmount > 0.4) max *= 0.62;
    if (!this.alive) max = 0;
    const accel = this.onGround ? 55 : 9;
    const targetX = dirX * max, targetZ = dirZ * max;
    if (this.onGround) {
      // Reibung / Beschleunigung Richtung Ziel
      const ax = targetX - this.vel.x, az = targetZ - this.vel.z;
      const al = Math.hypot(ax, az);
      const step = (al > 0.001 ? accel * (mx !== 0 || my !== 0 ? 1 : 1.2) : 0) * dt;
      if (al <= step || al < 0.001) { this.vel.x = targetX; this.vel.z = targetZ; }
      else { this.vel.x += ax / al * step; this.vel.z += az / al * step; }
    } else {
      this.vel.x += (targetX - this.vel.x) * Math.min(1, accel * dt * 0.25);
      this.vel.z += (targetZ - this.vel.z) * Math.min(1, accel * dt * 0.25);
    }

    // Horizontal bewegen
    const h = this.height;
    const oldY = this.pos.y;
    const blocked = this.world.moveXZ(this.pos, this.vel.x * dt, this.vel.z * dt, RADIUS, h, STEP);
    if (blocked & 1) this.vel.x = 0;
    if (blocked & 2) this.vel.z = 0;

    // Vertikal
    const ground = this.world.groundAt(this.pos.x, this.pos.z, this.pos.y, RADIUS * 0.85, STEP);
    if (this.onGround) {
      const diff = ground - this.pos.y;
      if (diff > 0 && diff <= STEP + 0.01) { this.pos.y = ground; this.stepSmooth -= diff; }
      else if (diff < 0 && diff > -0.6) { this.pos.y = ground; this.stepSmooth -= diff; }
      else if (diff <= -0.6) { this.onGround = false; }
      this.vel.y = 0;
    }
    if (!this.onGround) {
      this.vel.y -= GRAV * dt;
      this.pos.y += this.vel.y * dt;
      const ceil = this.world.ceilingAt(this.pos.x, this.pos.z, oldY + h * 0.5, RADIUS * 0.9);
      if (this.pos.y + h > ceil) { this.pos.y = ceil - h; if (this.vel.y > 0) this.vel.y = 0; }
      const g2 = this.world.groundAt(this.pos.x, this.pos.z, this.pos.y + 0.001, RADIUS * 0.85, 0.001 + Math.max(0, -this.vel.y * dt));
      if (this.pos.y <= g2 && this.vel.y <= 0) {
        const impact = -this.vel.y;
        this.pos.y = g2; this.onGround = true;
        this.surf = this.surfaceUnder();
        this.ev.onLand?.(impact, this.surf);
        if (impact > 4) { this.landVel = -Math.min(0.2, impact * 0.022); }
        this.vel.y = 0;
      }
    }
    // Sicherheitsnetz
    if (this.pos.y < -8) this.pos.copy(this.safePos);
    this.world.clampToBounds(this.pos, 0.6);
    this.safeT -= dt;
    if (this.onGround && this.safeT <= 0 && this.world.isFree(this.pos.x, this.pos.y, this.pos.z, RADIUS, H_STAND, STEP)) { this.safePos.copy(this.pos); this.safeT = 0.5; }
    this.moving = this.speed;
  }

  private surfaceUnder(): SurfId {
    const hit = this.world.raycast(this.pos.x, this.pos.y + 0.4, this.pos.z, 0, -1, 0, 1.0, F.MOVE, false);
    return hit?.box ? hit.box.surf : Surf.Concrete;
  }

  private updateCamera(dt: number, moveMag: number): void {
    // Kopfwippen
    const sp = this.onGround ? this.moving : 0;
    const bobTarget = clamp(sp / 4.3, 0, 1.6);
    this.bobAmp = damp(this.bobAmp, bobTarget, 9, dt);
    const freq = this.sprinting ? 2.15 : this.crouch > 0.5 ? 1.4 : 1.65;
    if (sp > 0.3) {
      const prev = this.bobPhase;
      this.bobPhase += dt * sp * freq * 1.55;
      // Schrittereignis bei jedem Halbzyklus (Nulldurchgang von sin)
      const a = Math.floor(prev / Math.PI), b = Math.floor(this.bobPhase / Math.PI);
      if (b !== a && this.onGround) { this.surf = this.surfaceUnder(); this.ev.onFootstep?.(this.surf, this.sprinting, this.crouch > 0.5); }
    }
    // Landedelle (federnd)
    this.landVel += (-this.landDip * 180 - this.landVel * 16) * dt;
    this.landDip += this.landVel * dt;
    // Stufen-Glättung
    this.stepSmooth = damp(this.stepSmooth, 0, 11, dt);
    // Rückstoß abbauen
    const rk = 6 + Math.abs(this.recoil.pitch) * 8;
    this.recoil.pitch = damp(this.recoil.pitch, 0, rk * 0.25, dt);
    this.recoil.yaw = damp(this.recoil.yaw, 0, 3, dt);
    this.camKick.pitch = damp(this.camKick.pitch, 0, 12, dt);
    this.camKick.yaw = damp(this.camKick.yaw, 0, 12, dt);
    this.camKick.roll = damp(this.camKick.roll, 0, 8, dt);
    this.camKick.back = damp(this.camKick.back, 0, 14, dt);
    // Trauma abbauen
    this.trauma = Math.max(0, this.trauma - dt * 1.7);
    this.shakeT += dt * 22;
    void moveMag;
  }

  private updateEye(): void {
    this.eye.set(this.pos.x, this.pos.y + this.eyeHeight + this.stepSmooth + this.landDip, this.pos.z);
  }

  /** Kamera positionieren. */
  applyCamera(cam: THREE.PerspectiveCamera, baseFov: number): void {
    const hb = Save.settings.headBob; // 0 = aus
    const bx = Math.cos(this.bobPhase) * 0.016 * this.bobAmp * hb * (1 - this.adsAmount * 0.85);
    const by = Math.abs(Math.sin(this.bobPhase)) * 0.026 * this.bobAmp * hb * (1 - this.adsAmount * 0.85) - 0.012 * this.bobAmp * hb;
    const tr = this.trauma * this.trauma;
    const t = this.shakeT;
    const shx = (Math.sin(t * 1.3) + Math.sin(t * 2.7 + 1.0) * 0.5) * 0.02 * tr;
    const shy = (Math.sin(t * 1.9 + 2) + Math.sin(t * 3.3) * 0.5) * 0.02 * tr;
    const shr = Math.sin(t * 1.1 + 4) * 0.025 * tr;
    this.updateEye();
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    // Rechts-Vektor (cy, -sy)
    cam.position.set(this.eye.x + cy * bx, this.eye.y + by, this.eye.z - sy * bx);
    cam.rotation.order = 'YXZ';
    const pitch = this.pitch + this.recoil.pitch + this.camKick.pitch + shy;
    const yaw = this.yaw + this.recoil.yaw + this.camKick.yaw + shx;
    cam.rotation.set(clamp(pitch, -88 * DEG, 88 * DEG), yaw, shr + this.camKick.roll - this.swayX * 0.0015);
    cam.fov = baseFov * this.fovScale * (this.sprinting ? 1.04 : 1);
    cam.updateProjectionMatrix();
    cam.getWorldDirection(this.forward);
  }

  /** Mitte des Körpers (für KI-Zielpunkte). */
  get chest(): THREE.Vector3 { return _chest.set(this.pos.x, this.pos.y + this.height * 0.7, this.pos.z); }
  get head(): THREE.Vector3 { return _head.set(this.pos.x, this.pos.y + this.height - 0.14, this.pos.z); }
}
const _chest = new THREE.Vector3();
const _head = new THREE.Vector3();

import * as THREE from 'three';
import type { MaterialLib } from '../render/Materials';
import { buildGun, makeGunMats, type GunModel, type HandPose } from './WeaponModels';
import { buildArms, type ArmSet } from './Arms';
import { getTimeline, type TimelinePlayer, type Chan } from './Timelines';
import { WEAPON_IDS, type WeaponId } from './WeaponDefs';
import { clamp, damp, lerp, rnd } from '../core/math';
import { flashStarTex, softDot } from '../render/Sprites';

interface Hip { p: [number, number, number]; r: [number, number, number] }
// Hüfthaltung: etwas weiter rechts/unten/hinten als zuvor, damit die Waffe weniger Bildfläche belegt
const HIP: Record<WeaponId, Hip> = {
  ar: { p: [0.172, -0.222, -0.4], r: [0.0, 0.05, 0.0] },
  sg: { p: [0.172, -0.232, -0.42], r: [0.0, 0.05, 0.0] },
  sr: { p: [0.176, -0.245, -0.46], r: [0.0, 0.05, 0.0] },
};
/** Beim Zielen wird die Waffe leicht verkleinert (wie weiter weg gehalten), damit sie weniger Bildfläche belegt */
const ADS_SCALE = 0.9;
/** Weiche Zielkurve (smootherstep): langsamer Start, kontrolliertes Ende */
const ease = (t: number): number => { const x = clamp(t, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };

const POUCH: HandPose = {
  pos: new THREE.Vector3(-0.2, -0.4, -0.06),
  finger: new THREE.Vector3(0.25, 0.9, -0.35).normalize(),
  palm: new THREE.Vector3(0.9, 0.1, 0.4).normalize(),
};

export interface VMInput {
  ads: number;          // 0..1 (geglättet)
  sprint: boolean;
  speed01: number;      // Laufgeschwindigkeit 0..1+
  onGround: boolean;
  crouch: number;
  swayX: number; swayY: number;
  wallPush: number;     // 0..1
  time: number;
  firing: boolean;
}

const _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
const _p = new THREE.Vector3(), _f = new THREE.Vector3(), _q = new THREE.Vector3();
const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4();

interface Anim { name: string; player: TimelinePlayer; t: number; dur: number; next: number; events: [number, string][] }
interface Spring { x: number; v: number }

/**
 * Darstellung der Spielerwaffe und der Arme in Ich-Perspektive.
 * Alles Weitere (Animationszeiten, Munition) steuert das Waffensystem.
 */
export class Viewmodel {
  readonly root = new THREE.Group();
  private wn = new THREE.Group();
  guns!: Record<WeaponId, GunModel>;
  arms!: ArmSet;
  current: WeaponId = 'ar';
  onEvent: ((name: string, w: WeaponId) => void) | null = null;
  private anim: Anim | null = null;
  private ch: Partial<Record<Chan, number>> = {};
  private flashGroup = new THREE.Group();
  private flashT = 0;
  private flashMats: THREE.MeshBasicMaterial[] = [];
  readonly flashLight = new THREE.PointLight(0xffa850, 0, 3.2, 1.6);
  private bob = 0;
  private sprintA = 0; private moveA = 0; private airA = 0;
  private kz: Spring = { x: 0, v: 0 }; private kr: Spring = { x: 0, v: 0 }; private ky: Spring = { x: 0, v: 0 }; private kroll: Spring = { x: 0, v: 0 };
  private handMag = new THREE.Group();
  private handShell = new THREE.Group();
  private drops: { mesh: THREE.Object3D; v: THREE.Vector3; w: THREE.Vector3; life: number }[] = [];
  private pose = { lh: 0, rh: 0 };
  hidden = false;
  /** Entwicklungshilfe: feste Pose (Position, Rotation) */
  debugPose: { p: [number, number, number]; r: [number, number, number] } | null = null;
  /** Waffen-Offset durch Zustände, für Treffer-Reaktionen */
  private bump = { x: 0, y: 0, z: 0 };
  /** Stärke von Waffenwippen/Schwanken (Einstellung), 0 = aus */
  bobScale = 1;

  constructor(private lib: MaterialLib, private scene: THREE.Scene, private camera: THREE.Camera) {
    this.root.add(this.wn);
    camera.add(this.root);
    scene.add(camera);
    this.root.add(this.flashLight);
    this.buildFlash();
  }

  /** (Neu-)Aufbau nach Ausrüstungsänderung. */
  setLoadout(skin: string, gloves: string, sleeves: string, optic: string): void {
    if (this.guns) { for (const g of Object.values(this.guns)) this.wn.remove(g.root); }
    if (this.arms) this.root.remove(this.arms.root);
    const m = makeGunMats(this.lib, skin);
    this.guns = {} as Record<WeaponId, GunModel>;
    for (const id of WEAPON_IDS) {
      const g = buildGun(id, m, optic);
      g.root.visible = false;
      this.wn.add(g.root);
      this.guns[id] = g;
    }
    this.arms = buildArms(this.lib, gloves, sleeves);
    this.root.add(this.arms.root);
    this.wn.add(this.flashGroup);
    this.setupProps();
    this.equip(this.current);
  }

  private setupProps(): void {
    this.handMag.clear(); this.handShell.clear();
    const lh = this.arms.left.hand.root;
    lh.add(this.handMag); lh.add(this.handShell);
    // Magazin in der Hand (aus dem AR-Magazin geklont)
    const src = this.guns.ar.nodes.mag;
    for (const c of src.children) { const mc = (c as THREE.Mesh).clone(); this.handMag.add(mc); }
    this.handMag.position.set(0.0, 0.07, 0.03); this.handMag.rotation.set(0, 0, Math.PI / 2 + 0.2);
    this.handMag.visible = false;
    const red = this.lib.register(new THREE.MeshStandardMaterial({ color: 0xa5231a, roughness: 0.45, metalness: 0 }), 0.6);
    const br = this.lib.register(new THREE.MeshStandardMaterial({ color: 0xc79a45, roughness: 0.35, metalness: 1 }), 1.4);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.0098, 0.0098, 0.04, 10), red); shell.rotation.x = Math.PI / 2;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.0102, 0.0102, 0.012, 10), br); base.rotation.x = Math.PI / 2; base.position.z = 0.025;
    this.handShell.add(shell, base);
    this.handShell.position.set(0.0, 0.07, 0.03); this.handShell.rotation.set(0, 0, Math.PI / 2 - 0.4);
    this.handShell.visible = false;
  }

  private buildFlash(): void {
    const tex = flashStarTex();
    const mk = (): THREE.MeshBasicMaterial => {
      const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      m.color.setRGB(3.2, 2.2, 1.2); this.flashMats.push(m); return m;
    };
    const star = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), mk()); star.rotation.y = 0;
    const a = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.17), mk()); a.rotation.set(0, Math.PI / 2, 0); a.position.z = -0.2;
    const b = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.17), mk()); b.rotation.set(Math.PI / 2, Math.PI / 2, 0); b.position.z = -0.2;
    for (const m of [star, a, b]) { m.frustumCulled = false; m.renderOrder = 9; this.flashGroup.add(m); }
    this.flashGroup.visible = false;
    void softDot;
  }

  equip(id: WeaponId): void {
    this.current = id;
    for (const g of WEAPON_IDS) this.guns[g].root.visible = g === id;
    this.guns[id].nodes.root.add(this.flashGroup);
    this.flashGroup.position.copy(this.guns[id].muzzle.position);
    this.anim = null;
  }

  get gun(): GunModel { return this.guns[this.current]; }
  /** Sichtlinie (ADS): Zielposition der Waffe in Kameraraum */
  private adsPos(): THREE.Vector3 {
    const g = this.gun, k = ADS_SCALE;
    return _v.set(-g.sight.x * k, -g.sight.y * k, -g.sightDist - g.sight.z * k);
  }

  /** Animation starten. */
  play(name: string, duration: number): boolean {
    const p = getTimeline(this.current, name);
    if (!p) return false;
    this.anim = { name, player: p, t: 0, dur: duration, next: 0, events: p.tl.events };
    return true;
  }
  get animName(): string | null { return this.anim?.name ?? null; }
  stopAnim(): void { this.anim = null; }

  /** Rückstoß-Impuls beim Schuss. */
  kick(strength: number, roll = 0): void {
    this.kz.v += strength * 2.4 * (0.85 + Math.random() * 0.3);
    this.kr.v += strength * 11 * (0.8 + Math.random() * 0.4);
    this.ky.v += (Math.random() - 0.5) * strength * 7;
    this.kroll.v += roll + (Math.random() - 0.5) * strength * 5;
  }

  muzzleFlash(scale = 1): void {
    this.flashT = 0.055;
    this.flashGroup.visible = true;
    this.flashGroup.rotation.z = rnd(0, Math.PI * 2);
    this.flashGroup.scale.setScalar((0.75 + Math.random() * 0.5) * scale);
    this.flashLight.intensity = 3.2 * scale;
  }

  /** Stoß an der Waffe (z. B. Treffer auf den Spieler, Landung). */
  jolt(x: number, y: number, z: number): void { this.bump.x += x; this.bump.y += y; this.bump.z += z; }

  update(dt: number, s: VMInput): void {
    const g = this.gun;
    // Zustände glätten
    this.sprintA = damp(this.sprintA, s.sprint ? 1 : 0, 8, dt);
    this.moveA = damp(this.moveA, s.onGround ? clamp(s.speed01, 0, 1.5) : 0, 7, dt);
    this.airA = damp(this.airA, s.onGround ? 0 : 1, 8, dt);
    this.bump.x = damp(this.bump.x, 0, 10, dt); this.bump.y = damp(this.bump.y, 0, 10, dt); this.bump.z = damp(this.bump.z, 0, 10, dt);

    // Animationskanäle
    const ch = this.ch;
    if (this.anim) {
      const a = this.anim;
      a.t += dt / a.dur;
      const tt = Math.min(1, a.t);
      a.player.sample(tt, ch);
      while (a.next < a.events.length && a.events[a.next][0] <= tt) {
        const ev = a.events[a.next][1]; a.next++;
        this.handleEvent(ev);
        this.onEvent?.(ev, this.current);
      }
      if (a.t >= 1) {
        const finished = a.name;
        this.anim = null;
        this.onEvent?.('anim:' + finished, this.current);
      }
    } else {
      for (const k of Object.keys(ch) as Chan[]) {
        // zurück in die Ruhelage
        if (k === 'mag') ch[k] = 1;
        else if (k === 'hm') ch[k] = 0;
        else if (k === 'lhCurl') ch[k] = damp(ch[k] ?? 0.75, 0.75, 14, dt);
        else ch[k] = damp(ch[k] ?? 0, 0, 14, dt);
      }
    }
    const adsRaw = s.ads;
    const adsA = ease(adsRaw);               // weiche Kurve für Position/Haltung
    const arc = Math.sin(Math.PI * clamp(adsRaw, 0, 1)); // 0 am Anfang/Ende, 1 in der Mitte → sanfter Bogen beim Anlegen
    // Basisposition
    const hip = HIP[this.current];
    const ap = this.adsPos();
    const pos = _p.set(
      lerp(hip.p[0], ap.x, adsA), lerp(hip.p[1], ap.y, adsA), lerp(hip.p[2], ap.z, adsA),
    );
    let rx = lerp(hip.r[0], 0, adsA), ry = lerp(hip.r[1], 0, adsA), rz = 0;
    pos.y += arc * 0.011; pos.x += arc * 0.006; rz += arc * 0.03; rx += arc * 0.02;

    // Kopfwippen / Atmung
    this.bob += dt * (6.5 + this.moveA * 4.5 + (s.sprint ? 3 : 0));
    const bobK = (1 - adsA * 0.85);
    const sw = Math.sin(this.bob), sw2 = Math.sin(this.bob * 2);
    const bobAmp = this.moveA * bobK * (1 - this.sprintA * 0.2) * this.bobScale;
    pos.x += sw * 0.0065 * bobAmp;
    pos.y += (Math.abs(sw2) * 0.0045 - 0.002) * bobAmp + Math.sin(s.time * 1.35) * 0.0009 * (1 - adsA * 0.7);
    pos.z += sw2 * 0.002 * bobAmp;
    rz += sw * 0.012 * bobAmp; ry += sw * 0.01 * bobAmp;
    // Atmung im Zielmodus (leichtes, langsames Wandern der Waffe)
    const br = adsA * (1 - this.moveA * 0.5);
    pos.x += Math.sin(s.time * 1.15) * 0.0006 * br; pos.y += Math.sin(s.time * 1.6 + 1.0) * 0.0009 * br;
    rx += Math.sin(s.time * 1.6 + 1.0) * 0.0017 * br; ry += Math.sin(s.time * 1.15) * 0.0013 * br;
    // Verzögerung beim Umsehen
    pos.x += -s.swayX * 0.0016 * (1 - adsA * 0.6);
    pos.y += s.swayY * 0.0012 * (1 - adsA * 0.6);
    ry += -s.swayX * 0.0045; rx += s.swayY * 0.0035; rz += -s.swayX * 0.0035;
    // Sprint-Haltung
    pos.x += -0.075 * this.sprintA; pos.y += -0.07 * this.sprintA; pos.z += 0.03 * this.sprintA;
    rx += -0.32 * this.sprintA; ry += 0.62 * this.sprintA; rz += 0.22 * this.sprintA;
    pos.x += Math.sin(this.bob * 0.5) * 0.012 * this.sprintA; pos.y += Math.abs(Math.sin(this.bob)) * 0.014 * this.sprintA;
    // Luft / Kauern
    pos.y += -0.015 * this.airA; rx += 0.04 * this.airA;
    pos.y += 0.012 * s.crouch; pos.x += -0.006 * s.crouch;
    // Wand
    if (s.wallPush > 0.01) { pos.z += 0.12 * s.wallPush; pos.y += -0.05 * s.wallPush; rx += 0.7 * s.wallPush; ry += -0.35 * s.wallPush; }
    // Federn
    this.spring(this.kz, dt, 220, 22); this.spring(this.kr, dt, 190, 17); this.spring(this.ky, dt, 190, 17); this.spring(this.kroll, dt, 170, 16);
    pos.z += this.kz.x * (1 - adsA * 0.45);
    rx += this.kr.x * (1 - adsA * 0.3); ry += this.ky.x; rz += this.kroll.x;
    pos.x += this.bump.x; pos.y += this.bump.y; pos.z += this.bump.z;
    // Animationsoffsets
    pos.x += ch.wx ?? 0; pos.y += (ch.wy ?? 0); pos.z += ch.wz ?? 0;
    rx += ch.wrx ?? 0; ry += ch.wry ?? 0; rz += ch.wrz ?? 0;
    if (this.debugPose) { pos.set(...this.debugPose.p); rx = this.debugPose.r[0]; ry = this.debugPose.r[1]; rz = this.debugPose.r[2]; }
    this.wn.position.copy(pos);
    this.wn.rotation.set(rx, ry, rz, 'YXZ');
    this.wn.scale.setScalar(lerp(1, ADS_SCALE, adsA));
    this.wn.updateMatrix();
    // Beim Zielen rückt die Nahclip-Ebene vor: das dem Auge zu nahe Schaftende verdeckt so nicht die Bildmitte
    const vmCam = this.camera as THREE.PerspectiveCamera;
    const nearWant = 0.01 + (this.current === 'sr' ? 0.1 : 0.17) * adsA;
    if (Math.abs(vmCam.near - nearWant) > 0.003) { vmCam.near = nearWant; vmCam.updateProjectionMatrix(); }

    // Bewegliche Teile
    const n = g.nodes;
    if (n.mag) { n.mag.visible = (ch.mag ?? 1) >= 0.5; n.mag.position.y = (this.current === 'ar' ? -0.055 : -0.03) + (ch.magY ?? 0); }
    if (n.charge) n.charge.position.z = 0.095 + (ch.charge ?? 0);
    if (n.pump) n.pump.position.z = -0.28 + (ch.pump ?? 0);
    if (n.bolt && this.current === 'sr') { n.bolt.position.z = 0.06 + (ch.bolt ?? 0); }
    if (n.handle) n.handle.rotation.z = ch.handle ?? 0;
    if (g.reticle) g.reticle.visible = true;

    // Mündungsfeuer
    if (this.flashT > 0) {
      this.flashT -= dt;
      const k = clamp(this.flashT / 0.055, 0, 1);
      for (const m of this.flashMats) m.opacity = k;
      this.flashLight.intensity = 3.2 * k * k;
      if (this.flashT <= 0) { this.flashGroup.visible = false; this.flashLight.intensity = 0; }
    }
    this.positionFlashLight();

    this.updateHands(dt, s, adsA);
    this.updateDrops(dt);
    this.handMag.visible = (ch.hm ?? 0) >= 0.5 && this.current !== 'sg';
    this.handShell.visible = (ch.hm ?? 0) >= 0.5 && this.current === 'sg';
    this.root.visible = !this.hidden;
  }

  private positionFlashLight(): void {
    // Position in Kameraraum: Waffenmatrix * Mündungsposition
    _v.copy(this.gun.muzzle.position);
    _v.applyMatrix4(this.wn.matrix);
    this.flashLight.position.copy(_v).add(_v2.set(0, 0.02, 0.12));
  }

  private spring(s: Spring, dt: number, k: number, c: number): void {
    const n = Math.ceil(dt / 0.008);
    const h = dt / n;
    for (let i = 0; i < n; i++) { s.v += (-k * s.x - c * s.v) * h; s.x += s.v * h; }
  }

  private handleEvent(ev: string): void {
    if (ev === 'magOut' && (this.current === 'ar' || this.current === 'sr')) this.dropMag();
  }

  private dropMag(): void {
    const n = this.gun.nodes.mag; if (!n) return;
    const holder = new THREE.Group();
    for (const c of n.children) holder.add((c as THREE.Mesh).clone());
    // Position in Kameraraum
    _m.copy(this.wn.matrix).multiply(_m2.compose(n.position, n.quaternion, n.scale));
    holder.applyMatrix4(_m);
    this.root.add(holder);
    this.drops.push({ mesh: holder, v: new THREE.Vector3(rnd(-0.1, 0.2), -0.5, rnd(0.0, 0.3)), w: new THREE.Vector3(rnd(-3, 3), rnd(-2, 2), rnd(-4, 4)), life: 0.9 });
  }

  private updateDrops(dt: number): void {
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.life -= dt; d.v.y -= 7 * dt;
      d.mesh.position.addScaledVector(d.v, dt);
      d.mesh.rotation.x += d.w.x * dt; d.mesh.rotation.y += d.w.y * dt; d.mesh.rotation.z += d.w.z * dt;
      if (d.life <= 0) { this.root.remove(d.mesh); this.drops.splice(i, 1); }
    }
  }

  /** Handposition in Kameraraum aus Waffen-Pose. */
  private toCam(h: HandPose, dz = 0, dx = 0, dy = 0): void {
    _p.set(h.pos.x + dx, h.pos.y + dy, h.pos.z + dz).applyMatrix4(this.wn.matrix);
    _f.copy(h.finger).transformDirection(this.wn.matrix);
    _q.copy(h.palm).transformDirection(this.wn.matrix);
  }

  private blendedHand(chain: string[], idx: number, out: { p: THREE.Vector3; f: THREE.Vector3; q: THREE.Vector3 }, offs: (name: string) => [number, number, number]): void {
    const clampIdx = clamp(idx, 0, chain.length - 1);
    const i0 = Math.floor(clampIdx), i1 = Math.min(chain.length - 1, i0 + 1), t = clampIdx - i0;
    const get = (name: string, p: THREE.Vector3, f: THREE.Vector3, q: THREE.Vector3): void => {
      if (name === 'pouch') { p.copy(POUCH.pos); f.copy(POUCH.finger); q.copy(POUCH.palm); return; }
      const h = this.gun.hands[name];
      const o = offs(name);
      this.toCam(h, o[2], o[0], o[1]);
      p.copy(_p); f.copy(_f); q.copy(_q);
    };
    const p1 = new THREE.Vector3(), f1 = new THREE.Vector3(), q1 = new THREE.Vector3();
    get(chain[i0], out.p, out.f, out.q);
    if (t > 0.001 && i1 !== i0) {
      get(chain[i1], p1, f1, q1);
      out.p.lerp(p1, t); out.f.lerp(f1, t).normalize(); out.q.lerp(q1, t).normalize();
    }
  }

  private lhOut = { p: new THREE.Vector3(), f: new THREE.Vector3(), q: new THREE.Vector3() };
  private rhOut = { p: new THREE.Vector3(), f: new THREE.Vector3(), q: new THREE.Vector3() };

  private updateHands(dt: number, s: VMInput, adsA: number): void {
    const ch = this.ch;
    const w = this.current;
    const lChain = w === 'ar' ? ['fore', 'mag', 'pouch', 'charge'] : w === 'sg' ? ['fore', 'shell', 'pouch'] : ['fore', 'mag', 'pouch'];
    const rChain = w === 'sr' ? ['grip', 'bolt'] : ['grip'];
    const lh = ch.lh ?? 0, rh = ch.rh ?? 0;
    // Offsets durch bewegte Bauteile
    const lOff = (name: string): [number, number, number] => {
      if (name === 'fore' && w === 'sg') return [0, 0, ch.pump ?? 0];
      if (name === 'charge') return [0, 0, ch.charge ?? 0];
      return [0, 0, 0];
    };
    const rOff = (name: string): [number, number, number] => {
      if (name === 'bolt') {
        const h = ch.handle ?? 0;
        return [-0.012 * Math.sin(h) + 0.0, 0.03 * (Math.sin(h) - 0.0) * 0.5, (ch.bolt ?? 0)];
      }
      return [0, 0, 0];
    };
    this.blendedHand(lChain, lh, this.lhOut, lOff);
    this.blendedHand(rChain, rh, this.rhOut, rOff);
    const A = this.arms;
    // Schulterpunkte
    const shR = _v.set(0.21, -0.36, 0.2), shL = _v2.set(-0.21, -0.36, 0.2);
    A.right.solve(shR.clone(), this.rhOut.p, new THREE.Vector3(0.35, -1, 0.15));
    A.left.solve(shL.clone(), this.lhOut.p, new THREE.Vector3(-0.45, -1, 0.1));
    A.right.hand.place(this.rhOut.p, this.rhOut.f, this.rhOut.q);
    A.left.hand.place(this.lhOut.p, this.lhOut.f, this.lhOut.q);
    // Finger
    const lc = ch.lhCurl ?? 0.75;
    const trig = clamp(this.trigAmt, 0, 1);
    this.trigAmt = damp(this.trigAmt, s.firing ? 1 : 0, s.firing ? 40 : 18, dt);
    const gripCurl = w === 'sr' && rh > 0.5 ? 0.45 : 0.8;
    A.right.hand.setPose(gripCurl, w === 'sr' && rh > 0.5 ? 0.4 : 0.32 + trig * 0.28, w === 'sr' && rh > 0.5 ? 0.3 : 0.55);
    A.left.hand.setPose(lc, lc * 0.95, lh > 1.5 ? 0.2 : 0.35);
    void adsA;
  }
  private trigAmt = 0;

  /** Position eines Waffenpunktes (Mündung/Auswurf) als Welt-Punkt der Hauptkamera. */
  worldPoint(obj: THREE.Object3D, mainCam: THREE.PerspectiveCamera, out: THREE.Vector3): THREE.Vector3 {
    this.wn.updateMatrix();
    // Kameraraum-Position aus Waffenmatrix (Hierarchie: wn → gun root → ... → obj)
    _v.set(0, 0, 0);
    let o: THREE.Object3D | null = obj;
    _m.identity();
    const chain: THREE.Object3D[] = [];
    while (o && o !== this.wn) { chain.push(o); o = o.parent; }
    for (let i = chain.length - 1; i >= 0; i--) { chain[i].updateMatrix(); _m.multiply(chain[i].matrix); }
    _m2.copy(this.wn.matrix).multiply(_m);
    _v.setFromMatrixPosition(_m2);
    // Projektion der VM-Kamera → Rückprojektion mit Hauptkamera (gleiche Bildschirmposition)
    const vmCam = this.camera as THREE.PerspectiveCamera;
    const d = -_v.z;
    const ndcX = (_v.x / d) * vmCam.projectionMatrix.elements[0];
    const ndcY = (_v.y / d) * vmCam.projectionMatrix.elements[5];
    const vx = (ndcX / mainCam.projectionMatrix.elements[0]) * d;
    const vy = (ndcY / mainCam.projectionMatrix.elements[5]) * d;
    out.set(vx, vy, _v.z);
    return mainCam.localToWorld(out);
  }
}

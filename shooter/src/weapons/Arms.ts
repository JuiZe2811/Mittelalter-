import * as THREE from 'three';
import type { MaterialLib } from '../render/Materials';
import { GLOVES, SLEEVES } from '../systems/Unlocks';

const Y = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _m = new THREE.Matrix4();

function capsule(r: number, len: number): THREE.BufferGeometry {
  const g = new THREE.CapsuleGeometry(r, Math.max(0.001, len - 2 * r), 4, 8);
  g.translate(0, len / 2, 0);
  return g;
}

/** Hand mit Fingergelenken (Handfläche = +Z, Finger = +Y, Daumen = ±X). */
export class HandRig {
  readonly root = new THREE.Group();
  readonly fingers: THREE.Object3D[][] = [];
  readonly thumb: THREE.Object3D[] = [];
  private thumbBase: THREE.Object3D;
  /** Zeigefinger separat steuerbar (Abzug) */
  curl = 0.7; index = 0.7; thumbCurl = 0.5;

  constructor(readonly side: 1 | -1, glove: THREE.Material, accent: THREE.Material) {
    const s = side;
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.088, 0.032), glove);
    palm.position.set(0, 0.044, 0);
    // abgerundete Optik der Handfläche
    this.root.add(palm);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.008), accent);
    back.position.set(0, 0.05, -0.019);
    this.root.add(back);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.04, 0.05, 14), accent);
    cuff.position.set(0, -0.012, 0);
    this.root.add(cuff);
    const xs = [0.029, 0.0095, -0.0095, -0.028];
    const lens: [number, number, number][] = [[0.041, 0.027, 0.021], [0.045, 0.03, 0.022], [0.042, 0.028, 0.021], [0.034, 0.022, 0.018]];
    for (let i = 0; i < 4; i++) {
      const chain: THREE.Object3D[] = [];
      let parent: THREE.Object3D = this.root;
      for (let j = 0; j < 3; j++) {
        const o = new THREE.Group();
        o.position.set(j === 0 ? xs[i] * s : 0, j === 0 ? 0.088 : lens[i][j - 1], 0);
        const r = 0.0092 - j * 0.0007 - (i === 3 ? 0.001 : 0);
        const mesh = new THREE.Mesh(capsule(r, lens[i][j] + r), glove);
        o.add(mesh);
        parent.add(o); chain.push(o); parent = o;
      }
      this.fingers.push(chain);
    }
    // Daumen
    this.thumbBase = new THREE.Group();
    this.thumbBase.position.set(0.04 * s, 0.022, 0.005);
    this.root.add(this.thumbBase);
    const t1 = new THREE.Group(); t1.add(new THREE.Mesh(capsule(0.0105, 0.045), glove));
    const t2 = new THREE.Group(); t2.position.y = 0.04; t2.add(new THREE.Mesh(capsule(0.0095, 0.034), glove));
    this.thumbBase.add(t1); t1.add(t2);
    this.thumb.push(t1, t2);
    this.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.frustumCulled = false; } });
    this.setPose(0.7, 0.7, 0.5);
  }

  /** curl: Finger 2–4, index: Zeigefinger (Abzug), thumb: Daumen (alle 0..1) */
  setPose(curl: number, index: number, thumb: number): void {
    this.curl = curl; this.index = index; this.thumbCurl = thumb;
    const s = this.side;
    for (let i = 0; i < 4; i++) {
      const c = i === 0 ? index : curl * (1 - i * 0.04);
      const ch = this.fingers[i];
      ch[0].rotation.set(c * 1.25 + 0.05, 0, -s * (i - 1.5) * -0.045 * (1 - c));
      ch[1].rotation.x = c * 1.5;
      ch[2].rotation.x = c * 0.95;
    }
    // Daumen: seitlich ausgestellt (0) bis über die Handfläche geschlagen (1)
    this.thumbBase.rotation.set(0.25 + thumb * 0.5, -s * (0.35 - thumb * 0.55), -s * (0.95 - thumb * 0.8));
    this.thumb[0].rotation.x = 0.1 + thumb * 0.55;
    this.thumb[1].rotation.x = 0.1 + thumb * 0.85;
  }

  /** Handgelenk-Raum aus Wunschvektoren setzen. */
  place(pos: THREE.Vector3, finger: THREE.Vector3, palm: THREE.Vector3): void {
    _b.copy(finger).normalize();
    _c.copy(palm).addScaledVector(_b, -palm.dot(_b)).normalize();
    _a.crossVectors(_b, _c);
    _m.makeBasis(_a, _b, _c);
    this.root.position.copy(pos);
    this.root.quaternion.setFromRotationMatrix(_m);
  }
}

/** Zwei-Knochen-IK für starre Arm-Segmente. */
export class ArmRig {
  readonly root = new THREE.Group();
  readonly upper: THREE.Mesh;
  readonly fore: THREE.Mesh;
  readonly elbowBall: THREE.Mesh;
  readonly hand: HandRig;
  readonly shoulder = new THREE.Vector3();
  readonly elbow = new THREE.Vector3();
  l1 = 0.31; l2 = 0.27;

  constructor(readonly side: 1 | -1, sleeve: THREE.Material, glove: THREE.Material, accent: THREE.Material) {
    const g1 = new THREE.CylinderGeometry(0.047, 0.043, 1, 14, 1, false); g1.translate(0, 0.5, 0);
    const g2 = new THREE.CylinderGeometry(0.043, 0.036, 1, 14, 1, false); g2.translate(0, 0.5, 0);
    for (const g of [g1, g2]) {
      const uv = g.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 9, uv.getY(i) * 4);
    }
    this.upper = new THREE.Mesh(g1, sleeve);
    this.fore = new THREE.Mesh(g2, sleeve);
    this.elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 10), sleeve);
    this.hand = new HandRig(side, glove, accent);
    for (const o of [this.upper, this.fore, this.elbowBall]) { o.frustumCulled = false; this.root.add(o); }
    this.root.add(this.hand.root);
  }

  /** wrist: Zielpunkt des Handgelenks; pole: Richtung, in die der Ellbogen ausweicht. */
  solve(shoulder: THREE.Vector3, wrist: THREE.Vector3, pole: THREE.Vector3): void {
    const l1 = this.l1, l2 = this.l2;
    _a.subVectors(wrist, shoulder);
    let d = _a.length();
    const maxReach = l1 + l2 - 0.004;
    if (d > maxReach) { // Ziel außer Reichweite: Schulter virtuell nachziehen, damit die Hand nie abreißt
      shoulder = _c.copy(wrist).addScaledVector(_a.normalize(), -maxReach);
      d = maxReach;
    }
    this.shoulder.copy(shoulder);
    d = Math.max(d, 0.08);
    _a.subVectors(wrist, shoulder).normalize();
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    _b.copy(pole).addScaledVector(_a, -pole.dot(_a)).normalize();
    this.elbow.copy(shoulder).addScaledVector(_a, a).addScaledVector(_b, h);
    this.seg(this.upper, shoulder, this.elbow);
    this.seg(this.fore, this.elbow, wrist);
    this.elbowBall.position.copy(this.elbow);
  }

  private seg(m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3): void {
    _b.subVectors(b, a);
    const len = _b.length();
    m.position.copy(a);
    m.scale.set(1, Math.max(0.001, len), 1);
    m.quaternion.setFromUnitVectors(Y, _b.multiplyScalar(1 / Math.max(len, 1e-5)));
  }
}

export interface ArmSet { root: THREE.Group; left: ArmRig; right: ArmRig; materials: THREE.Material[] }

/** Baut beide Arme gemäß Ausrüstungsauswahl (Handschuhe, Ärmel). */
export function buildArms(lib: MaterialLib, gloveId: string, sleeveId: string): ArmSet {
  const gl = GLOVES.find((g) => g.id === gloveId) ?? GLOVES[0];
  const sl = SLEEVES.find((s) => s.id === sleeveId) ?? SLEEVES[0];
  const glove = lib.variant('rubber', { color: new THREE.Color(gl.color).getHex(), env: 0.5, roughness: 0.9, normalScale: 0.6 });
  const accent = lib.variant('rubber', { color: new THREE.Color(gl.accent ?? gl.color).getHex(), env: 0.5, roughness: 0.9, normalScale: 0.6 });
  let sleeve: THREE.MeshStandardMaterial;
  switch (sl.pattern) {
    case 'camo-desert': sleeve = lib.variant('camoDesert', { color: 0xffffff, env: 0.4 }); break;
    case 'camo-wood': sleeve = lib.variant('camoWood', { color: 0xffffff, env: 0.4 }); break;
    case 'camo-urban': sleeve = lib.variant('camoUrban', { color: 0xffffff, env: 0.4 }); break;
    default: sleeve = lib.variant('burlap', { color: new THREE.Color(sl.color).getHex(), env: 0.4, roughness: 1, normalScale: 0.5 });
  }
  const root = new THREE.Group();
  const left = new ArmRig(-1, sleeve, glove, accent);
  const right = new ArmRig(1, sleeve, glove, accent);
  root.add(left.root, right.root);
  return { root, left, right, materials: [glove, accent, sleeve] };
}

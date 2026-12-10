import * as THREE from 'three';
import { GunBuilder, type Rot } from './GunBuilder';
import type { MaterialLib } from '../render/Materials';
import { WEAPON_SKINS, OPTICS } from '../systems/Unlocks';
import { reticleTex } from '../render/Sprites';
import type { WeaponId } from './WeaponDefs';

export interface GunMats {
  metal: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  poly: THREE.MeshStandardMaterial;
  skin: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
  lens: THREE.MeshStandardMaterial;
  /** wie dark, aber doppelseitig (offene Röhren) */
  darkDS: THREE.MeshStandardMaterial;
  red: THREE.MeshStandardMaterial;
  glow: THREE.MeshBasicMaterial;
}

/** Hand-Ausrichtungspunkt: Handgelenk-Position + Richtung der gestreckten Finger + Handflächen-Normale (Waffen-Raum). */
export interface HandPose { pos: THREE.Vector3; finger: THREE.Vector3; palm: THREE.Vector3 }

export interface GunModel {
  id: WeaponId;
  root: THREE.Group;
  nodes: Record<string, THREE.Group>;
  markers: Record<string, THREE.Object3D>;
  hands: Record<string, HandPose>;
  /** Visierlinie (Waffen-Raum) und Abstand zum Auge beim Zielen */
  sight: THREE.Vector3;
  sightDist: number;
  muzzle: THREE.Object3D;
  eject: THREE.Object3D;
  /** Länge für Kollision/Wegdrücken (Wandnähe) */
  length: number;
  reticle?: THREE.Mesh;
  magGeo?: THREE.BufferGeometry;
}

export function makeGunMats(lib: MaterialLib, skinId: string): GunMats {
  const sk = WEAPON_SKINS.find((s) => s.id === skinId) ?? WEAPON_SKINS[0];
  const metal = lib.variant('gunmetal', { roughness: 1.15, metalness: 0.85, env: 0.9, normalScale: 0.25 });
  metal.color.setRGB(3.4, 3.45, 3.55);
  const dark = lib.variant('gunmetal', { roughness: 1.3, metalness: 0.8, env: 0.75, normalScale: 0.25 });
  dark.color.setRGB(1.5, 1.52, 1.6);
  const poly = lib.variant('polymer', { color: 0x4a4d52, env: 0.6, normalScale: 0.18 });
  let skin: THREE.MeshStandardMaterial;
  switch (sk.pattern) {
    case 'camo-wood': skin = lib.variant('camoWood', { color: 0xffffff, env: 0.7 }); break;
    case 'camo-urban': skin = lib.variant('camoUrban', { color: 0xffffff, env: 0.7 }); break;
    case 'camo-desert': skin = lib.variant('camoDesert', { color: 0xffffff, env: 0.7 }); break;
    case 'camo-arctic': skin = lib.variant('camoUrban', { color: 0xe9eef2, env: 0.8 }); break;
    case 'carbon': skin = lib.variant('carbon', { color: 0xffffff, env: 1.0 }); break;
    case 'gold': skin = lib.variant('gunmetal', { color: 0xe0b552, metalness: 1, roughness: 0.55, env: 1.8 }); break;
    default: skin = lib.variant('polymer', { color: new THREE.Color(sk.color ?? '#1b1d20').multiplyScalar(1.7).getHex(), env: 0.6, normalScale: 0.18 });
  }
  const brass = lib.register(new THREE.MeshStandardMaterial({ color: 0xc79a45, roughness: 0.35, metalness: 1 }), 1.5);
  const rubber = lib.register(new THREE.MeshStandardMaterial({ color: 0x141415, roughness: 0.95, metalness: 0 }), 0.3);
  // Visierglas: fast durchsichtig, damit die Sicht aufs Ziel frei bleibt (nur ein Hauch Spiegelung)
  const lens = lib.register(new THREE.MeshStandardMaterial({ color: 0x1a2a36, roughness: 0.04, metalness: 0.2, transparent: true, opacity: 0.07, depthWrite: false }), 3);
  const darkDS = lib.register(dark.clone(), 0.75);
  darkDS.side = THREE.DoubleSide;
  const red = lib.register(new THREE.MeshStandardMaterial({ color: 0x8b1a14, roughness: 0.5, metalness: 0 }), 0.5);
  const glow = new THREE.MeshBasicMaterial({ color: 0xff3a2a, toneMapped: false });
  return { metal, dark, poly, skin, brass, rubber, lens, darkDS, red, glow };
}

function hand(pos: [number, number, number], finger: [number, number, number], palm: [number, number, number]): HandPose {
  return { pos: new THREE.Vector3(...pos), finger: new THREE.Vector3(...finger).normalize(), palm: new THREE.Vector3(...palm).normalize() };
}

function reticle(kind: 'reddot' | 'holo' | 'acog', size: number, pos: [number, number, number]): THREE.Mesh {
  const m = new THREE.MeshBasicMaterial({ map: reticleTex(kind), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  m.color.setRGB(2.6, 2.6, 2.6);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m);
  mesh.position.set(...pos);
  mesh.renderOrder = 5; mesh.frustumCulled = false;
  return mesh;
}

/* ─────────────────────────── Sturmgewehr ─────────────────────────── */
export function buildAR(m: GunMats, optic: string): GunModel {
  const b = new GunBuilder();
  b.node('mag', 'root', 0, -0.055, -0.045);
  b.node('charge', 'root', 0, 0.04, 0.095);
  b.node('bolt', 'root', 0, 0.016, -0.02);
  // Gehäuse
  b.box('root', m.skin, 0.04, 0.054, 0.27, 0, 0.012, -0.045, [0, 0, 0], 0.4, 0.5);
  b.box('root', m.skin, 0.04, 0.05, 0.2, 0, -0.04, 0.0, [0, 0, 0], 0.4, 0.5);
  b.box('root', m.skin, 0.037, 0.045, 0.075, 0, -0.07, -0.045, [0, 0, 0], 0.4, 0.4);
  b.box('root', m.dark, 0.0415, 0.004, 0.265, 0, -0.015, -0.045, [0, 0, 0], 0.2); // Trennfuge
  // Auswurffenster und Staubabdeckung
  b.box('root', m.dark, 0.003, 0.02, 0.05, 0.0205, 0.016, -0.02);
  b.box('root', m.metal, 0.004, 0.006, 0.04, 0.0215, 0.003, -0.02);
  // Obere Schiene
  b.slab('root', m.metal, -0.011, 0.0385, -0.505, 0.011, 0.047, 0.095);
  for (let i = 0; i < 31; i++) b.box('root', m.dark, 0.024, 0.0025, 0.007, 0, 0.0475, -0.49 + i * 0.019);
  // Handschutz
  b.box('root', m.skin, 0.048, 0.054, 0.33, 0, 0.002, -0.345, [0, 0, 0], 0.4, 0.5);
  b.box('root', m.metal, 0.004, 0.014, 0.28, 0.0265, 0.002, -0.35);
  b.box('root', m.metal, 0.004, 0.014, 0.28, -0.0265, 0.002, -0.35);
  b.box('root', m.metal, 0.016, 0.006, 0.26, 0, -0.027, -0.35);
  for (let i = 0; i < 6; i++) {
    b.box('root', m.dark, 0.0505, 0.012, 0.014, 0, 0.012, -0.22 - i * 0.045);
    b.box('root', m.dark, 0.0505, 0.012, 0.014, 0, -0.012, -0.24 - i * 0.045);
  }
  b.cyl('root', m.dark, 0.0245, 0.0245, 0.012, 0, 0.002, -0.185, 'z', 14); // Delta-Ring
  // Lauf, Gasblock, Korn, Mündungsfeuerdämpfer
  b.cyl('root', m.metal, 0.0085, 0.0085, 0.16, 0, 0.004, -0.58, 'z', 12, 0.2);
  b.box('root', m.dark, 0.02, 0.024, 0.036, 0, 0.012, -0.505);
  b.box('root', m.dark, 0.014, 0.05, 0.022, 0, 0.04, -0.505);
  b.box('root', m.metal, 0.0035, 0.022, 0.004, 0, 0.074, -0.505);
  b.cyl('root', m.dark, 0.0115, 0.0115, 0.07, 0, 0.004, -0.655, 'z', 14, 0.2);
  b.cyl('root', m.metal, 0.0125, 0.0125, 0.008, 0, 0.004, -0.62, 'z', 14);
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + Math.PI / 2; b.box('root', m.dark, 0.003, 0.012, 0.03, Math.cos(a) * 0.0115, 0.004 + Math.sin(a) * 0.0115, -0.67, [0, 0, a - Math.PI / 2]); }
  // Pistolengriff, Abzugsbügel, Abzug
  b.box('root', m.poly, 0.033, 0.105, 0.044, 0, -0.118, 0.1, [-0.36, 0, 0], 0.15, 0.6);
  for (let i = 0; i < 5; i++) b.box('root', m.rubber, 0.0345, 0.005, 0.046, 0, -0.095 - i * 0.017, 0.1 + 0.0 + i * 0.0, [-0.36, 0, 0]);
  b.box('root', m.dark, 0.006, 0.008, 0.075, 0, -0.1, 0.046);
  b.box('root', m.dark, 0.006, 0.045, 0.006, 0, -0.078, 0.01);
  b.box('root', m.metal, 0.006, 0.03, 0.009, 0, -0.082, 0.032, [-0.35, 0, 0]);
  // Schaft
  b.cyl('root', m.metal, 0.0165, 0.0165, 0.2, 0, -0.002, 0.2, 'z', 12, 0.2);
  b.box('root', m.poly, 0.04, 0.072, 0.16, 0, -0.014, 0.27, [0.07, 0, 0], 0.2, 0.7);
  b.box('root', m.rubber, 0.042, 0.082, 0.02, 0, -0.016, 0.356, [0.07, 0, 0]);
  b.box('root', m.dark, 0.012, 0.018, 0.03, 0, -0.058, 0.2);
  // Gehäuse-Details
  b.cyl('root', m.metal, 0.005, 0.005, 0.008, 0.0215, -0.03, 0.0, 'x', 10); // Magazinhalter
  b.box('root', m.dark, 0.006, 0.014, 0.012, 0.022, -0.048, 0.015); // Sicherungshebel
  b.box('root', m.metal, 0.01, 0.02, 0.01, 0.0, -0.063, 0.093 - 0.14); // Magazinauslöser-Bereich
  // Ladegriff
  b.box('charge', m.dark, 0.022, 0.01, 0.045, 0, 0, 0.02);
  b.box('charge', m.metal, 0.03, 0.006, 0.012, 0, 0.004, 0.044);
  // Verschlussträger-Sichtfläche im Fenster
  b.box('bolt', m.metal, 0.004, 0.012, 0.03, 0.0195, 0.0, 0.0);
  // Magazin (gebogen)
  b.box('mag', m.dark, 0.027, 0.09, 0.05, 0, -0.045, 0, [0, 0, 0], 0.15, 0.5);
  b.box('mag', m.dark, 0.027, 0.075, 0.05, 0, -0.12, 0.012, [-0.14, 0, 0], 0.15, 0.5);
  b.box('mag', m.metal, 0.03, 0.01, 0.054, 0, -0.16, 0.02, [-0.14, 0, 0]);
  for (let i = 0; i < 5; i++) b.box('mag', m.metal, 0.0285, 0.003, 0.0508, 0, -0.025 - i * 0.025, i > 2 ? 0.006 : 0);
  // Optik – Rahmen bewusst dünn und das Glas durchsichtig, damit das Ziel beim Zielen frei sichtbar bleibt.
  // sightDist = Augenabstand zur Visierlinie (ADS); größer = Waffe wirkt kleiner und verdeckt weniger.
  let sight = new THREE.Vector3(0, 0.075, 0.058), sightDist = 0.4;
  let ret: THREE.Mesh | undefined;
  const o = OPTICS.find((x) => x.id === optic)?.id ?? 'iron';
  if (o === 'iron') {
    // Diopter hinten (Ring um die Sichtöffnung) und Korn vorn; Visierlinie läuft durch die Öffnung auf die Kornspitze
    b.box('root', m.dark, 0.022, 0.016, 0.03, 0, 0.0555, 0.058);
    b.box('root', m.dark, 0.0045, 0.03, 0.012, 0.0085, 0.0745, 0.058);
    b.box('root', m.dark, 0.0045, 0.03, 0.012, -0.0085, 0.0745, 0.058);
    b.box('root', m.dark, 0.022, 0.004, 0.012, 0, 0.0915, 0.058);
    sight = new THREE.Vector3(0, 0.0775, 0.058); sightDist = 0.44;
  } else if (o === 'reddot') {
    // Schlankes Rotpunktvisier: dünner Rahmen, offenes Fenster
    b.box('root', m.metal, 0.03, 0.012, 0.06, 0, 0.0535, -0.01);
    b.box('root', m.dark, 0.032, 0.006, 0.05, 0, 0.0865, -0.015);
    b.box('root', m.dark, 0.005, 0.03, 0.05, 0.0145, 0.0715, -0.015);
    b.box('root', m.dark, 0.005, 0.03, 0.05, -0.0145, 0.0715, -0.015);
    b.box('root', m.dark, 0.034, 0.012, 0.016, 0, 0.0585, 0.026);
    b.cyl('root', m.metal, 0.0045, 0.0045, 0.008, 0.0195, 0.0715, -0.015, 'x', 10);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.024, 0.026), m.lens); gl.position.set(0, 0.0715, -0.0405); gl.rotation.y = Math.PI; m.lens.side = THREE.DoubleSide;
    b.nodes.root.add(gl);
    ret = reticle('reddot', 0.02, [0, 0.0715, -0.04]);
    b.nodes.root.add(ret);
    sight = new THREE.Vector3(0, 0.0715, -0.035); sightDist = 0.5;
  } else if (o === 'holo') {
    b.box('root', m.metal, 0.034, 0.012, 0.08, 0, 0.0535, -0.012);
    b.box('root', m.dark, 0.042, 0.006, 0.07, 0, 0.0925, -0.012);
    b.box('root', m.dark, 0.005, 0.034, 0.07, 0.0195, 0.0745, -0.012);
    b.box('root', m.dark, 0.005, 0.034, 0.07, -0.0195, 0.0745, -0.012);
    b.box('root', m.dark, 0.044, 0.012, 0.024, 0, 0.06, 0.034);
    b.box('root', m.dark, 0.036, 0.004, 0.003, 0, 0.0895, -0.047);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.034, 0.03), m.lens); gl.position.set(0, 0.0745, -0.0475); gl.rotation.y = Math.PI;
    b.nodes.root.add(gl);
    ret = reticle('holo', 0.036, [0, 0.0745, -0.046]);
    b.nodes.root.add(ret);
    sight = new THREE.Vector3(0, 0.0745, -0.046); sightDist = 0.5;
  } else {
    // ACOG: offener Tubus (Blick durch die Röhre), kein massiver Deckel vor dem Auge
    b.box('root', m.dark, 0.034, 0.03, 0.1, 0, 0.0575, -0.02);
    b.cyl('root', m.darkDS, 0.0215, 0.0215, 0.12, 0, 0.088, -0.02, 'z', 20, 0.2, true);
    b.cyl('root', m.darkDS, 0.0275, 0.0215, 0.04, 0, 0.088, -0.1, 'z', 20, 0.25, true);
    b.cyl('root', m.darkDS, 0.0245, 0.0245, 0.02, 0, 0.088, 0.054, 'z', 20, 0.25, true);
    b.cyl('root', m.metal, 0.0095, 0.0095, 0.012, 0.0285, 0.088, -0.02, 'x', 10);
    b.box('root', m.dark, 0.01, 0.012, 0.08, 0, 0.113, -0.02);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(0.0205, 20), m.lens); gl.position.set(0, 0.088, -0.12); gl.rotation.y = Math.PI;
    b.nodes.root.add(gl);
    ret = reticle('acog', 0.03, [0, 0.088, 0.03]);
    b.nodes.root.add(ret);
    sight = new THREE.Vector3(0, 0.088, 0.03); sightDist = 0.46;
  }
  b.build();
  const muzzle = b.marker('muzzle', 0, 0.004, -0.695);
  const eject = b.marker('eject', 0.024, 0.014, -0.02);
  b.marker('grip', 0, 0, 0);
  const hands: Record<string, HandPose> = {
    grip: hand([0.04, -0.1, 0.152], [0, -0.28, -1], [-1, 0, -0.1]),
    fore: hand([-0.075, -0.052, -0.35], [0.98, 0.0, -0.12], [0, 1, 0]),
    mag: hand([-0.058, -0.105, -0.04], [0.75, 0.1, 0.0], [0, 1, 0.15]),
    charge: hand([-0.045, 0.06, 0.11], [0.9, 0.0, -0.3], [0, -1, 0.0]),
  };
  return { id: 'ar', root: b.root, nodes: b.nodes, markers: b.markers, hands, sight, sightDist, muzzle, eject, length: 0.72, reticle: ret };
}

/* ─────────────────────────── Schrotflinte ─────────────────────────── */
export function buildShotgun(m: GunMats): GunModel {
  const b = new GunBuilder();
  b.node('pump', 'root', 0, -0.022, -0.28);
  b.node('bolt', 'root', 0, 0.0, 0);
  // Gehäuse
  b.box('root', m.dark, 0.045, 0.07, 0.25, 0, 0.0, 0.0, [0, 0, 0], 0.3, 0.6);
  b.box('root', m.metal, 0.0465, 0.012, 0.255, 0, 0.035, 0.0, [0, 0, 0], 0.3);
  b.box('root', m.dark, 0.003, 0.022, 0.08, 0.0235, 0.012, 0.0); // Auswurf
  b.box('root', m.metal, 0.004, 0.012, 0.055, 0.0245, 0.012, 0.0);
  b.box('root', m.dark, 0.032, 0.004, 0.06, 0, -0.037, -0.03); // Ladeöffnung
  // Lauf, Rippe, Magazinrohr
  b.cyl('root', m.dark, 0.0138, 0.0138, 0.6, 0, 0.026, -0.42, 'z', 14, 0.25);
  b.box('root', m.metal, 0.011, 0.005, 0.58, 0, 0.0425, -0.42);
  for (let i = 0; i < 18; i++) b.box('root', m.dark, 0.012, 0.0015, 0.004, 0, 0.0455, -0.14 - i * 0.03);
  b.cyl('root', m.metal, 0.0125, 0.0125, 0.52, 0, -0.012, -0.375, 'z', 12, 0.25);
  b.cyl('root', m.dark, 0.0165, 0.0165, 0.024, 0, -0.012, -0.655, 'z', 14);
  b.cyl('root', m.dark, 0.0148, 0.0148, 0.028, 0, 0.026, -0.73, 'z', 14);
  b.cyl('root', m.dark, 0.0185, 0.0185, 0.01, 0, 0.026, -0.72, 'z', 14);
  b.box('root', m.dark, 0.006, 0.014, 0.006, 0, 0.0535, -0.74);
  b.box('root', m.metal, 0.003, 0.012, 0.003, 0, 0.0645, -0.74);
  // Hitzeschutz
  b.box('root', m.dark, 0.03, 0.01, 0.3, 0, 0.052, -0.33, [0, 0, 0], 0.2);
  for (let i = 0; i < 8; i++) b.box('root', m.metal, 0.031, 0.0112, 0.008, 0, 0.052, -0.2 - i * 0.035);
  // Hinterschaft + Pistolengriff
  b.box('root', m.poly, 0.04, 0.09, 0.05, 0, -0.075, 0.07, [-0.3, 0, 0], 0.15, 0.6);
  b.box('root', m.poly, 0.042, 0.082, 0.3, 0, -0.012, 0.275, [0.045, 0, 0], 0.25, 0.6);
  b.box('root', m.rubber, 0.044, 0.1, 0.024, 0, -0.018, 0.435, [0.045, 0, 0]);
  b.box('root', m.dark, 0.044, 0.01, 0.06, 0, 0.032, 0.17);
  b.box('root', m.dark, 0.006, 0.008, 0.08, 0, -0.095, 0.02);
  b.box('root', m.dark, 0.006, 0.035, 0.006, 0, -0.078, -0.02);
  b.box('root', m.metal, 0.006, 0.03, 0.009, 0, -0.07, 0.018, [-0.35, 0, 0]);
  // Seitliche Patronen
  for (let i = 0; i < 6; i++) {
    b.cyl('root', m.red, 0.0098, 0.0098, 0.032, -0.0285, 0.0 + (i % 3) * 0.0, -0.065 + i * 0.022 - (i > 2 ? 0 : 0), 'y', 10);
    b.cyl('root', m.brass, 0.0102, 0.0102, 0.01, -0.0285, -0.0215, -0.065 + i * 0.022, 'y', 10);
  }
  b.box('root', m.dark, 0.004, 0.044, 0.15, -0.0252, 0.0, -0.01);
  // Pumpgriff
  b.box('pump', m.poly, 0.052, 0.046, 0.19, 0, 0, 0, [0, 0, 0], 0.15, 0.7);
  for (let i = 0; i < 7; i++) b.box('pump', m.rubber, 0.0535, 0.048, 0.007, 0, 0, -0.075 + i * 0.025);
  b.box('pump', m.dark, 0.03, 0.012, 0.2, 0, 0.026, 0);
  // Visier
  b.box('root', m.dark, 0.016, 0.02, 0.03, 0, 0.055, 0.075);
  b.box('root', m.dark, 0.0045, 0.02, 0.012, 0.0075, 0.068, 0.075);
  b.box('root', m.dark, 0.0045, 0.02, 0.012, -0.0075, 0.068, 0.075);
  b.build();
  const muzzle = b.marker('muzzle', 0, 0.026, -0.75);
  const eject = b.marker('eject', 0.026, 0.012, 0.0);
  b.marker('shellPort', 0, -0.045, -0.03);
  const hands: Record<string, HandPose> = {
    grip: hand([0.04, -0.07, 0.115], [0, -0.28, -1], [-1, 0, -0.1]),
    fore: hand([-0.07, -0.062, 0.0], [0.98, 0.0, -0.12], [0, 1, 0]),
    shell: hand([-0.045, -0.07, -0.01], [0.6, 0.6, -0.4], [0, 0.3, 1]),
    pumpRight: hand([0.04, -0.07, 0.115], [0, -0.28, -1], [-1, 0, -0.1]),
  };
  return { id: 'sg', root: b.root, nodes: b.nodes, markers: b.markers, hands, sight: new THREE.Vector3(0, 0.0705, 0.075), sightDist: 0.46, muzzle, eject, length: 0.85 };
}

/* ─────────────────────────── Scharfschützengewehr ─────────────────────────── */
export function buildSniper(m: GunMats): GunModel {
  const b = new GunBuilder();
  b.node('bolt', 'root', 0, 0.012, 0.06);
  b.node('handle', 'bolt', 0.0, 0, 0.05);
  b.node('mag', 'root', 0, -0.03, 0.03);
  // Systemgehäuse
  b.box('root', m.dark, 0.042, 0.062, 0.3, 0, 0.0, 0.0, [0, 0, 0], 0.3, 0.5);
  b.box('root', m.metal, 0.044, 0.01, 0.28, 0, 0.034, 0.0);
  b.box('root', m.dark, 0.003, 0.016, 0.1, 0.0225, 0.014, 0.01);
  // Chassis / Schaft
  b.box('root', m.skin, 0.046, 0.075, 0.34, 0, -0.045, -0.32, [0, 0, 0], 0.4, 0.5);
  b.box('root', m.skin, 0.048, 0.082, 0.3, 0, -0.045, 0.19, [0, 0, 0], 0.4, 0.5);
  b.box('root', m.poly, 0.044, 0.045, 0.2, 0, 0.012, 0.36, [0.05, 0, 0], 0.3, 0.6);
  b.box('root', m.skin, 0.044, 0.11, 0.2, 0, -0.04, 0.4, [0.05, 0, 0], 0.4, 0.6);
  b.box('root', m.rubber, 0.047, 0.125, 0.022, 0, -0.045, 0.505, [0.05, 0, 0]);
  b.box('root', m.rubber, 0.046, 0.034, 0.14, 0, 0.04, 0.38, [0.05, 0, 0]);
  b.box('root', m.poly, 0.034, 0.105, 0.046, 0, -0.12, 0.085, [-0.33, 0, 0], 0.15, 0.6);
  b.box('root', m.dark, 0.006, 0.008, 0.07, 0, -0.088, 0.03);
  b.box('root', m.metal, 0.006, 0.026, 0.009, 0, -0.078, 0.02, [-0.35, 0, 0]);
  // Lauf + Mündungsbremse
  b.cyl('root', m.dark, 0.0105, 0.0138, 0.62, 0, 0.008, -0.76, 'z', 16, 0.25);
  b.cyl('root', m.metal, 0.0172, 0.0172, 0.1, 0, 0.008, -1.07, 'z', 16, 0.2);
  for (let i = 0; i < 4; i++) { b.box('root', m.dark, 0.036, 0.0035, 0.008, 0, 0.008, -1.04 - i * 0.02); b.box('root', m.dark, 0.0035, 0.036, 0.008, 0, 0.008, -1.04 - i * 0.02); }
  b.cyl('root', m.dark, 0.0138, 0.0138, 0.01, 0, 0.008, -0.45, 'z', 12);
  // Schiene und Zweibein
  b.slab('root', m.metal, -0.011, 0.039, -0.2, 0.011, 0.046, 0.14);
  for (let i = 0; i < 14; i++) b.box('root', m.dark, 0.024, 0.0025, 0.007, 0, 0.046, -0.19 + i * 0.024);
  b.cyl('root', m.dark, 0.0045, 0.0045, 0.28, 0.024, -0.075, -0.5, 'z', 8);
  b.cyl('root', m.dark, 0.0045, 0.0045, 0.28, -0.024, -0.075, -0.5, 'z', 8);
  b.box('root', m.dark, 0.06, 0.012, 0.03, 0, -0.075, -0.35);
  // Zielfernrohr
  const sy = 0.092;
  b.cyl('root', m.dark, 0.0185, 0.0185, 0.4, 0, sy, 0.0, 'z', 18, 0.3);
  b.cyl('root', m.dark, 0.0305, 0.0188, 0.09, 0, sy, -0.245, 'z', 18, 0.3);
  b.cyl('root', m.dark, 0.0268, 0.0268, 0.02, 0, sy, -0.29, 'z', 18);
  b.cyl('root', m.dark, 0.0185, 0.026, 0.06, 0, sy, 0.226, 'z', 18);
  b.cyl('root', m.dark, 0.026, 0.026, 0.012, 0, sy, 0.262, 'z', 18);
  b.cyl('root', m.metal, 0.0115, 0.0115, 0.02, 0, sy + 0.0235, 0.0, 'y', 14);
  b.cyl('root', m.metal, 0.0115, 0.0115, 0.02, 0.0235, sy, 0.0, 'x', 14);
  b.cyl('root', m.dark, 0.0125, 0.0125, 0.03, 0, sy + 0.012, 0.0, 'y', 14);
  b.box('root', m.metal, 0.03, 0.026, 0.02, 0, 0.06, -0.09); b.box('root', m.metal, 0.03, 0.026, 0.02, 0, 0.06, 0.12);
  b.cyl('root', m.metal, 0.0225, 0.0225, 0.014, 0, sy, -0.09, 'z', 16); b.cyl('root', m.metal, 0.0225, 0.0225, 0.014, 0, sy, 0.12, 'z', 16);
  const lf = new THREE.Mesh(new THREE.CircleGeometry(0.0285, 18), m.lens); lf.position.set(0, sy, -0.2905); lf.rotation.y = Math.PI; b.nodes.root.add(lf);
  const lr = new THREE.Mesh(new THREE.CircleGeometry(0.0215, 18), m.lens); lr.position.set(0, sy, 0.2565); b.nodes.root.add(lr);
  // Verschluss, Kammerstängel
  b.cyl('bolt', m.metal, 0.0095, 0.0095, 0.16, 0, 0, -0.03, 'z', 12, 0.2);
  b.cyl('bolt', m.dark, 0.0105, 0.0105, 0.04, 0, 0, 0.065, 'z', 12);
  b.cyl('handle', m.metal, 0.0055, 0.0055, 0.06, 0.03, 0, 0, 'x', 8);
  b.sphere('handle', m.dark, 0.0135, 0.066, 0, 0, 1, 1, 1, 12);
  // Magazin
  b.box('mag', m.dark, 0.032, 0.05, 0.085, 0, -0.04, 0, [0, 0, 0], 0.2, 0.4);
  b.box('mag', m.metal, 0.034, 0.008, 0.09, 0, -0.068, 0);
  b.build();
  const muzzle = b.marker('muzzle', 0, 0.008, -1.13);
  const eject = b.marker('eject', 0.026, 0.016, 0.02);
  const hands: Record<string, HandPose> = {
    grip: hand([0.04, -0.115, 0.14], [0, -0.28, -1], [-1, 0, -0.1]),
    fore: hand([-0.065, -0.048, -0.33], [0.98, 0.0, -0.12], [0, 1, 0]),
    bolt: hand([0.055, 0.016, 0.1], [-0.35, -0.2, -1], [-0.9, 0.2, 0]),
    mag: hand([-0.05, -0.08, 0.02], [0.75, 0.1, 0.0], [0, 1, 0.15]),
  };
  return { id: 'sr', root: b.root, nodes: b.nodes, markers: b.markers, hands, sight: new THREE.Vector3(0, sy, 0.13), sightDist: 0.48, muzzle, eject, length: 1.2 };
}

export function buildGun(id: WeaponId, m: GunMats, optic: string): GunModel {
  return id === 'ar' ? buildAR(m, optic) : id === 'sg' ? buildShotgun(m) : buildSniper(m);
}
export type { Rot };

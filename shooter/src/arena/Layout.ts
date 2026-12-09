import * as THREE from 'three';
import { PropCtx, wall, container, jersey, blastWall, sandbags, crate, ammoCrate, pallet, barrel, explosiveBarrel, shelf, pipeRun, cable, stairs, railing, ladder, truck, apc, jeep, generator, cabinet, fuelTank, dumpster, tireStack, cone, rubble, fence, pendantLamp, wallLamp, floodPole, monitorDesk, PAL } from './Props';
import { F, Surf } from './Collision';
import { ENV_PRESETS } from '../render/Sky';

export interface SpawnPoint { x: number; z: number; zone: string; y?: number }
export interface LayoutInfo {
  playerSpawn: { x: number; z: number; yaw: number };
  spawns: SpawnPoint[];
  patrol: { x: number; z: number }[];
  menuPath: THREE.Vector3[];
  menuLook: THREE.Vector3[];
}

const HX0 = -35.5, HX1 = 7.5, HZ0 = -19.5, HZ1 = 19.5, HH = 11;
const MEZ_Y = 4.2;
const CONC = 0xcfcbc2;
const CORR_HALL = 0x8b9992;

export function buildLayout(c: PropCtx): LayoutInfo {
  const info: LayoutInfo = {
    playerSpawn: { x: -22, z: 3, yaw: -Math.PI / 2 },
    spawns: [], patrol: [], menuPath: [], menuLook: [],
  };
  makeScreens(c);
  ground(c);
  hallShell(c);
  hallStructure(c);
  hallInterior(c);
  eastYard(c, info);
  northYard(c, info);
  southYard(c, info);
  westAlley(c, info);
  perimeter(c);
  backdrop(c);
  spawnsAndPaths(info);
  return info;
}

// ───────────────────────── Bildschirme ─────────────────────────
function makeScreens(c: PropCtx): void {
  const mk = (key: string, draw: (g: CanvasRenderingContext2D, t: number) => void): void => {
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 72;
    const g = cv.getContext('2d')!;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.MeshStandardMaterial({ color: 0x050607, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.7, roughness: 0.3, metalness: 0 });
    m.userData = { env: 0.2 };
    c.b.lib.extra[key] = m;
    let acc = 0;
    c.env.animators.push((t, dt) => { acc += dt; if (acc < 0.12) return; acc = 0; draw(g, t); tex.needsUpdate = true; });
    draw(g, 0);
  };
  mk('screenRadar', (g, t) => {
    g.fillStyle = '#031a0e'; g.fillRect(0, 0, 128, 72);
    g.strokeStyle = '#1fbf5c'; g.lineWidth = 1;
    for (let r = 10; r <= 30; r += 10) { g.beginPath(); g.arc(64, 36, r, 0, 6.3); g.stroke(); }
    g.beginPath(); g.moveTo(34, 36); g.lineTo(94, 36); g.moveTo(64, 6); g.lineTo(64, 66); g.stroke();
    const a = t * 2;
    const gr = g.createLinearGradient(64, 36, 64 + Math.cos(a) * 30, 36 + Math.sin(a) * 30);
    gr.addColorStop(0, 'rgba(60,255,120,0.9)'); gr.addColorStop(1, 'rgba(60,255,120,0)');
    g.strokeStyle = gr; g.lineWidth = 2; g.beginPath(); g.moveTo(64, 36); g.lineTo(64 + Math.cos(a) * 30, 36 + Math.sin(a) * 30); g.stroke();
    g.fillStyle = '#9dffbf';
    for (let i = 0; i < 4; i++) { const ang = i * 1.7 + 0.4, rr = 12 + i * 5; g.fillRect(64 + Math.cos(ang) * rr, 36 + Math.sin(ang) * rr, 2, 2); }
  });
  mk('screenText', (g, t) => {
    g.fillStyle = '#04101c'; g.fillRect(0, 0, 128, 72);
    g.fillStyle = '#58b4ff'; g.font = '7px monospace';
    for (let i = 0; i < 9; i++) { const w = 20 + ((Math.sin(i * 3.1 + Math.floor(t * 0.7)) + 1) * 40); g.fillRect(6, 6 + i * 7, w, 3); }
    g.fillStyle = '#ffae3a'; g.fillRect(6, 66, 30 + (Math.sin(t) + 1) * 40, 3);
  });
  mk('screenCam', (g, t) => {
    g.fillStyle = '#10181a'; g.fillRect(0, 0, 128, 72);
    g.fillStyle = '#2a3a3c';
    for (let i = 0; i < 6; i++) g.fillRect(10 + i * 18, 20 + ((i * 7) % 20), 12, 40 - ((i * 7) % 20));
    g.fillStyle = 'rgba(160,255,200,0.15)';
    for (let y = 0; y < 72; y += 3) g.fillRect(0, y, 128, 1);
    g.fillStyle = '#e44'; g.beginPath(); g.arc(8, 8, 3, 0, 6.3); if (Math.floor(t * 1.5) % 2) g.fill();
  });
}

// ───────────────────────── Boden ─────────────────────────
function ground(c: PropCtx): void {
  const b = c.b;
  // Asphalt-Platten im gesamten Spielfeld (Kacheln für Culling)
  for (let x = -44; x < 62; x += 26) for (let z = -46; z < 46; z += 23)
    b.boxMM(x, -0.3, z, Math.min(x + 26, 62), -0.02, Math.min(z + 23, 46), 'asphalt', { col: false, cast: false });
  // Hallenboden
  for (let x = HX0 - 0.5; x < HX1 + 0.5; x += 22)
    b.boxMM(x, -0.3, HZ0 - 0.5, Math.min(x + 22, HX1 + 0.5), 0.0, HZ1 + 0.5, 'floor', { col: false, cast: false, color: 0xd9d6cf });
  // Erdstreifen am Rand und Verschmutzungen
  const dirt = 0x8a7a64;
  for (const [x0, z0, x1, z1] of [[-40, -42, -36, 42], [-40, -42, 58, -40.4], [-40, 40.4, 58, 42], [56.4, -42, 58, 42]] as [number, number, number, number][])
    b.boxMM(x0, -0.025, z0, x1, 0.0, z1, 'dirt', { col: false, cast: false, color: dirt });
  // Markierungen: Fahrspuren im Hof
  const line = (x0: number, z0: number, x1: number, z1: number, w = 0.15, col = 0xd8d2b4): void => {
    b.boxMM(Math.min(x0, x1) - (x0 === x1 ? w / 2 : 0), 0.004, Math.min(z0, z1) - (z0 === z1 ? w / 2 : 0), Math.max(x0, x1) + (x0 === x1 ? w / 2 : 0), 0.014, Math.max(z0, z1) + (z0 === z1 ? w / 2 : 0), 'paint', { col: false, cast: false, color: col });
  };
  line(9, -9, 56, -9); line(9, 9, 56, 9); line(30, -9, 30, 9, 0.15, 0xe0b020);
  for (let i = 0; i < 6; i++) line(12 + i * 3, 14, 12 + i * 3, 20, 0.12);
  for (let i = 0; i < 6; i++) line(12 + i * 3, -20, 12 + i * 3, -14, 0.12);
  // Hazard-Streifen vor der Hallentür und Fußgängerwege in der Halle
  b.boxMM(HX1 - 0.4, 0.004, -6, HX1 + 0.6, 0.016, 6, 'hazard', { col: false, cast: false });
  const hz = 0xe0b020;
  line(HX0 + 1.4, -16.5, HX0 + 1.4, 16, 0.14, hz); line(HX0 + 1.4, 16, -14, 16, 0.14, hz);
  line(-10, -9, 3, -9, 0.14, hz); line(-10, 9, 3, 9, 0.14, hz);
  c.sign(-8, 0.02, 0, 3.2, 1.2, 'z', 1, 'f1', 'SEKTOR B-3', { fg: '#d9c23a', bg: null });
  // Boden rotieren (Schild flach): wird unten korrigiert
}

// ───────────────────────── Hallenhülle ─────────────────────────
function hallShell(c: PropCtx): void {
  const b = c.b, env = c.env;
  const T = 0.5;
  const win = (a0: number, a1: number, y0 = 5.4, y1 = 8.4): { a0: number; a1: number; y0: number; y1: number; glass: boolean } => ({ a0, a1, y0, y1, glass: true });
  // Ost
  wall(c, 'z', 7.75, -20.25, 20.25, 0, HH, T, 'concrete', [
    { a0: -6, a1: 6, y0: 0, y1: 6.5, frame: false },
    { a0: 12.5, a1: 14.1, y0: 0, y1: 2.4, frame: true },
    win(-18, -14), win(-11.5, -7.5), win(8, 12), win(15, 18.5),
  ], CONC, 'corrugated', 3.2, CORR_HALL);
  // Nord
  wall(c, 'x', -19.75, -36.25, 8.25, 0, HH, T, 'concrete', [
    { a0: -17, a1: -13.8, y0: 1.2, y1: 3.8, frame: true },
    win(-34, -29.5), win(-27, -22.5), win(-11, -6.5), win(-4, 0.5), win(3, 7),
  ], CONC, 'corrugated', 3.2, CORR_HALL);
  // Süd
  wall(c, 'x', 19.75, -36.25, 8.25, 0, HH, T, 'concrete', [
    { a0: -9.5, a1: -6.5, y0: 0, y1: 3, frame: true },
    win(-34, -28, 5.4, 9), win(-26, -20, 5.4, 9), win(-18, -12, 5.4, 9), win(-4, 2, 5.4, 9), win(3.5, 7, 5.4, 9),
  ], CONC, 'corrugated', 3.2, CORR_HALL);
  // West
  wall(c, 'z', -35.75, -20.25, 20.25, 0, HH, T, 'concrete', [
    { a0: -1.2, a1: 1.2, y0: 0, y1: 2.5, frame: true },
    win(-17, -11, 5.4, 9), win(-8.5, -3.5, 5.4, 9), win(3.5, 8.5, 5.4, 9), win(11, 17, 5.4, 9),
  ], CONC, 'corrugated', 3.2, CORR_HALL);

  // Sockel / Streifen außen
  b.boxMM(HX1 + 0.5, 0, -20.3, HX1 + 0.62, 0.35, 20.3, 'concrete', { col: false, color: 0x888680, detail: true });
  // Hangar-Tor: Rahmen + hochgefahrene Lamellen
  for (const sz of [-6.15, 6.15]) b.box(HX1 + 0.25, 3.5, sz, 0.8, 7, 0.4, 'steel', { color: 0x30363a, col: true });
  b.box(HX1 + 0.25, 6.8, 0, 0.8, 0.7, 12.7, 'steel', { color: 0x30363a, col: false });
  for (let i = 0; i < 6; i++) b.deco(HX1 + 0.05, 7.25 + i * 0.5, 0, 0.12, 0.42, 11.8, 'corrugated', { color: 0x606a6c, detail: true });
  const mk = c.stencil('hang', 'HANGAR 3', { w: 256, h: 64, fg: '#e2dccb' });
  b.deco(HX1 + 0.52, 9.2, 0, 0.02, 1.3, 5.2, mk, { cast: false });

  // Dach (zwei geneigte Platten) + Giebel
  const ang = Math.atan2(1.6, 20);
  const slabLen = Math.hypot(20, 1.6) + 0.5;
  for (const s of [-1, 1]) {
    b.pushEuler((HX0 + HX1) / 2 - 0.5, 11.9, s * 10, s * ang, 0, 0);
    b.box(0, 0, 0, 45.5, 0.3, slabLen, 'corrugated', { color: 0x4c555a, col: false });
    b.pop();
  }
  for (const gx of [HX0 - 0.25, HX1 + 0.25]) {
    b.pushEuler(gx, 0, 0, 0, Math.PI / 2, 0);
    b.extrude([[-20.25, HH], [20.25, HH], [0, HH + 1.65]], 0.5, 'corrugated', { color: CORR_HALL, col: false });
    b.pop();
  }
  // Dachrand
  for (const s of [-1, 1]) b.boxMM(HX0 - 0.6, 10.9, s * 20.25 - 0.2, HX1 + 0.6, 11.4, s * 20.25 + 0.2, 'steel', { col: false, color: 0x2e3438, cast: false });
  // Lüfter an der Nordwand (rotierend)
  const fanPos = new THREE.Vector3(-4, 9.9, -20.0);
  b.box(fanPos.x, fanPos.y, fanPos.z - 0.12, 2.6, 2.6, 0.3, 'steel', { color: 0x333a3e, col: false });
  const fan = new THREE.Group();
  for (let i = 0; i < 4; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, 0.02), c.b.lib.mats.steel); bl.position.set(0.55, 0, 0); const pv = new THREE.Group(); pv.rotation.z = i * Math.PI / 2; pv.add(bl); fan.add(pv); }
  fan.position.set(fanPos.x, fanPos.y, fanPos.z + 0.08);
  b.group.add(fan);
  env.animators.push((t) => { fan.rotation.z = t * 3.2; });
  env.emitter('steam', new THREE.Vector3(-4, 12.0, -20.5), 0, 1);
}

// ───────────────────────── Hallenstruktur ─────────────────────────
function hallStructure(c: PropCtx): void {
  const b = c.b, env = c.env;
  // Dachbinder
  const xs = [-33, -27, -21, -15, -9, -3, 3, 6.8];
  const col = 0x2a3034;
  const topY = (z: number): number => 11.1 + (1 - Math.abs(z) / 20) * 1.6 - 0.25;
  const bot = 9.7;
  for (const x of xs) {
    b.box(x, bot, 0, 0.28, 0.32, 39.6, 'steel', { color: col, col: false });
    const zs = [-19.5, -14.6, -9.75, -4.9, 0, 4.9, 9.75, 14.6, 19.5];
    for (let i = 0; i < zs.length - 1; i++) {
      const a = new THREE.Vector3(x, topY(zs[i]), zs[i]), e = new THREE.Vector3(x, topY(zs[i + 1]), zs[i + 1]);
      b.rod(a, e, 0.11, 'steel', 6, { color: col, cast: false });
      const lo0 = new THREE.Vector3(x, bot, zs[i]), lo1 = new THREE.Vector3(x, bot, zs[i + 1]);
      // Diagonalen
      if (Math.abs(zs[i]) < 18) b.rod(zs[i] < 0 ? lo0 : lo1, zs[i] < 0 ? e : a, 0.06, 'steel', 5, { color: col, cast: false, detail: true });
      if (i > 0) b.rod(lo0, a, 0.07, 'steel', 5, { color: col, cast: false, detail: true });
    }
  }
  // Pfetten
  for (const s of [-1, 1]) for (let k = 1; k <= 4; k++) {
    const z = s * k * 4.6;
    b.box(-14, topY(z) + 0.05, z, 44, 0.14, 0.2, 'steel', { color: col, col: false, cast: false, detail: true });
  }
  // Laufkran
  const rail = 8.8;
  for (const s of [-1, 1]) b.box(-14, rail, s * 18.8, 43, 0.35, 0.3, 'steel', { color: 0x30363a, col: false, cast: false, detail: true });
  const crane = new THREE.Group();
  const cm = c.b.lib.mats.steel;
  const girder = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 38), cm); girder.position.set(0, 0, 0); crane.add(girder);
  const trolley = new THREE.Group();
  const tb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 1.4), cm); trolley.add(tb);
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.6, 5), c.b.lib.extra.cable); chain.position.y = -2.0; trolley.add(chain);
  const hook = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.5, 0.25), c.b.lib.mats.paint); hook.position.y = -3.9; trolley.add(hook);
  (hook.material as THREE.Material) = c.b.lib.mats.paint;
  const hookCol = new THREE.Color(0xd0a020);
  const hg = hook.geometry as THREE.BufferGeometry; const cnt = hg.attributes.position.count; hg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cnt * 3).fill(0).map((_, i) => [hookCol.r, hookCol.g, hookCol.b][i % 3]), 3));
  crane.add(trolley);
  crane.position.set(-21, rail - 0.55, 0);
  b.group.add(crane);
  crane.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; } });
  env.animators.push((t) => { crane.position.x = -21 + Math.sin(t * 0.07) * 6; trolley.position.z = Math.sin(t * 0.13) * 9; chain.rotation.z = Math.sin(t * 0.7) * 0.015; });
  // Pendelleuchten (Haupt-Hallenlicht)
  const warm = 0xffb870, cold = 0xd8ecff;
  const lampsPos: [number, number, number, boolean, number][] = [
    [-30, -8, 0, false, 0], [-30, 8, 0, true, 0.8], [-18, -8, 0, false, 0], [-18, 8, 0, false, 0], [-6, -8, 0, false, 0.5], [-6, 8, 0, false, 0],
    [3, -8, 0, true, 0], [3, 8, 0, false, 0], [-24, 0, 0, true, 0], [-12, 0, 0, false, 0], [0, 0, 0, false, 0],
  ];
  for (const [x, z, , isCold, fl] of lampsPos) pendantLamp(c, x, bot - 0.1, z, 1.6, { color: isCold ? cold : warm, cold: isCold, intensity: isCold ? 190 : 230, range: 26, flicker: fl, coneAlpha: 0.085 });
  // Sonnenstrahlen durch Fenster (Süd + West)
  const sunDir = new THREE.Vector3(...ENV_PRESETS.dusk.sunDir).normalize();
  const ld = sunDir.clone().negate();
  env.curGroup = 'sun';
  const beam = (axis: 'x' | 'z', fixed: number, a0: number, a1: number, y0: number, y1: number, k = 0.62): void => {
    const cs = axis === 'x'
      ? [new THREE.Vector3(a0, y0, fixed), new THREE.Vector3(a1, y0, fixed), new THREE.Vector3(a1, y1, fixed), new THREE.Vector3(a0, y1, fixed)]
      : [new THREE.Vector3(fixed, y0, a0), new THREE.Vector3(fixed, y0, a1), new THREE.Vector3(fixed, y1, a1), new THREE.Vector3(fixed, y1, a0)];
    const s = ((y0 + y1) / 2 / -ld.y) * k;
    env.addBeam(cs, ld.clone().multiplyScalar(s), 0xffb36b, 0.11, false);
    env.shafts.push({ a: cs[0].clone().lerp(cs[2], 0.5), dir: ld.clone(), len: s, radius: Math.min(a1 - a0, y1 - y0) * 0.35, color: new THREE.Color(0xffc27d) });
  };
  for (const [a0, a1] of [[-34, -28], [-26, -20], [-18, -12], [-4, 2], [3.5, 7]] as [number, number][]) beam('x', 19.6, a0, a1, 5.4, 9);
  for (const [a0, a1] of [[-17, -11], [-8.5, -3.5], [3.5, 8.5], [11, 17]] as [number, number][]) beam('z', -35.6, a0, a1, 5.4, 9);
  env.curGroup = 'main';
}

// ───────────────────────── Halle innen ─────────────────────────
function hallInterior(c: PropCtx): void {
  const b = c.b, env = c.env, rng = c.rng;
  // Mezzanine A (Nord) + Bücke + Mezzanine B (Süd-West)
  const slab = (x0: number, z0: number, x1: number, z1: number): void => {
    b.boxMM(x0, MEZ_Y - 0.25, z0, x1, MEZ_Y, z1, 'tread', { color: 0x6a6e72, uvJitter: false, surf: Surf.Metal });
    b.boxMM(x0, MEZ_Y - 0.65, z0, x1, MEZ_Y - 0.25, z1, 'steel', { color: 0x2d3236, col: false, cast: false });
  };
  slab(HX0, HZ0, HX1, -13);
  slab(-16.2, -13, -13.8, 13);
  slab(HX0, 13, -13.8, HZ1);
  // Querträger der Bücke
  for (let z = -12; z < 13; z += 2) b.deco(-15, MEZ_Y - 0.35, z, 2.5, 0.3, 0.16, 'steel', { color: 0x2d3236, detail: true });
  // Stützen
  const post = (x: number, z: number, h = MEZ_Y - 0.25): void => { b.box(x, h / 2, z, 0.5, h, 0.5, 'steel', { color: 0x363c40 }); b.deco(x, 0.12, z, 0.8, 0.24, 0.8, 'concrete', { color: 0x777777 }); };
  for (const x of [-19, -10, -2, 6]) post(x, -13.4);
  for (const z of [-7, 0, 7]) post(-15, z);
  post(-25.5, -13.4); post(-20, 13.4); post(-27, 13.4);
  // Geländer
  railing(c, HX0, -13, -16.2, -13, MEZ_Y); railing(c, -13.8, -13, 5.2, -13, MEZ_Y);
  railing(c, -16.2, -13, -16.2, 13, MEZ_Y); railing(c, -13.8, -13, -13.8, 13, MEZ_Y);
  railing(c, HX0, 13, -34.4, 13, MEZ_Y); railing(c, -32.8, 13, -16.2, 13, MEZ_Y);
  // Treppen
  stairs(c, 6.2, -5.8, '-z', 1.7, MEZ_Y, 21, 7.4);
  stairs(c, -33.6, 4.8, '+z', 1.6, MEZ_Y, 21, 8.0);
  // Hallenstützen (Raster) – Deckung und Orientierung
  for (const [x, z] of [[-30, -5], [-30, 8], [-22, 8], [-4, 6], [-4, -5], [2, 12]] as [number, number][]) {
    b.box(x, 5.4, z, 0.7, 10.8, 0.7, 'concrete', { color: 0xb5b1a8, uvJitter: true });
    b.deco(x, 0.3, z, 1.0, 0.6, 1.0, 'concrete', { color: 0x9a968e });
    b.deco(x, 1.0, z, 0.74, 0.5, 0.74, 'hazard', { cast: false, detail: true });
  }

  // ── Kontrollraum unter Mezzanine A ──
  const hall = HX0 - 0.1;
  wall(c, 'z', -25.5, HZ0, -13, 0, MEZ_Y - 0.25, 0.25, 'block', [{ a0: -17.2, a1: -15.8, y0: 0, y1: 2.2, frame: true }], 0xb5b0a6);
  wall(c, 'x', -13.1, hall, -25.5, 0, MEZ_Y - 0.25, 0.25, 'block', [
    { a0: -34, a1: -31, y0: 1.0, y1: 2.9, glass: true }, { a0: -30.2, a1: -27, y0: 1.0, y1: 2.9, glass: true },
  ], 0xb5b0a6);
  c.sign(-30, 3.25, -13, 3.2, 0.5, 'z', 1, 'ctl', 'LEITSTAND', { fg: '#e8e2d0', bg: '#1a2a38' });
  monitorDesk(c, -33, -18.5, 0, 'screenRadar'); monitorDesk(c, -31, -18.5, 0, 'screenText'); monitorDesk(c, -29, -18.5, 0, 'screenCam');
  monitorDesk(c, -30.5, -15.2, Math.PI, 'screenText');
  for (let i = 0; i < 3; i++) cabinet(c, -26.4, -19.0 + i * 0.0, 0, 0.9, 2.1, true);
  b.deco(-32, 1.2, -19.45, 2.6, 1.6, 0.02, 'screenRadar', { cast: false });
  env.addLamp(new THREE.Vector3(-30, 3.4, -16), 0xbfdcff, 45, 11, 0.2);
  b.deco(-30, 3.75, -16, 0.8, 0.08, 0.3, 'lampCold', { cast: false });
  env.addPool(-30, 0, -16, 5.5, 0x9fc4ff, 0.18);

  // ── Werkstattbucht ──
  for (const x of [-24.2, -21.2, -18.4]) {
    b.box(x, 0.46, -19.0, 2.4, 0.92, 0.9, 'steel', { color: 0x3f4a56, surf: Surf.Metal });
    b.deco(x, 0.96, -19.0, 2.5, 0.06, 1.0, 'wood', { color: 0xaa8a62 });
    b.deco(x, 1.35, -19.42, 2.2, 0.8, 0.04, 'paint', { color: 0x4e3f2e, detail: true });
    for (let t = 0; t < 7; t++) b.deco(x - 0.9 + t * 0.3, 1.45 + (t % 2) * 0.1, -19.38, 0.04, 0.3, 0.04, 'steel', { color: [0xcc2222, 0xccaa22, 0x888888, 0x2288aa][t % 4], detail: true });
  }
  wallLamp(c, -22, 3.0, -19.4, 'z', 1, { intensity: 60, range: 14 });
  env.addLamp(new THREE.Vector3(-17, 3.2, -16), 0x6fa6ff, 40, 9, 0.9, 'weld');
  env.emitter('sparks', new THREE.Vector3(-16.2, 1.0, -17.4), 0, 0.8, new THREE.Vector3(0, 1, 0), 2.2);
  explosiveBarrel(c, -25, -17.5);
  barrel(c, -24.6, -16.3, 0x2c4a73); barrel(c, -23.9, -16.7, 0x58604a);

  // ── Lagerkäfig ──
  const cage = (x0: number, z0: number, x1: number, z1: number): void => fence(c, x0, z0, x1, z1, 3.2, false);
  cage(-13, -13.4, -6.5, -13.4); cage(-3.5, -13.4, 0.5, -13.4); cage(0.5, -13.4, 0.5, -19.3);
  shelf(c, -9, -18.7, 0, 5.6, 0.8, 2.6); shelf(c, -5, -15.2, 0, 3.8, 0.8, 2.6); shelf(c, -2.5, -18.7, 0, 3.6, 0.8, 2.6);
  env.addLamp(new THREE.Vector3(-6, 3.4, -16), 0xff3a2a, 30, 9, 0.5);
  b.deco(-6, 3.75, -16, 0.25, 0.1, 0.25, 'lampRed', { cast: false });
  env.addPool(-6, 0, -16, 5, 0xff3322, 0.12);
  c.sign(-6, 2.6, -13.5, 2.0, 0.5, 'z', 1, 'lag', 'LAGER · BEFUGTE', { fg: '#f0d060', bg: '#401010' });

  // ── Unter Mezzanine B: Regalreihen ──
  shelf(c, -29, 18.7, 0, 9, 0.9, 3.0); shelf(c, -29, 15.2, 0, 7, 0.9, 3.0); shelf(c, -19.5, 18.7, 0, 4, 0.9, 3.0);
  wallLamp(c, -22, 3.0, 19.4, 'z', -1, { cold: true, intensity: 35, range: 12, flicker: 0.6 });

  // ── Hallenmitte: APC in Reparatur, Kisten, Deckung ──
  apc(c, -6.5, 2.5, 0, { color: 0x5b6542, turret: false });
  for (const [x, z] of [[-9.6, 1.0], [-3.4, 4.0], [-9.6, 4.2], [-3.4, 0.8]]) b.deco(x, 0.3, z, 0.4, 0.6, 0.4, 'steel', { color: 0xc8a21e, detail: true });
  // Motorblock-Gestell
  b.box(-25.5, 0.8, 10, 2.8, 1.6, 1.6, 'paint', { color: 0x3a4249, uvJitter: true, surf: Surf.Metal });
  b.deco(-25.5, 1.8, 10, 1.8, 0.5, 1.0, 'steel', { color: 0x777c80 });
  b.deco(-25.5, 2.2, 10, 0.4, 0.5, 0.4, 'steel', { color: 0x333333 });
  // Kisten-Cluster
  const clusters: [number, number, number][] = [[-31, -11, 0.2], [-27.5, 15.5, 1.2], [-1, 10, 0.5], [-12, -14.6, 0.0], [4, -3, 0.4]];
  for (const [x, z, yaw] of clusters) {
    crate(c, x, 0, z, 1.2, yaw); crate(c, x + 1.3, 0, z + 0.2, 0.9, yaw + 0.3); crate(c, x + 0.1, 1.2, z, 0.9, yaw - 0.2); crate(c, x - 1.2, 0, z - 0.4, 1.0, yaw + 0.8);
  }
  pallet(c, -12, 12, 0.1, 2); pallet(c, -10.6, 12.4, 0, 1, 0x6a7a55); pallet(c, 1, -8, 1.6, 2, 0x9a7a56); pallet(c, -18, -10.5, 0.3, 0);
  for (const [x, z] of [[-33, 9], [-33.8, 8.2], [-32.4, 8.6]] as [number, number][]) barrel(c, x, z, rng.pick([0x2c4a73, 0x58604a, 0x8a3b2a]));
  explosiveBarrel(c, -20, 11); explosiveBarrel(c, 5.2, 4); explosiveBarrel(c, -12.5, -6.5);
  barrel(c, 5.9, 3.2, 0x3a3f44); barrel(c, -12.2, -5.8, 0x58604a);
  ammoCrate(c, -11, 0, 5, 0.4); ammoCrate(c, -11, 0.34, 5, 0.6);
  jersey(c, -13, -3, Math.PI / 2, 3); jersey(c, -13, 0.1, Math.PI / 2, 3); jersey(c, -2, 7.5, 0, 3);
  sandbags(c, -22, 5.5, 0.1, 3, 3);
  // Gabelstapler
  forklift(c, 2.8, 15.2, 2.9);
  // Rohre, Kabel, Technik an den Wänden
  pipeRun(c, [[-35.2, 7, -19], [-35.2, 7, 18]], 0.16, 0x4f6a4f, 'none'); pipeRun(c, [[-35.2, 6.4, -19], [-35.2, 6.4, -4], [-35.2, 2.2, -4]], 0.1, 0x6b2f27);
  pipeRun(c, [[7.1, 7.4, -19], [7.1, 7.4, -7], [7.1, 6.0, -7]], 0.14, 0x4f6a4f); pipeRun(c, [[7.1, 7.0, 7], [7.1, 7.0, 19]], 0.18, 0x6a6f74);
  pipeRun(c, [[-34, 8, 19.2], [-5, 8, 19.2], [-5, 6.5, 19.2]], 0.14, 0x6a6a52);
  cable(c, [-18, 9.3, -19.3], [-6, 9.3, -19.3], 0.8); cable(c, [-30, 9.3, 19.3], [-10, 9.3, 19.3], 1.1);
  cable(c, [-15, 9.4, -4], [-15, 9.4, 6], 0.9, 0.04);
  generator(c, 5.2, -9.5, Math.PI);
  cabinet(c, 5.6, 8, -Math.PI / 2, 1.2, 2.2); cabinet(c, 5.6, 9.3, -Math.PI / 2, 1.2, 2.2);
  // Rauch aus defekter Leitung & Dampf
  env.emitter('smoke', new THREE.Vector3(-33, 1.0, -9.5), 1.2, 0.8);
  env.emitter('steam', new THREE.Vector3(-35, 2.2, -4), 4, 0.7, new THREE.Vector3(1, 0.2, 0));
  env.emitter('sparks', new THREE.Vector3(5.4, 2.0, 9.0), 0, 0.6, new THREE.Vector3(-1, 0.3, 0), 4.5);
  // Schilder
  c.sign(7.2, 2.4, 13.3, 1.2, 0.5, 'x', -1, 'exit', 'AUSGANG', { fg: '#7fe08a', bg: '#10301a' });
  c.sign(-35.2, 2.2, 0, 1.2, 0.5, 'x', 1, 'exit', 'AUSGANG', { fg: '#7fe08a', bg: '#10301a' });
  c.sign(-35.25, 4.8, -10, 3.0, 1.0, 'x', 1, 'w1', 'WARTUNG', { fg: '#e8e2d0', bg: '#2d3d52' });
  c.sign(7.2, 3.6, -3.5, 2.0, 0.8, 'x', -1, 'gef', '⚠ GEFAHR', { fg: '#111', bg: '#d6a81c' });
  // Hängendes Gerümpel: Ketten
  for (const x of [-27, -9]) for (let i = 0; i < 6; i++) b.deco(x, 9.4 - i * 0.18, 15.5, 0.05, 0.14, 0.03, 'steel', { color: 0x30343a, cast: false, detail: true });
  // Laterne Notbeleuchtung rot an Treppe
  for (const [x, y, z] of [[6.5, 3.2, -4.8], [-33.6, 3.2, 4.2]] as [number, number, number][]) { b.deco(x, y, z, 0.2, 0.2, 0.2, 'lampRed', { cast: false }); env.addLamp(new THREE.Vector3(x, y, z), 0xff2a1a, 14, 7, 0.4); }
  // Schutt
  rubble(c, -33.5, 12.5, 2, 9); rubble(c, 6, -17, 1.6, 6);
}

function forklift(c: PropCtx, x: number, z: number, yaw: number): void {
  const b = c.b;
  b.push(x, 0, z, yaw);
  b.box(0, 0.7, 0, 2.2, 0.8, 1.15, 'paint', { color: 0xd9a21b, surf: Surf.Metal, uvJitter: true });
  b.box(-0.7, 1.45, 0, 0.9, 0.7, 1.05, 'paint', { color: 0xd9a21b, col: false });
  for (const sz of [-0.5, 0.5]) b.deco(0.4, 1.95, sz, 0.06, 1.2, 0.06, 'steel', { color: 0x222222, detail: true });
  b.deco(0.4, 2.55, 0, 0.06, 0.06, 1.1, 'steel', { color: 0x222222, detail: true });
  for (const sz of [-0.4, 0.4]) b.deco(1.3, 1.1, sz * 0.9, 0.12, 2.2, 0.1, 'steel', { color: 0x222426, cast: false });
  for (const sz of [-0.38, 0.38]) b.deco(1.9, 0.08, sz, 1.3, 0.06, 0.12, 'steel', { color: 0x222426, cast: false });
  b.pushEuler(-0.7, 0.35, 0.62, Math.PI / 2, 0, 0); b.cyl(0, 0, 0, 0.35, 0.35, 0.3, 'rubber', 12, { col: false, color: 0x131313 }); b.pop();
  b.pushEuler(-0.7, 0.35, -0.62, Math.PI / 2, 0, 0); b.cyl(0, 0, 0, 0.35, 0.35, 0.3, 'rubber', 12, { col: false, color: 0x131313 }); b.pop();
  b.pushEuler(0.7, 0.3, 0.6, Math.PI / 2, 0, 0); b.cyl(0, 0, 0, 0.3, 0.3, 0.25, 'rubber', 12, { col: false, color: 0x131313 }); b.pop();
  b.pushEuler(0.7, 0.3, -0.6, Math.PI / 2, 0, 0); b.cyl(0, 0, 0, 0.3, 0.3, 0.25, 'rubber', 12, { col: false, color: 0x131313 }); b.pop();
  b.pop();
}

// ───────────────────────── Osthof ─────────────────────────
function eastYard(c: PropCtx, info: LayoutInfo): void {
  const b = c.b, env = c.env, rng = c.rng;
  // Schikane vor dem Hangartor
  jersey(c, 14, -10.5, Math.PI / 2, 3); jersey(c, 14, -13, 0, 3); jersey(c, 18, 10.5, Math.PI / 2, 3); jersey(c, 18, 13, 0, 3);
  jersey(c, 24, -4, 0.0, 3); jersey(c, 24, 4, 0.0, 3);
  blastWall(c, 20, 0, Math.PI / 2, 3.2, 3.2);
  sandbags(c, 12, -7.5, 0, 3.4, 3); sandbags(c, 12, 7.5, 0, 3.4, 3); sandbags(c, 30, -6, Math.PI / 2, 4, 4); sandbags(c, 35, 6, 0.2, 3.6, 3);
  // Wracks
  truck(c, 36, 0, 0.0, { burnt: true });
  apc(c, 20, -17, 0, { burnt: true, turret: true });
  jeep(c, 42, 14, 1.2, 0x6a6f52, true); jeep(c, 14, 18, 0.0, 0x6a6f52, false);
  truck(c, 46, -8, Math.PI / 2, { color: 0x4f5a3d });
  // Container-Blöcke NE
  container(c, 30, -34, 0, { color: PAL.containers[0] }); container(c, 30, -29.2, 0, { color: PAL.containers[1] });
  container(c, 30, -34, 0, { y: 2.59, color: PAL.containers[4] });
  container(c, 44, -22, Math.PI / 2, { color: PAL.containers[2] });
  container(c, 38, -22, 0, { len: 6.06, color: PAL.containers[3] });
  container(c, 38, -22, 0, { len: 6.06, color: PAL.containers[5], y: 2.59 });
  container(c, 50, -16, 0, { len: 6.06, color: PAL.containers[6] });
  container(c, 24, -24, Math.PI / 2, { len: 6.06, color: PAL.containers[7] });
  stairs(c, 22.2, -35.5, '+x', 1.5, 2.59, 12, 4.2, 'tread', 0x555a5e);
  stairs(c, 34.6, -17.0, '-x', 1.5, 2.59, 12, 4.2, 'tread', 0x555a5e);
  // Container Ost (um die Tanks)
  container(c, 54, 6, Math.PI / 2, { color: PAL.containers[8] }); container(c, 54, 6, Math.PI / 2, { color: PAL.containers[4], y: 2.59 });
  stairs(c, 51.0, -3, '+z', 1.5, 2.59, 12, 4.2, 'tread', 0x555a5e);
  // Wachturm NE
  guardTower(c, 52, -37);
  // Wachhaus
  guardHouse(c, 18, -27);
  // Lager B
  warehouse(c, 32, 32);
  // Tanklager SE
  for (const z of [16, 24]) fuelTank(c, 51, z, 3.0, 4.2, 0xa4a8a2);
  pipeRun(c, [[48, 0.7, 16], [48, 0.7, 24], [48, 0.7, 32]], 0.12, 0x6b2f27, 'none');
  pipeRun(c, [[48, 0.7, 20], [44, 0.7, 20], [44, 0.7, 12]], 0.1, 0x4f6a4f, 'none');
  explosiveBarrel(c, 45.5, 10); explosiveBarrel(c, 45.8, 11.3);
  barrel(c, 46.5, 10.2, 0x3a3f44);
  // Verstreute Kisten, Fässer
  crate(c, 28, 0, 12, 1.2, 0.4); crate(c, 29.4, 0, 12.4, 0.9, 0.9); crate(c, 28.4, 1.2, 12.2, 0.9, 0.2);
  pallet(c, 24, 16, 0.2, 2); pallet(c, 26, 16.3, 0.1, 1, 0x6a7a55);
  tireStack(c, 40, 22); tireStack(c, 41, 23.1, 3);
  for (let i = 0; i < 7; i++) cone(c, 12 + i * 1.7, -4.5 + (i % 2) * 9);
  for (let i = 0; i < 10; i++) barrel(c, 24 + (i % 5) * 0.62, 30 + Math.floor(i / 5) * 0.6, rng.pick([0x2c4a73, 0x58604a, 0x8a3b2a, 0x3a3f44]));
  explosiveBarrel(c, 26.3, 31); explosiveBarrel(c, 38, -9.4);
  dumpster(c, 56, -24, Math.PI / 2); dumpster(c, 56, -26.2, Math.PI / 2, 0x2a4a60);
  rubble(c, 22, 8, 3, 10); rubble(c, 40, -3, 2.5, 8); rubble(c, 48, -28, 2, 6);
  // Flutlichter
  floodPole(c, 12, -22, 10, 22, -10, 130); floodPole(c, 14, 22, 10, 24, 8, 130); floodPole(c, 44, 0, 10, 36, 0, 130); floodPole(c, 54, 20, 10, 48, 12, 120);
  floodPole(c, 40, -30, 10, 36, -22, 120); floodPole(c, 36, 36, 10, 36, 28, 120);
  // Straßenleuchten mit warmem Abendlicht (Sodium)
  for (const [x, z] of [[24, 0], [32, -12], [34, 14]] as [number, number][]) {
    b.cyl(x, 3.2, z, 0.07, 0.09, 6.4, 'steel', 8, { color: 0x2d3033, col: false });
    b.deco(x, 6.45, z, 0.9, 0.12, 0.35, 'steel', { color: 0x222426, detail: true });
    b.deco(x, 6.37, z, 0.7, 0.04, 0.25, 'lampWarm', { cast: false });
    env.addLamp(new THREE.Vector3(x, 6.2, z), 0xffa850, 160, 22, x === 32 ? 0.7 : 0, 'flood');
    const prev = env.curGroup; env.curGroup = 'flood';
    env.addCone(new THREE.Vector3(x, 6.3, z), new THREE.Vector3(0, -1, 0), 6.3, 0.2, 3.6, 0xffa850, 0.05, 14, false);
    env.addPool(x, 0, z, 5.2, 0xffa850, 0.25);
    env.curGroup = prev;
  }
  // Tor Ost
  const gx = 58.2;
  b.box(gx, 2.6, -5.8, 0.8, 5.2, 1.0, 'concrete', { color: 0x9a968e }); b.box(gx, 2.6, 5.8, 0.8, 5.2, 1.0, 'concrete', { color: 0x9a968e });
  b.box(gx, 2.2, 0, 0.3, 4.4, 10.8, 'corrugated', { color: 0x4a5560 });
  b.box(gx - 0.2, 4.9, 0, 0.4, 0.5, 11.8, 'steel', { color: 0x2c3236, col: false });
  c.sign(gx - 0.2, 3.0, 0, 4.2, 1.2, 'x', -1, 'tor', 'ZUTRITT VERBOTEN', { fg: '#e03a2a', bg: null });
  // Rauch aus Wracks gesetzt in Prop-Funktionen; zusätzlich Feuer-Tonne
  fireBarrel(c, 26.5, 13); fireBarrel(c, 8.8, -13);
  info.patrol.push({ x: 20, z: 0 }, { x: 30, z: -10 }, { x: 40, z: 10 }, { x: 48, z: 0 });
}

function fireBarrel(c: PropCtx, x: number, z: number): void {
  barrel(c, x, z, 0x3a3f44);
  c.env.emitter('fire', new THREE.Vector3(x, 0.95, z), 14, 0.5);
  c.env.emitter('smoke', new THREE.Vector3(x, 1.4, z), 2.5, 0.6);
  c.env.addLamp(new THREE.Vector3(x, 1.5, z), 0xff8a2a, 38, 9, 1.0);
  c.env.addPool(x, 0, z, 2.4, 0xff7a20, 0.3);
}

function guardTower(c: PropCtx, x: number, z: number): void {
  const b = c.b, env = c.env;
  const py = 6.2;
  for (const sx of [-2, 2]) for (const sz of [-2, 2]) b.box(x + sx, py / 2, z + sz, 0.35, py, 0.35, 'steel', { color: 0x3b4146, col: sx === 2 && sz === 2 ? true : true });
  for (const f of [2.2, 4.2]) for (const s of [-1, 1]) {
    b.deco(x + s * 2, f, z, 0.1, 0.1, 4, 'steel', { color: 0x30363a, detail: true }); b.deco(x, f, z + s * 2, 4, 0.1, 0.1, 'steel', { color: 0x30363a, detail: true });
    b.rod(new THREE.Vector3(x + 2, f - 2, z + s * 2), new THREE.Vector3(x - 2, f, z + s * 2), 0.05, 'steel', 5, { color: 0x30363a, cast: false, detail: true });
  }
  b.boxMM(x - 2.6, py - 0.2, z - 2.6, x + 2.6, py, z + 2.6, 'tread', { color: 0x5a5f63 });
  // Brüstung mit Fenstern
  const w = (x0: number, z0: number, x1: number, z1: number): void => { b.boxMM(x0, py, z0, x1, py + 1.1, z1, 'block', { color: 0xaaa69c }); };
  w(x - 2.6, z - 2.6, x + 2.6, z - 2.4); w(x - 2.6, z + 2.4, x - 0.8, z + 2.6); w(x + 0.8, z + 2.4, x + 2.6, z + 2.6); w(x - 2.6, z - 2.4, x - 2.4, z + 2.4); w(x + 2.4, z - 2.4, x + 2.6, z + 2.4);
  b.boxMM(x - 2.8, py + 3.4, z - 2.8, x + 2.8, py + 3.7, z + 2.8, 'corrugated', { color: 0x4a5258, col: false });
  for (const sx of [-2.6, 2.6]) for (const sz of [-2.6, 2.6]) b.deco(x + sx, py + 1.8 + 0.55, z + sz, 0.14, 2.3, 0.14, 'steel', { color: 0x2e3438 });
  // Scheinwerfer (rotierend)
  const sl = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.7, 12), c.b.lib.mats.steel); body.rotation.z = Math.PI / 2; sl.add(body);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.38, 12), c.b.lib.extra.lampCold); lens.rotation.y = Math.PI / 2; lens.position.x = 0.36; sl.add(lens);
  sl.position.set(x, py + 4.1, z);
  b.group.add(sl);
  const beamLen = 38;
  const g = new THREE.CylinderGeometry(0.2, 6, beamLen, 18, 1, true);
  g.translate(0, -beamLen / 2, 0); g.rotateZ(Math.PI / 2 * 1.0);
  // Strahlgeometrie entlang +x erzeugen (Spitze bei Ursprung)
  const gcols = new Float32Array(g.attributes.position.count * 4);
  for (let i = 0; i < g.attributes.position.count; i++) { gcols[i * 4] = 0.8; gcols[i * 4 + 1] = 0.9; gcols[i * 4 + 2] = 1.0; gcols[i * 4 + 3] = 0.07; }
  g.setAttribute('aColor', new THREE.BufferAttribute(gcols, 4));
  const sm = (env as unknown as { shaftMat: THREE.ShaderMaterial }).shaftMat;
  const beamMesh = new THREE.Mesh(g, sm); beamMesh.frustumCulled = false; beamMesh.renderOrder = 3;
  sl.add(beamMesh);
  env.animators.push((t) => { sl.rotation.y = t * 0.35 + 1.0; sl.rotation.z = -0.28 + Math.sin(t * 0.2) * 0.04; });
  env.addLamp(new THREE.Vector3(x, py + 1.5, z), 0xcfe0ff, 40, 10, 0.2);
  // Radar
  const dish = new THREE.Group();
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 8, 0, Math.PI * 2, 0, 1.0), c.b.lib.mats.steel); d.rotation.x = -Math.PI / 2 + 0.3; dish.add(d);
  dish.position.set(x + 1.8, py + 4.0, z + 1.8);
  b.group.add(dish);
  env.animators.push((t) => { dish.rotation.y = t * 0.9; });
  b.rod(new THREE.Vector3(x + 1.8, py + 3.7, z + 1.8), new THREE.Vector3(x + 1.8, py + 4.0, z + 1.8), 0.05, 'steel', 5, { color: 0x333333 });
}

function guardHouse(c: PropCtx, x: number, z: number): void {
  const b = c.b, env = c.env;
  const w = 8, d = 6, h = 3.2;
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
  const mat = 'block', col = 0xb8b2a4;
  wall(c, 'x', z1, x0, x1, 0, h, 0.3, mat, [{ a0: x - 1.0, a1: x + 0.2, y0: 0, y1: 2.2, frame: true }, { a0: x + 1.5, a1: x + 3.5, y0: 1.0, y1: 2.5, glass: true }, { a0: x - 3.5, a1: x - 1.5, y0: 1.0, y1: 2.5, glass: true }], col);
  wall(c, 'x', z0, x0, x1, 0, h, 0.3, mat, [{ a0: x - 2, a1: x + 2, y0: 1.0, y1: 2.5, glass: true }], col);
  wall(c, 'z', x0, z0, z1, 0, h, 0.3, mat, [{ a0: z - 1, a1: z + 1, y0: 1.0, y1: 2.5, glass: true }], col);
  wall(c, 'z', x1, z0, z1, 0, h, 0.3, mat, [], col);
  b.boxMM(x0 - 0.3, h, z0 - 0.3, x1 + 0.3, h + 0.25, z1 + 0.3, 'concrete', { color: 0x8a867e });
  b.boxMM(x0 - 0.3, h + 0.25, z0 - 0.3, x1 + 0.3, h + 0.5, z0 - 0.15, 'concrete', { color: 0x8a867e, col: false });
  monitorDesk(c, x + 1, z - 2.2, 0, 'screenCam'); monitorDesk(c, x - 1.6, z - 2.2, 0, 'screenText');
  env.addLamp(new THREE.Vector3(x, 2.9, z), 0xcfe6ff, 40, 9, 0.5);
  b.deco(x, 3.12, z, 0.9, 0.06, 0.3, 'lampCold', { cast: false });
  env.addPool(x, 0, z, 3.4, 0xaacfff, 0.15);
  crate(c, x1 - 0.8, 0, z + 1.8, 0.9, 0.2);
  c.sign(x + 3, 2.4, z1 + 0.16, 1.4, 0.5, 'z', 1, 'wache', 'WACHE', { fg: '#e8e2d0', bg: '#2d3d52' });
}

function warehouse(c: PropCtx, x: number, z: number): void {
  const b = c.b, env = c.env, rng = c.rng;
  const w = 20, d = 12, h = 5.5;
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
  const col = 0xc0bbae, up = 0x7e8a84;
  wall(c, 'x', z0, x0, x1, 0, h, 0.35, 'concrete', [{ a0: x - 3, a1: x + 3, y0: 0, y1: 4.0, frame: false }, { a0: x + 6, a1: x + 8, y0: 3.0, y1: 4.5, glass: true }], col, 'corrugated', 3.0, up);
  wall(c, 'x', z1, x0, x1, 0, h, 0.35, 'concrete', [{ a0: x - 8, a1: x - 5, y0: 3.0, y1: 4.5, glass: true }, { a0: x + 2, a1: x + 5, y0: 3.0, y1: 4.5, glass: true }], col, 'corrugated', 3.0, up);
  wall(c, 'z', x0, z0, z1, 0, h, 0.35, 'concrete', [{ a0: z - 0.7, a1: z + 0.7, y0: 0, y1: 2.3, frame: true }], col, 'corrugated', 3.0, up);
  wall(c, 'z', x1, z0, z1, 0, h, 0.35, 'concrete', [{ a0: z - 4, a1: z - 2, y0: 3.0, y1: 4.5, glass: true }], col, 'corrugated', 3.0, up);
  b.boxMM(x0 - 0.4, h, z0 - 0.4, x1 + 0.4, h + 0.35, z1 + 0.4, 'corrugated', { color: 0x4a5258, col: false });
  // Binder
  for (let i = 0; i <= 5; i++) b.box(x0 + 0.4 + i * (w - 0.8) / 5, h - 0.25, z, 0.25, 0.4, d, 'steel', { color: 0x2a3034, col: false, cast: false, detail: true });
  // Regale & Fracht
  for (let r = 0; r < 3; r++) shelf(c, x - 4, z0 + 2.2 + r * 3.3, 0, 12, 0.9, 3.2);
  shelf(c, x1 - 1.0, z - 1, Math.PI / 2, 8, 0.9, 3.2);
  pallet(c, x - 8, z1 - 1.5, 0.1, 2); pallet(c, x - 6.4, z1 - 1.4, 0, 1, 0x6a7a55);
  crate(c, x + 5, 0, z0 + 1.5, 1.2, 0.3); crate(c, x + 6.3, 0, z0 + 1.7, 0.9, 0.1);
  explosiveBarrel(c, x + 8, z1 - 1.2);
  for (let i = 0; i < 4; i++) barrel(c, x + 6.8 + (i % 2) * 0.6, z1 - 1.0 - Math.floor(i / 2) * 0.6, rng.pick([0x2c4a73, 0x58604a]));
  // Licht
  for (const lx of [-6, 2, 8]) pendantLamp(c, x + lx, h - 0.4, z, 1.2, { color: 0xffc080, intensity: 100, range: 15, flicker: lx === 2 ? 0.8 : 0, coneAlpha: 0.07 });
  wallLamp(c, x0 + 0.25, 3.0, z, 'x', 1, { cold: true, intensity: 35, range: 10 });
  c.sign(x - 0.2, 4.7, z0 - 0.2, 3.0, 0.9, 'z', -1, 'lagerb', 'LAGER B', { fg: '#e8e2d0', bg: '#2d3d52' });
}

// ───────────────────────── Nordhof ─────────────────────────
function northYard(c: PropCtx, info: LayoutInfo): void {
  const b = c.b, env = c.env, rng = c.rng;
  // Ladedock vor der Nordtür
  b.boxMM(-21, 0, -24.5, -11.5, 1.2, -20, 'concrete', { color: 0xaaa69e });
  b.boxMM(-21.1, 1.2, -24.6, -11.4, 1.3, -19.95, 'concrete', { color: 0x7a766e, col: false });
  stairs(c, -21, -22.2, '-x', 2.2, 1.2, 6, 1.9, 'tread', 0x5a5f63);
  b.deco(-12, 0.6, -22.5, 0.3, 0.5, 2.4, 'rubber', { color: 0x111111 });
  // Tanklager NW mit Auffangwanne
  for (const [x, z] of [[-33, -35], [-25.5, -36.5], [-33, -27]] as [number, number][]) fuelTank(c, x, z, 3.2, 4.4, 0x9ea39c);
  pipeRun(c, [[-33, 0.8, -31], [-29, 0.8, -31], [-29, 0.8, -36]], 0.13, 0x6b2f27, 'none'); pipeRun(c, [[-29, 0.8, -31], [-25.5, 0.8, -31], [-25.5, 0.8, -33.3]], 0.1, 0x4f6a4f, 'none');
  b.boxMM(-38, 0, -40, -21.5, 0.9, -39.6, 'concrete', { color: 0x8a867e, col: true });
  explosiveBarrel(c, -22.5, -29.5); explosiveBarrel(c, -22.2, -28.3);
  // Fahrzeugfriedhof
  truck(c, -10, -31, 0.0, { burnt: true }); apc(c, -3, -37, Math.PI / 2, { burnt: true }); jeep(c, -16, -27.5, 1.6, 0x6a6f52, true); jeep(c, 3, -28, 0, 0x6a6f52, false);
  tireStack(c, -19, -34); tireStack(c, -19.9, -34.8, 3); tireStack(c, 5, -33);
  // Container-Reihe am Nordrand
  container(c, -20, -39, 0, { color: PAL.containers[2] }); container(c, -6, -40, 0, { len: 6.06, color: PAL.containers[0] }); container(c, 4, -39.5, 0, { color: PAL.containers[4] });
  container(c, 4, -39.5, 0, { color: PAL.containers[1], y: 2.59 });
  container(c, -28, -22, Math.PI / 2, { len: 6.06, color: PAL.containers[3] });
  stairs(c, -9, -41, '-x', 1.4, 2.59, 12, 4.0, 'tread', 0x555a5e);
  jersey(c, -12, -24, 0, 3); jersey(c, 0, -23.5, 0, 3); blastWall(c, -3, -26, Math.PI / 2, 3.2, 3.0);
  sandbags(c, -17, -22, 0, 3.4, 3);
  crate(c, -14, 0, -36, 1.2, 0.2); crate(c, -12.7, 0, -36.2, 0.9, 0.5); crate(c, -13.8, 1.2, -36, 0.9, 0.9);
  pallet(c, -6, -30, 0.1, 2); pallet(c, 0, -34, 1.6, 1, 0x6a7a55);
  for (let i = 0; i < 6; i++) barrel(c, -26 + (i % 3) * 0.62, -21.8 + Math.floor(i / 3) * 0.62, rng.pick([0x2c4a73, 0x58604a, 0x8a3b2a]));
  dumpster(c, -1, -21.4, 0); dumpster(c, -7, -21.4, 0, 0x2a4a60);
  rubble(c, -14, -31, 3, 12); rubble(c, 5, -23, 2, 6);
  floodPole(c, -30, -22, 10, -20, -32, 130); floodPole(c, -2, -24, 10, -8, -32, 120); floodPole(c, 6, -36, 10, -2, -30, 110);
  fireBarrel(c, -17.5, -25.5);
  // Rauch
  env.emitter('smoke', new THREE.Vector3(-31, 4.8, -31), 1.4, 1.6);
  info.patrol.push({ x: -10, z: -30 }, { x: -26, z: -30 }, { x: 0, z: -32 });
}

// ───────────────────────── Südhof (Containerlabyrinth) ─────────────────────────
function southYard(c: PropCtx, info: LayoutInfo): void {
  const b = c.b, env = c.env, rng = c.rng;
  const cols = PAL.containers;
  // Reihe 1 (Längsrichtung X), Gassen von 2.6 m
  container(c, -30, 25, 0, { color: cols[3] }); container(c, -16, 25, 0, { len: 6.06, color: cols[0] }); container(c, -5, 25, 0, { color: cols[4] });
  container(c, -30, 29.4, 0, { color: cols[1] }); container(c, -17, 29.4, 0, { color: cols[2] }); container(c, -4, 29.4, 0, { len: 6.06, color: cols[7] });
  container(c, -30, 25, 0, { y: 2.59, color: cols[5] }); container(c, -17, 29.4, 0, { y: 2.59, color: cols[6] });
  // Querriegel
  container(c, -35, 35, Math.PI / 2, { color: cols[8] }); container(c, -9, 36, Math.PI / 2, { color: cols[3] }); container(c, 0, 34, Math.PI / 2, { len: 6.06, color: cols[1] });
  container(c, -22, 36, 0, { color: cols[0] }); container(c, -22, 38.6, 0, { len: 6.06, color: cols[5] });
  stairs(c, -37.5, 25, '+x', 1.5, 2.59, 12, 4.4, 'tread', 0x555a5e);
  stairs(c, -9.2, 31.2, '+x', 1.5, 2.59, 12, 4.4, 'tread', 0x555a5e);
  // Straßenseite
  truck(c, -26, 21.6, 0.0, { burnt: false, color: 0x4a5236 });
  jeep(c, -12, 21.5, 0.1, 0x6a6f52, true);
  blastWall(c, -20, 21.8, 0, 3.2, 3.0); jersey(c, -8, 22, 0, 3); jersey(c, 2.5, 22.5, 0, 3);
  sandbags(c, -1, 24, Math.PI / 2, 3.4, 3); sandbags(c, -14, 33, 0, 3.0, 2);
  crate(c, 5, 0, 30, 1.2, 0.2); crate(c, 6.3, 0, 30.5, 0.9, 0.4); crate(c, 5.4, 1.2, 30, 0.9, 0.9);
  pallet(c, 2, 38, 0.1, 2);
  for (let i = 0; i < 5; i++) barrel(c, -37 + i * 0.62, 21.3, rng.pick([0x2c4a73, 0x58604a, 0x8a3b2a]));
  explosiveBarrel(c, -24.5, 31.8); explosiveBarrel(c, -13, 27.2);
  dumpster(c, 4, 22, 0, 0x2f5a3a); dumpster(c, 6.5, 22, 0, 0x2a4a60);
  tireStack(c, -37, 33); tireStack(c, 6, 36);
  rubble(c, -10, 31, 2.4, 9); rubble(c, 2, 26, 2, 6);
  floodPole(c, -24, 22.8, 10, -20, 32, 130); floodPole(c, -2, 21.5, 10, -6, 30, 120); floodPole(c, -36, 39, 10, -26, 31, 110);
  fireBarrel(c, -6.5, 27.5);
  env.emitter('smoke', new THREE.Vector3(-12, 1.8, 21.5), 3, 1);
  info.patrol.push({ x: -20, z: 27 }, { x: -8, z: 32 }, { x: 0, z: 28 });
}

// ───────────────────────── Westgasse ─────────────────────────
function westAlley(c: PropCtx, info: LayoutInfo): void {
  const b = c.b, env = c.env;
  dumpster(c, -38.6, -12, Math.PI / 2); dumpster(c, -38.6, 14, Math.PI / 2, 0x2a4a60);
  pipeRun(c, [[-36.1, 5.5, -20], [-36.1, 5.5, 20]], 0.14, 0x6a6a52); pipeRun(c, [[-36.1, 2.2, -8], [-36.1, 2.2, 8]], 0.1, 0x4f6a4f);
  for (let i = 0; i < 4; i++) barrel(c, -38.8, -4 + i * 0.62, 0x58604a);
  crate(c, -38.4, 0, 6, 1.0, 0.2); crate(c, -38.5, 0, 7.2, 0.8, 0.5);
  jersey(c, -38, 3, 0, 3);
  wallLamp(c, -36.0, 3.2, -8, 'x', -1, { intensity: 70, range: 13 }); wallLamp(c, -36.0, 3.2, 10, 'x', -1, { intensity: 70, range: 13, flicker: 0.9 });
  env.addPool(-37.8, 0, -8, 3.4, 0xffb070, 0.2); env.addPool(-37.8, 0, 10, 3.4, 0xffb070, 0.2);
  env.emitter('steam', new THREE.Vector3(-38.5, 0.3, -16), 3.5, 0.8, new THREE.Vector3(0, 1, 0.2));
  info.patrol.push({ x: -38, z: -14 }, { x: -38, z: 14 });
}

// ───────────────────────── Umfassung ─────────────────────────
function perimeter(c: PropCtx): void {
  const b = c.b;
  const h = 4.6;
  const wallCol = 0xaaa69d;
  wall(c, 'x', -41.7, -41, 59, 0, h, 0.7, 'concrete', [], wallCol);
  wall(c, 'x', 41.7, -41, 59, 0, h, 0.7, 'concrete', [], wallCol);
  wall(c, 'z', -40.7, -42, 42, 0, h, 0.7, 'concrete', [], wallCol);
  // Ostseite wird teilweise vom Tor gebildet
  wall(c, 'z', 58.7, -42, -6.4, 0, h, 0.7, 'concrete', [], wallCol); wall(c, 'z', 58.7, 6.4, 42, 0, h, 0.7, 'concrete', [], wallCol);
  // Pfeiler & Stacheldraht
  for (let x = -40; x <= 58; x += 6) for (const z of [-41.35, 41.35]) b.deco(x, h / 2 + 0.1, z, 0.9, h + 0.2, 0.9, 'concrete', { color: 0x9a968e, detail: true });
  for (let z = -40; z <= 42; z += 6) { b.deco(-40.35, h / 2 + 0.1, z, 0.9, h + 0.2, 0.9, 'concrete', { color: 0x9a968e, detail: true }); b.deco(58.35, h / 2 + 0.1, z, 0.9, h + 0.2, 0.9, 'concrete', { color: 0x9a968e, detail: true }); }
  const razor = (x0: number, z0: number, x1: number, z1: number): void => {
    const a = new THREE.Vector3(x0, h + 0.3, z0), e = new THREE.Vector3(x1, h + 0.3, z1);
    const len = a.distanceTo(e), turns = Math.floor(len / 0.6);
    const ang = Math.atan2(e.x - a.x, e.z - a.z);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= turns * 5; i++) { const t = i / (turns * 5); const p = a.clone().lerp(e, t); const ph = t * turns * Math.PI * 2; pts.push(new THREE.Vector3(p.x + Math.cos(ph) * 0.3 * Math.cos(ang), p.y + Math.sin(ph) * 0.3, p.z - Math.cos(ph) * 0.3 * Math.sin(ang))); }
    b.tube(pts, 0.012, 'steel', { color: 0x8a8f94, seg: pts.length, tension: 0, detail: true, cast: false });
  };
  razor(-40.5, -41.7, 58.5, -41.7); razor(-40.5, 41.7, 58.5, 41.7); razor(-40.7, -41.5, -40.7, 41.5); razor(58.7, -41.5, 58.7, 41.5);
  // Wand-Beschriftung
  c.sign(-18, 2.4, 41.3, 4, 1.0, 'z', -1, 'p1', 'FORWARD BASE KESTREL', { fg: '#d8d2c0', bg: null });
  c.sign(12, 2.4, -41.3, 4, 1.0, 'z', 1, 'p2', 'KEIN ZUTRITT', { fg: '#c93a2a', bg: null });
}

// ───────────────────────── Kulisse ─────────────────────────
function backdrop(c: PropCtx): void {
  const b = c.b;
  // Weites Gelände außerhalb
  b.boxMM(-420, -0.6, -420, 420, -0.06, 420, 'dirt', { col: false, cast: false, color: 0x6e6450, uvScale: 6 });
  // Berge (Silhouetten) als Ring, nur vom Nebel gefärbt
  const R = 330, N = 96;
  const pos: number[] = [], idx: number[] = [];
  const rng = c.rng;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const h = 20 + Math.sin(a * 3 + 1) * 14 + Math.sin(a * 7) * 8 + rng.next() * 8 + Math.max(0, Math.sin(a * 2 + 0.4)) * 30;
    pos.push(Math.cos(a) * R, -2, Math.sin(a) * R, Math.cos(a) * (R + 30), h, Math.sin(a) * (R + 30));
  }
  for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({ color: 0x28302f, fog: true, side: THREE.DoubleSide });
  const m = new THREE.Mesh(g, mat);
  m.frustumCulled = false; m.name = 'mountains';
  b.group.add(m);
  // Nadelbäume (instanziert)
  const trunk = new THREE.CylinderGeometry(0.2, 0.3, 2.2, 5); trunk.translate(0, 1.1, 0);
  const crown = new THREE.ConeGeometry(2.2, 7.5, 7); crown.translate(0, 5.5, 0);
  const crown2 = new THREE.ConeGeometry(1.6, 5.5, 7); crown2.translate(0, 8.6, 0);
  const tmpl: THREE.BufferGeometry[] = [trunk, crown, crown2].map((gg, i) => {
    const q = gg.toNonIndexed();
    const cnt = q.attributes.position.count;
    const col = new Float32Array(cnt * 3);
    const cc = i === 0 ? new THREE.Color(0x3a2c20) : new THREE.Color(0x1f3326);
    for (let k = 0; k < cnt; k++) { col[k * 3] = cc.r; col[k * 3 + 1] = cc.g; col[k * 3 + 2] = cc.b; }
    q.setAttribute('color', new THREE.BufferAttribute(col, 3));
    q.deleteAttribute('uv');
    return q;
  });
  const treeGeo = mergeSimple(tmpl);
  const mats: THREE.Matrix4[] = [];
  for (let i = 0; i < 260; i++) {
    const a = rng.next() * Math.PI * 2, r = 70 + Math.pow(rng.next(), 0.7) * 140;
    const x = Math.cos(a) * r * 1.2, z = Math.sin(a) * r;
    if (x > -50 && x < 68 && z > -52 && z < 52) continue;
    const s = 0.8 + rng.next() * 1.3;
    mats.push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rng.next() * 6, 0)), new THREE.Vector3(s, s * (0.9 + rng.next() * 0.4), s)));
  }
  const treeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  treeMat.userData = { env: 0.3 };
  c.b.lib.extra.tree = treeMat;
  const im = c.b.instances(treeGeo, treeMat, mats, false);
  if (im) im.name = 'trees';
  // Ferne Silhouetten (Industrie)
  for (let i = 0; i < 14; i++) {
    const a = rng.next() * Math.PI * 2, r = 130 + rng.next() * 60;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.abs(x) < 70 && Math.abs(z) < 60) continue;
    b.box(x, 8 + rng.next() * 6, z, 8 + rng.next() * 12, 16 + rng.next() * 12, 8 + rng.next() * 10, 'concrete', { col: false, cast: false, color: 0x4c5558, detail: true });
  }
}

function mergeSimple(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let total = 0;
  for (const g of list) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let o = 0;
  for (const g of list) {
    pos.set((g.attributes.position as THREE.BufferAttribute).array as Float32Array, o * 3);
    nor.set((g.attributes.normal as THREE.BufferAttribute).array as Float32Array, o * 3);
    col.set((g.attributes.color as THREE.BufferAttribute).array as Float32Array, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return out;
}

// ───────────────────────── Spawns & Pfade ─────────────────────────
function spawnsAndPaths(info: LayoutInfo): void {
  const S = (x: number, z: number, zone: string): void => { info.spawns.push({ x, z, zone }); };
  // Osten (Tor)
  S(54, -20, 'east'); S(55, 0, 'east'); S(54, 20, 'east'); S(50, -10, 'east'); S(46, 12, 'east'); S(40, -26, 'east'); S(44, 32, 'east');
  // Norden
  S(-10, -38, 'north'); S(0, -30, 'north'); S(-35, -38, 'north'); S(8, -38, 'north'); S(-24, -24, 'north');
  // Süden
  S(-10, 38, 'south'); S(-30, 36.5, 'south'); S(2, 32, 'south'); S(-36, 28, 'south'); S(5, 39, 'south');
  // Westgasse / Halle
  S(-38, -16, 'west'); S(-38, 16, 'west'); S(-33, -9, 'hall'); S(4, -10, 'hall');
  S(32, 32, 'warehouse');
  info.menuPath.push(
    new THREE.Vector3(5, 1.9, 14), new THREE.Vector3(-8, 2.4, 14), new THREE.Vector3(-22, 2.6, 12), new THREE.Vector3(-30, 2.1, 2), new THREE.Vector3(-24, 2.8, -10), new THREE.Vector3(-8, 2.2, -10), new THREE.Vector3(4, 2.0, -4),
  );
  info.menuLook.push(
    new THREE.Vector3(-14, 1.6, 4), new THREE.Vector3(-18, 2.2, 2), new THREE.Vector3(-10, 1.5, -4), new THREE.Vector3(-14, 2.4, -8), new THREE.Vector3(-6, 1.3, 0), new THREE.Vector3(-4, 1.7, 4), new THREE.Vector3(-14, 2.2, 4),
  );
}

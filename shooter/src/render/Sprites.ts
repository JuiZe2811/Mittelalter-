import * as THREE from 'three';

/** Kleine Canvas-Texturen für Effekte, Decals, Reticles & Beschriftungen. */
const cache = new Map<string, THREE.Texture>();

function canvas(w: number, h = w): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })!];
}

function tex(c: HTMLCanvasElement, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

// einfaches Value-Noise für Sprites (nicht kachelbar)
function makeNoise(seed: number): (x: number, y: number) => number {
  const g = new Float32Array(64 * 64);
  let s = seed >>> 0;
  for (let i = 0; i < g.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; g[i] = s / 4294967296; }
  const at = (x: number, y: number): number => g[((y & 63) << 6) | (x & 63)];
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), tx = x - xi, ty = y - yi;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
}

function once(key: string, make: () => THREE.Texture): THREE.Texture {
  let t = cache.get(key);
  if (!t) { t = make(); cache.set(key, t); }
  return t;
}

/** Weicher runder Punkt. */
export const softDot = (): THREE.Texture => once('softDot', () => {
  const [c, x] = canvas(64);
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return tex(c);
});

/**
 * Rauch-/Staub-Puff: A = Dichte, RGB = Normale (xy) + Höhe → Partikel-Shader beleuchtet das Sprite „volumetrisch“.
 */
export const puffNormal = (variant = 0): THREE.Texture => once('puff' + variant, () => {
  const N = 128;
  const [c, x] = canvas(N);
  const img = x.createImageData(N, N);
  const n = makeNoise(77 + variant * 31);
  const hgt = new Float32Array(N * N), dens = new Float32Array(N * N);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1;
      const r = Math.hypot(u, v);
      const f = n(i * 0.07, j * 0.07) * 0.55 + n(i * 0.14 + 9, j * 0.14 + 3) * 0.3 + n(i * 0.3 + 5, j * 0.3 + 11) * 0.15;
      const edge = Math.max(0, 1 - r * (0.95 + f * 0.25));
      const d = Math.pow(edge, 0.9) * (0.65 + f * 0.7);
      dens[j * N + i] = Math.min(1, d);
      hgt[j * N + i] = Math.sqrt(Math.max(0, 1 - r * r)) * (0.5 + f * 0.8) * Math.min(1, d * 2);
    }
  }
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const o = (j * N + i) * 4;
      const hx = hgt[j * N + Math.min(N - 1, i + 1)] - hgt[j * N + Math.max(0, i - 1)];
      const hy = hgt[Math.min(N - 1, j + 1) * N + i] - hgt[Math.max(0, j - 1) * N + i];
      let nx = -hx * 6, ny = hy * 6, nz = 1;
      const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
      img.data[o] = (nx * 0.5 + 0.5) * 255; img.data[o + 1] = (ny * 0.5 + 0.5) * 255; img.data[o + 2] = (nz * 0.5 + 0.5) * 255;
      img.data[o + 3] = dens[j * N + i] * 255;
    }
  }
  x.putImageData(img, 0, 0);
  const t = tex(c, false);
  return t;
});

/** Feuer-/Glut-Puff (additiv): Helligkeit in Alpha, Verlauf gelb→rot im Shader. */
export const fireTex = (): THREE.Texture => once('fire', () => {
  const N = 128;
  const [c, x] = canvas(N);
  const img = x.createImageData(N, N);
  const n = makeNoise(5);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1, r = Math.hypot(u, v);
      const f = n(i * 0.09, j * 0.09) * 0.6 + n(i * 0.2 + 7, j * 0.2) * 0.4;
      const a = Math.max(0, 1 - r) * (0.55 + f * 0.9);
      const o = (j * N + i) * 4;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = 255;
      img.data[o + 3] = Math.min(255, Math.pow(a, 1.4) * 330);
    }
  }
  x.putImageData(img, 0, 0);
  return tex(c, false);
});

/** Funke / Streifen: wird in Bewegungsrichtung gestreckt. */
export const sparkTex = (): THREE.Texture => once('spark', () => {
  const [c, x] = canvas(32, 64);
  const g = x.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.beginPath(); x.ellipse(16, 32, 5, 31, 0, 0, Math.PI * 2); x.fill();
  const g2 = x.createRadialGradient(16, 32, 0, 16, 32, 14);
  g2.addColorStop(0, 'rgba(255,255,255,0.9)'); g2.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g2; x.fillRect(0, 0, 32, 64);
  return tex(c);
});

/** Schockwellen-Ring. */
export const ringTex = (): THREE.Texture => once('ring', () => {
  const [c, x] = canvas(128);
  const g = x.createRadialGradient(64, 64, 20, 64, 64, 63);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.7, 'rgba(255,255,255,0.35)'); g.addColorStop(0.88, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return tex(c);
});

/** Mündungsfeuer-Stern mit Spikes. */
export const flashStarTex = (): THREE.Texture => once('flashStar', () => {
  const [c, x] = canvas(128);
  x.translate(64, 64);
  const g = x.createRadialGradient(0, 0, 0, 0, 0, 64);
  g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(0.18, 'rgba(255,214,130,0.95)'); g.addColorStop(0.5, 'rgba(255,140,40,0.35)'); g.addColorStop(1, 'rgba(255,90,0,0)');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, 64, 0, Math.PI * 2); x.fill();
  x.globalCompositeOperation = 'lighter';
  const spikes = 7;
  for (let i = 0; i < spikes; i++) {
    const a = (i / spikes) * Math.PI * 2 + 0.2 + (i % 2) * 0.12;
    const len = 38 + ((i * 37) % 26);
    x.save(); x.rotate(a);
    const sg = x.createLinearGradient(0, 0, len, 0);
    sg.addColorStop(0, 'rgba(255,240,200,0.95)'); sg.addColorStop(1, 'rgba(255,150,40,0)');
    x.fillStyle = sg;
    x.beginPath(); x.moveTo(0, -4); x.lineTo(len, 0); x.lineTo(0, 4); x.closePath(); x.fill();
    x.restore();
  }
  return tex(c);
});

/** Einschussloch (Beton/Putz): dunkler Kern, abgeplatzter Rand. */
export const bulletHoleTex = (kind: 'concrete' | 'metal' | 'wood' = 'concrete'): THREE.Texture => once('hole' + kind, () => {
  const N = 64;
  const [c, x] = canvas(N);
  const n = makeNoise(kind === 'metal' ? 3 : kind === 'wood' ? 9 : 17);
  const img = x.createImageData(N, N);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1, r = Math.hypot(u, v);
      const f = n(i * 0.25, j * 0.25);
      const core = r < 0.12 + f * 0.04 ? 1 : 0;
      const chip = Math.max(0, 1 - r / (0.7 + f * 0.25));
      const o = (j * N + i) * 4;
      let col = 0, a = 0;
      if (kind === 'metal') { col = core ? 8 : 40 + f * 40; a = core ? 255 : chip * 180 * (r < 0.38 ? 1 : 0.4); }
      else if (kind === 'wood') { col = core ? 10 : 80 + f * 40; a = core ? 255 : chip * 200; }
      else { col = core ? 8 : 150 + f * 60; a = core ? 255 : Math.pow(chip, 1.3) * 190; }
      img.data[o] = col; img.data[o + 1] = col * (kind === 'wood' ? 0.8 : 1); img.data[o + 2] = col * (kind === 'wood' ? 0.6 : 1); img.data[o + 3] = a;
    }
  }
  x.putImageData(img, 0, 0);
  return tex(c);
});

/** Verbrennungsfleck (Explosionen). */
export const scorchTex = (): THREE.Texture => once('scorch', () => {
  const N = 128;
  const [c, x] = canvas(N);
  const n = makeNoise(41);
  const img = x.createImageData(N, N);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1, r = Math.hypot(u, v);
      const f = n(i * 0.1, j * 0.1) * 0.6 + n(i * 0.25, j * 0.25) * 0.4;
      const a = Math.max(0, 1 - r * (0.9 + f * 0.4));
      const o = (j * N + i) * 4;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = 6;
      img.data[o + 3] = Math.pow(a, 0.8) * 235;
    }
  }
  x.putImageData(img, 0, 0);
  return tex(c);
});

/** Vertikaler Verlauf für Lichtkegel / Lichtstrahlen (oben hell → unten transparent). */
export const coneGradTex = (): THREE.Texture => once('coneGrad', () => {
  const [c, x] = canvas(8, 128);
  const g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 8, 128);
  const t = tex(c); return t;
});

/** Weicher Lichtfleck für Boden-Lichtpfützen und Glow-Sprites. */
export const lightPoolTex = (): THREE.Texture => once('lightPool', () => {
  const [c, x] = canvas(128);
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.6)'); g.addColorStop(0.6, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return tex(c);
});

/** Weicher Kontakt-Schatten (rechteckig, abgerundet). */
export const blobShadowTex = (): THREE.Texture => once('blob', () => {
  const [c, x] = canvas(64);
  const g = x.createRadialGradient(32, 32, 4, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(0.55, 'rgba(0,0,0,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return tex(c);
});

/** Reticles für Visiere. */
export const reticleTex = (kind: 'reddot' | 'holo' | 'acog' | 'scope'): THREE.Texture => once('ret' + kind, () => {
  const N = 256;
  const [c, x] = canvas(N);
  x.translate(N / 2, N / 2);
  if (kind === 'reddot') {
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 14);
    g.addColorStop(0, 'rgba(255,40,30,1)'); g.addColorStop(0.4, 'rgba(255,50,40,0.9)'); g.addColorStop(1, 'rgba(255,30,20,0)');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, 14, 0, Math.PI * 2); x.fill();
  } else if (kind === 'holo') {
    x.strokeStyle = 'rgba(255,60,40,0.95)'; x.lineWidth = 3;
    x.beginPath(); x.arc(0, 0, 64, 0, Math.PI * 2); x.stroke();
    x.fillStyle = 'rgba(255,60,40,1)'; x.beginPath(); x.arc(0, 0, 3.5, 0, Math.PI * 2); x.fill();
    for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
      x.save(); x.rotate(a); x.fillRect(-1.5, -82, 3, 18); x.restore();
    }
  } else if (kind === 'acog') {
    x.fillStyle = 'rgba(255,50,30,1)'; x.strokeStyle = 'rgba(255,50,30,0.95)'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, -4); x.lineTo(-26, 52); x.moveTo(0, -4); x.lineTo(26, 52); x.stroke();
    x.beginPath(); x.arc(0, 0, 2.5, 0, Math.PI * 2); x.fill();
    x.fillRect(-40, 22, 80, 2.5); x.fillRect(-26, 52, 52, 2.5);
    x.fillRect(-1.5, 52, 3, 60);
    x.fillRect(-90, -1, 52, 2.5); x.fillRect(38, -1, 52, 2.5);
  } else {
    // Zielfernrohr: feines Fadenkreuz mit Mil-Dots
    x.strokeStyle = 'rgba(5,5,5,0.95)'; x.fillStyle = 'rgba(5,5,5,0.95)'; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(-128, 0); x.lineTo(-10, 0); x.moveTo(10, 0); x.lineTo(128, 0); x.moveTo(0, -128); x.lineTo(0, -10); x.moveTo(0, 10); x.lineTo(0, 128); x.stroke();
    x.lineWidth = 4;
    x.beginPath(); x.moveTo(-128, 0); x.lineTo(-52, 0); x.moveTo(52, 0); x.lineTo(128, 0); x.moveTo(0, -128); x.lineTo(0, -52); x.moveTo(0, 52); x.lineTo(0, 128); x.stroke();
    for (let i = 1; i <= 4; i++) { for (const s of [-1, 1]) { x.beginPath(); x.arc(s * i * 14 + (s > 0 ? 6 : -6), 0, 1.8, 0, 7); x.fill(); x.beginPath(); x.arc(0, s * i * 14 + (s > 0 ? 6 : -6), 1.8, 0, 7); x.fill(); } }
  }
  return tex(c);
});

/** Kreide-/Schablonen-Text für Container, Schilder, Boden. */
export function stencilTex(text: string, opts: { w?: number; h?: number; fg?: string; bg?: string | null; font?: string; weathered?: boolean } = {}): THREE.CanvasTexture {
  const w = opts.w ?? 256, h = opts.h ?? 128;
  const [c, x] = canvas(w, h);
  if (opts.bg) { x.fillStyle = opts.bg; x.fillRect(0, 0, w, h); }
  x.fillStyle = opts.fg ?? '#e8e2d0';
  x.font = opts.font ?? `bold ${Math.floor(h * 0.62)}px "Arial Narrow", Impact, sans-serif`;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, w / 2, h / 2 + h * 0.04);
  if (opts.weathered) {
    const img = x.getImageData(0, 0, w, h);
    const n = makeNoise(text.length * 13 + 5);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const f = n(i * 0.12, j * 0.12) * 0.6 + n(i * 0.4, j * 0.4) * 0.4;
      if (f > 0.6) img.data[(j * w + i) * 4 + 3] *= 0.15;
    }
    x.putImageData(img, 0, 0);
  }
  return tex(c) as THREE.CanvasTexture;
}

/** Splitter für Glas (dreieckig). */
export const glassShardTex = (): THREE.Texture => once('shard', () => {
  const [c, x] = canvas(32);
  x.fillStyle = 'rgba(190,225,235,0.8)';
  x.beginPath(); x.moveTo(4, 28); x.lineTo(16, 3); x.lineTo(28, 22); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 1.5; x.stroke();
  return tex(c);
});

export function disposeSprites(): void { for (const t of cache.values()) t.dispose(); cache.clear(); }

/** Blutfleck (Wand/Boden): unregelmäßiger Klecks mit Spritzern. */
export const bloodTex = (): THREE.Texture => once('blood', () => {
  const N = 128;
  const [c, x] = canvas(N);
  const n = makeNoise(23);
  x.clearRect(0, 0, N, N);
  const img = x.createImageData(N, N);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1, r = Math.hypot(u, v);
      const f = n(i * 0.16, j * 0.16) * 0.6 + n(i * 0.4 + 3, j * 0.4) * 0.4;
      const blob = Math.max(0, 1 - r * (1.05 - f * 0.55));
      const speck = n(i * 0.9 + 11, j * 0.9 + 5) > 0.82 && r < 0.9 ? 0.8 : 0;
      const a = Math.min(1, Math.pow(blob, 0.7) * 1.4 + speck);
      const o = (j * N + i) * 4;
      img.data[o] = 70 + f * 30; img.data[o + 1] = 4; img.data[o + 2] = 6;
      img.data[o + 3] = a * 235;
    }
  }
  x.putImageData(img, 0, 0);
  return tex(c);
});

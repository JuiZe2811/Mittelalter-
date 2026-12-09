import * as THREE from 'three';
import type { TexOut } from './texgen';
import TexWorker from './tex.worker?worker';
import { generateTexture, RECIPES } from './texgen';

export interface PBRSet { map: THREE.DataTexture; normalMap: THREE.DataTexture; ormMap: THREE.DataTexture }

function dataTex(data: Uint8ClampedArray, n: number, srgb: boolean, aniso: number): THREE.DataTexture {
  const t = new THREE.DataTexture(new Uint8Array(data.buffer, data.byteOffset, data.byteLength), n, n, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = aniso;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}

/**
 * Lädt/generiert alle PBR-Sets. Berechnung läuft in einem Web-Worker (Fallback: Hauptthread).
 */
export async function buildTextureSets(size: number, aniso: number, onProgress?: (p: number, name: string) => void): Promise<Record<string, PBRSet>> {
  const names = Object.keys(RECIPES);
  const sets: Record<string, PBRSet> = {};
  let done = 0;
  const finish = (name: string, t: TexOut): void => {
    sets[name] = {
      map: dataTex(t.albedo, t.size, name !== 'detail', aniso),
      normalMap: dataTex(t.normal, t.size, false, aniso),
      ormMap: dataTex(t.orm, t.size, false, aniso),
    };
    done++;
    onProgress?.(done / names.length, name);
  };

  let useWorker = typeof Worker !== 'undefined';
  if (useWorker) {
    try {
      await new Promise<void>((resolve, reject) => {
        const w = new TexWorker();
        const timeout = window.setTimeout(() => { w.terminate(); reject(new Error('worker timeout')); }, 25000);
        w.onmessage = (e: MessageEvent<{ name: string; tex?: TexOut; error?: string }>) => {
          if (e.data.error || !e.data.tex) { clearTimeout(timeout); w.terminate(); reject(new Error(e.data.error)); return; }
          finish(e.data.name, e.data.tex);
          if (done >= names.length) { clearTimeout(timeout); w.terminate(); resolve(); }
        };
        w.onerror = (ev) => { clearTimeout(timeout); w.terminate(); reject(new Error(ev.message)); };
        w.postMessage({ jobs: names.map((name) => ({ name, size })) });
      });
    } catch (err) {
      console.warn('Textur-Worker fehlgeschlagen, nutze Hauptthread:', err);
      useWorker = false;
    }
  }
  if (!useWorker) {
    for (const name of names) {
      if (sets[name]) continue;
      finish(name, generateTexture(name, size));
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  return sets;
}

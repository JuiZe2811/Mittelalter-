import * as THREE from 'three';
import type { World } from '../arena/Collision';
import type { Player } from '../player/Player';
import type { LightPool } from '../render/Lighting';

export type PickupKind = 'health' | 'ammo';

interface Pickup { kind: PickupKind; mesh: THREE.Group; t: number; baseY: number; life: number }

function crossTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8ecef'; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#c4262e'; g.fillRect(50, 24, 28, 80); g.fillRect(24, 50, 80, 28);
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6; g.strokeRect(3, 3, 122, 122);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function ammoTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#4b5a34'; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#d9b227'; for (let i = 0; i < 3; i++) g.fillRect(22 + i * 30, 30, 16, 68);
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 6; g.strokeRect(3, 3, 122, 122);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** Aufsammelbare Gesundheits- und Munitionskisten. */
export class Pickups {
  readonly group = new THREE.Group();
  private items: Pickup[] = [];
  private matHealth: THREE.MeshStandardMaterial;
  private matAmmo: THREE.MeshStandardMaterial;
  private matPlain: THREE.MeshStandardMaterial;
  private geo = new THREE.BoxGeometry(0.34, 0.22, 0.24);
  private glowMat: THREE.MeshBasicMaterial[];
  onPickup: ((kind: PickupKind) => boolean) | null = null;

  constructor(private world: World, private player: Player, private lights: LightPool) {
    this.matHealth = new THREE.MeshStandardMaterial({ map: crossTexture(), roughness: 0.55, metalness: 0.1, emissive: 0x331111, emissiveIntensity: 0.6 });
    this.matAmmo = new THREE.MeshStandardMaterial({ map: ammoTexture(), roughness: 0.6, metalness: 0.2, emissive: 0x2a2208, emissiveIntensity: 0.6 });
    this.matPlain = new THREE.MeshStandardMaterial({ color: 0x444a40, roughness: 0.7, metalness: 0.3 });
    this.glowMat = [
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 1.4, 0.5), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.0, 0.25), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
    ];
    void lights;
  }

  spawn(kind: PickupKind, x: number, z: number): void {
    if (this.items.length >= 7) this.remove(0);
    const y = this.world.groundAt(x, z, 3, 0.2, 2.5);
    const g = new THREE.Group();
    const mat = kind === 'health' ? this.matHealth : this.matAmmo;
    const box = new THREE.Mesh(this.geo, [this.matPlain, this.matPlain, mat, this.matPlain, this.matPlain, this.matPlain] as THREE.Material[]);
    box.castShadow = true;
    // Texturierte Fläche oben, die anderen einfarbig
    const mats = [this.matPlain, this.matPlain, mat, this.matPlain, mat, mat];
    box.material = mats;
    g.add(box);
    // Lichtschein (Marker)
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.5, 24), this.glowMat[kind === 'health' ? 0 : 1]);
    ring.rotation.x = -Math.PI / 2; ring.position.y = -0.02; ring.renderOrder = 11;
    g.add(ring);
    g.position.set(x, y + 0.35, z);
    this.group.add(g);
    this.items.push({ kind, mesh: g, t: Math.random() * 6, baseY: y, life: 28 });
  }

  private remove(i: number): void {
    const it = this.items[i];
    this.group.remove(it.mesh);
    this.items.splice(i, 1);
  }

  clear(): void { while (this.items.length) this.remove(this.items.length - 1); }

  update(dt: number): void {
    const p = this.player;
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.t += dt; it.life -= dt;
      const m = it.mesh;
      m.position.y = it.baseY + 0.4 + Math.sin(it.t * 2.4) * 0.07;
      m.rotation.y += dt * 1.4;
      // Ring bleibt flach am Boden
      const ring = m.children[1];
      ring.position.y = -(m.position.y - it.baseY) + 0.04;
      // blinkt kurz vor dem Verschwinden
      m.visible = it.life > 5 || Math.sin(it.t * 14) > -0.2;
      if (it.life <= 0) { this.remove(i); continue; }
      if (!p.alive) continue;
      const dx = p.pos.x - m.position.x, dz = p.pos.z - m.position.z;
      if (dx * dx + dz * dz < 1.6 * 1.6 && Math.abs(p.pos.y + 0.8 - m.position.y) < 1.8) {
        if (this.onPickup?.(it.kind)) this.remove(i);
      }
    }
  }
}

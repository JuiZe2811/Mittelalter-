import * as THREE from 'three';

export interface Lamp {
  pos: THREE.Vector3;
  color: THREE.Color;
  intensity: number;
  range: number;
  /** 0 = stabil, >0 = Flackern (Stärke) */
  flicker: number;
  phase: number;
  enabled: boolean;
  /** aktuelle Helligkeit (0..1) nach Flackern */
  level: number;
  /** nur Nacht/innen o. ä. */
  tag?: string;
}

interface Slot {
  light: THREE.PointLight;
  vm: THREE.PointLight;
  lamp: Lamp | null;
  want: Lamp | null;
  fade: number;
  // Transient
  transient: boolean;
  tI: number; tT: number; tDur: number;
}

/**
 * Begrenzter Pool echter Punktlichter. Die vielen Lampen der Arena werden dynamisch den
 * nächstgelegenen Slots zugewiesen (weich ein-/ausgeblendet); Mündungsfeuer/Explosionen nutzen reservierte Slots.
 */
export class LightPool {
  readonly lamps: Lamp[] = [];
  private slots: Slot[] = [];
  private selT = 0;
  boost = 1;

  constructor(private scene: THREE.Scene, private vmScene: THREE.Scene, private count: number) { this.rebuild(count); }

  rebuild(count: number): void {
    for (const s of this.slots) { this.scene.remove(s.light); this.vmScene.remove(s.vm); s.light.dispose(); s.vm.dispose(); }
    this.slots = [];
    this.count = count;
    const trans = Math.min(2, Math.max(1, count - 1));
    for (let i = 0; i < count; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 20, 2);
      const vm = new THREE.PointLight(0xffffff, 0, 20, 2);
      this.scene.add(light); this.vmScene.add(vm);
      this.slots.push({ light, vm, lamp: null, want: null, fade: 0, transient: i >= count - trans, tI: 0, tT: 0, tDur: 0 });
    }
  }

  addLamp(pos: THREE.Vector3, color: number, intensity: number, range: number, flicker = 0, tag?: string): Lamp {
    const l: Lamp = { pos: pos.clone(), color: new THREE.Color(color), intensity, range, flicker, phase: Math.random() * 100, enabled: true, level: 1, tag };
    this.lamps.push(l);
    return l;
  }

  /** Kurzzeitiges Licht (Mündungsfeuer, Explosion). */
  flash(pos: THREE.Vector3, color: number, intensity: number, duration: number, range = 14): void {
    let best: Slot | null = null;
    for (const s of this.slots) {
      if (!s.transient) continue;
      const rem = s.tT < s.tDur ? s.tDur - s.tT : 0;
      if (!best || rem < (best.tT < best.tDur ? best.tDur - best.tT : 0)) best = s;
    }
    if (!best) return;
    best.light.position.copy(pos); best.light.color.setHex(color); best.light.distance = range;
    best.tI = intensity; best.tT = 0; best.tDur = duration;
  }

  update(dt: number, time: number, cam: THREE.Vector3): void {
    for (const l of this.lamps) {
      if (!l.enabled) { l.level = 0; continue; }
      if (l.flicker > 0) {
        const t = time * 9 + l.phase;
        const n = Math.sin(t * 1.7) * Math.sin(t * 2.9 + 1.3) + Math.sin(t * 7.1) * 0.35;
        const dropout = Math.sin(time * 0.9 + l.phase * 3.1) > 0.93 - l.flicker * 0.12 ? 0.08 : 1;
        l.level = Math.max(0, Math.min(1, (0.85 + n * 0.18 * l.flicker) * dropout));
      } else l.level = 1;
    }
    this.selT -= dt;
    if (this.selT <= 0) { this.selT = 0.2; this.select(cam); }
    for (const s of this.slots) {
      if (s.transient && s.tT < s.tDur) {
        s.tT += dt;
        const k = Math.max(0, 1 - s.tT / s.tDur);
        s.light.intensity = s.tI * k * k;
        s.vm.position.copy(s.light.position); s.vm.color.copy(s.light.color); s.vm.distance = s.light.distance; s.vm.intensity = s.light.intensity;
        continue;
      }
      if (s.transient) { s.light.intensity = 0; s.vm.intensity = 0; continue; }
      if (s.lamp !== s.want) {
        if (s.fade > 0.02) s.fade = Math.max(0, s.fade - dt * 7);
        else { s.lamp = s.want; if (s.lamp) { s.light.position.copy(s.lamp.pos); s.light.color.copy(s.lamp.color); s.light.distance = s.lamp.range; } }
      } else if (s.lamp) s.fade = Math.min(1, s.fade + dt * 3);
      const I = s.lamp ? s.lamp.intensity * s.lamp.level * s.fade * this.boost : 0;
      s.light.intensity = I;
      s.vm.position.copy(s.light.position); s.vm.color.copy(s.light.color); s.vm.distance = s.light.distance; s.vm.intensity = I;
    }
  }

  private select(cam: THREE.Vector3): void {
    const free = this.slots.filter((s) => !s.transient);
    if (!free.length) return;
    const scored: { l: Lamp; s: number }[] = [];
    for (const l of this.lamps) {
      if (!l.enabled) continue;
      const d2 = l.pos.distanceToSquared(cam);
      if (d2 > (l.range * 1.4) ** 2) continue;
      scored.push({ l, s: d2 / Math.max(1, l.intensity) });
    }
    scored.sort((a, b) => a.s - b.s);
    const want = scored.slice(0, free.length).map((x) => x.l);
    // vorhandene Zuweisungen behalten
    const taken = new Set<Lamp>();
    for (const s of free) { s.want = null; }
    for (const s of free) { if (s.lamp && want.includes(s.lamp) && !taken.has(s.lamp)) { s.want = s.lamp; taken.add(s.lamp); } }
    for (const l of want) {
      if (taken.has(l)) continue;
      const s = free.find((x) => x.want === null);
      if (s) { s.want = l; taken.add(l); }
    }
  }

  dispose(): void {
    for (const s of this.slots) { this.scene.remove(s.light); this.vmScene.remove(s.vm); }
    this.slots = [];
  }
}

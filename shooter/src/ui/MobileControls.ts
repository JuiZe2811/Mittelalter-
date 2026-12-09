import type { Game } from '../game/Game';
import { Save, type TouchButtonLayout } from '../systems/SaveSystem';
import { clamp } from '../core/math';
import { isMobile, vibrate } from '../core/Platform';

type BtnId = 'fire' | 'fire2' | 'ads' | 'reload' | 'jump' | 'crouch' | 'sprint';

interface BtnDef {
  id: BtnId; label: string; icon: string;
  /** Standardposition (Mittelpunkt, Anteile des sicheren Bereichs) und Skalierung */
  d: TouchButtonLayout;
  /** Größe in rem */
  size: number;
  cls?: string;
  /** Finger auf der Taste kann gleichzeitig umsehen (Feuer-Tasten) */
  look?: boolean;
}

/**
 * Vorgabe-Layout für Querformat. Der rechte Daumen ruht auf FEUER und kann dort ziehen, um zu zielen;
 * alle anderen Tasten liegen im Bogen darum. Links: schwebender Joystick, zweites Feuer am oberen Rand.
 */
const DEFAULTS: BtnDef[] = [
  { id: 'fire', label: 'FEUER', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>', d: { x: 0.885, y: 0.56, s: 1 }, size: 7.4, cls: 'fire', look: true },
  { id: 'ads', label: 'ZIEL', icon: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.5"/>', d: { x: 0.765, y: 0.47, s: 1 }, size: 5.2 },
  { id: 'reload', label: 'LADEN', icon: '<path d="M5 12a7 7 0 1 1 2.2 5.1"/><path d="M5 18v-5h5"/>', d: { x: 0.745, y: 0.72, s: 1 }, size: 4.4 },
  { id: 'jump', label: 'SPRUNG', icon: '<path d="M12 19V6M6 11l6-6 6 6"/>', d: { x: 0.955, y: 0.84, s: 1 }, size: 4.6 },
  { id: 'crouch', label: 'DUCKEN', icon: '<path d="M12 5v14M6 13l6 6 6-6"/>', d: { x: 0.845, y: 0.88, s: 1 }, size: 4.2 },
  { id: 'sprint', label: 'SPRINT', icon: '<path d="M13 4 6 14h5l-1 6 7-10h-5z"/>', d: { x: 0.32, y: 0.86, s: 1 }, size: 4.2 },
  { id: 'fire2', label: 'FEUER', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>', d: { x: 0.085, y: 0.36, s: 1 }, size: 5.0, cls: 'fire', look: true },
];

/** Position des (ruhenden) Joysticks als Anteil des sicheren Bereichs. */
const JOY_HOME = { x: 0.15, y: 0.7 };
/** Breite der Joystick-Zone (Rest = Umsehen) */
const ZONE_SPLIT = 0.4;
/** Bewegung (px), die ein Finger auf FEUER braucht, bevor er das Umsehen steuert (verhindert Zittern beim Halten). */
const FIRE_DRAG_DEAD = 7;

/** Zeiger an ein Element binden; schlägt auf manchen Geräten/Emulationen fehl – dann ohne Capture weiterarbeiten. */
function capture(el: HTMLElement, id: number): void {
  try { el.setPointerCapture(id); } catch { /* ohne Capture weiterarbeiten */ }
}

interface BtnRec {
  def: BtnDef; el: HTMLElement; pid: number;
  /** Feuer-Taste: Ausgangspunkt/letzte Position des ziehenden Fingers */
  ox: number; oy: number; lx: number; ly: number; moved: boolean;
  /** Zielen-Taste: Zeitpunkt des Drückens und ob dieser Druck das Zielen eingeschaltet hat */
  t0: number; adsOn: boolean;
}

/** Mehrfinger-Touchsteuerung: schwebender Joystick, Wischen zum Umsehen, Aktionstasten, anpassbares Layout. */
export class MobileControls {
  private root: HTMLElement;
  private zoneL: HTMLElement;
  private zoneR: HTMLElement;
  private joy: HTMLElement;
  private knob: HTMLElement;
  private btns = new Map<BtnId, BtnRec>();
  private joyId = -1; private lookId = -1;
  private joyOx = 0; private joyOy = 0; private lookX = 0; private lookY = 0;
  private joyR = 56;
  private editing = false;
  private sel: BtnId | null = null;
  private editBar: HTMLElement | null = null;
  private dragId = -1; private dragBtn: BtnId | null = null;
  private probe: HTMLElement;
  private inset = { t: 0, r: 0, b: 0, l: 0 };
  enabledState = false;
  onEditDone: (() => void) | null = null;

  constructor(private game: Game) {
    this.root = document.getElementById('touch')!;
    this.root.innerHTML = '<div class="tz l"></div><div class="tz r"></div><div class="joy idle"><i></i></div>';
    this.zoneL = this.root.querySelector('.tz.l') as HTMLElement;
    this.zoneR = this.root.querySelector('.tz.r') as HTMLElement;
    this.joy = this.root.querySelector('.joy') as HTMLElement;
    this.knob = this.joy.firstElementChild as HTMLElement;
    // Sonde: liest die Sicherheitsränder (Notch, abgerundete Ecken, Gestenleiste)
    this.probe = document.createElement('div');
    this.probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
    document.body.appendChild(this.probe);
    for (const d of DEFAULTS) this.makeButton(d);
    this.bindZones();
    // Touch-Erkennung (auch Hybridgeräte)
    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') this.setTouchMode(true);
      else if (e.pointerType === 'mouse' && !isMobile) this.setTouchMode(false);
    }, { capture: true, passive: true });
    if (isMobile) this.setTouchMode(true);
    game.events.on('state', (s) => { this.enable(s === 'playing'); });
    window.addEventListener('resize', () => this.layout());
    window.addEventListener('orientationchange', () => setTimeout(() => this.layout(), 200));
    document.addEventListener('contextmenu', (e) => { if (game.input.touchActive) e.preventDefault(); });
    this.layout();
  }

  private setTouchMode(on: boolean): void {
    this.game.input.touchActive = on;
    document.body.classList.toggle('touch', on);
    if (on) this.layout();
  }

  enable(on: boolean): void {
    this.enabledState = on;
    this.root.classList.toggle('on', on || this.editing);
    if (!on) this.releaseAll();
    else this.layout();
  }

  private releaseAll(): void {
    const inp = this.game.input;
    this.joyId = -1; this.lookId = -1;
    inp.moveX = inp.moveY = 0; inp.fire = false; inp.sprintHeld = false; inp.crouchHeld = false;
    this.resetJoy();
    for (const b of this.btns.values()) { b.pid = -1; b.el.classList.remove('down'); }
  }

  /* ───────────────────────── Aufbau ───────────────────────── */
  private makeButton(def: BtnDef): void {
    const el = document.createElement('div');
    el.className = 'tbtn ' + (def.cls ?? '');
    el.innerHTML = `<svg viewBox="0 0 24 24">${def.icon}</svg><span class="sub">${def.label}</span>`;
    this.root.appendChild(el);
    const rec: BtnRec = { def, el, pid: -1, ox: 0, oy: 0, lx: 0, ly: 0, moved: false, t0: 0, adsOn: false };
    this.btns.set(def.id, rec);
    el.addEventListener('pointerdown', (e) => this.btnDown(e, rec));
    el.addEventListener('pointerup', (e) => this.btnUp(e, rec));
    el.addEventListener('pointercancel', (e) => this.btnUp(e, rec));
    el.addEventListener('pointermove', (e) => this.btnMove(e, rec));
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private lay(id: BtnId): TouchButtonLayout {
    const def = DEFAULTS.find((d) => d.id === id)!;
    return Save.settings.touchLayout[id] ?? def.d;
  }

  private readInsets(): void {
    const cs = getComputedStyle(this.probe);
    this.inset = { t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0 };
  }

  /** Anteil des sicheren Bereichs → Pixel im Fenster. */
  private toPx(x: number, y: number): [number, number] {
    const i = this.inset;
    return [i.l + (window.innerWidth - i.l - i.r) * x, i.t + (window.innerHeight - i.t - i.b) * y];
  }

  private haptic(ms: number): void {
    if (Save.settings.haptics) vibrate(ms);
  }

  /** Positionen und Größen anwenden. */
  layout(): void {
    const s = Save.settings;
    this.readInsets();
    this.root.style.opacity = String(s.touchOpacity);
    const i = this.inset;
    const calcX = (x: number): string => `calc(${i.l}px + (100% - ${i.l + i.r}px) * ${x})`;
    const calcY = (y: number): string => `calc(${i.t}px + (100% - ${i.t + i.b}px) * ${y})`;
    for (const [id, b] of this.btns) {
      const l = this.lay(id);
      const size = b.def.size * l.s * s.touchScale;
      b.el.style.left = calcX(clamp(l.x, 0.04, 0.96)); b.el.style.top = calcY(clamp(l.y, 0.06, 0.94));
      b.el.style.width = b.el.style.height = size + 'rem';
      const show = (id !== 'sprint' || !s.autoSprint) && (id !== 'fire2' || s.leftFire);
      b.el.style.display = show || this.editing ? 'flex' : 'none';
    }
    // Zonen: links Joystick, rechts Umsehen
    const split = i.l + (window.innerWidth - i.l - i.r) * ZONE_SPLIT;
    this.zoneL.style.width = split + 'px';
    this.zoneR.style.left = split + 'px';
    this.joyR = Math.max(44, parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.1);
    if (this.joyId < 0) this.resetJoy();
  }

  /** Joystick zurück an die Ruheposition (Hinweisring) */
  private resetJoy(): void {
    const [hx, hy] = this.toPx(JOY_HOME.x, JOY_HOME.y);
    this.joy.style.left = hx + 'px'; this.joy.style.top = hy + 'px';
    this.joy.classList.remove('on', 'run'); this.joy.classList.add('idle');
    this.knob.style.transform = 'translate(0,0)';
  }

  /* ───────────────────────── Zonen (Joystick / Umsehen) ───────────────────────── */
  private bindZones(): void {
    const inp = this.game.input;
    const L = this.zoneL, R = this.zoneR;
    L.addEventListener('pointerdown', (e) => {
      if (this.editing || this.joyId >= 0) return;
      e.preventDefault(); capture(L, e.pointerId);
      this.joyId = e.pointerId; this.joyOx = e.clientX; this.joyOy = e.clientY;
      this.joy.style.left = e.clientX + 'px'; this.joy.style.top = e.clientY + 'px';
      this.joy.classList.add('on'); this.joy.classList.remove('idle', 'run');
      this.knob.style.transform = 'translate(0,0)';
    });
    L.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyId) return;
      e.preventDefault();
      let dx = e.clientX - this.joyOx, dy = e.clientY - this.joyOy;
      const len = Math.hypot(dx, dy), R0 = this.joyR;
      if (len > R0 * 1.3) { // Joystick folgt dem Finger, damit er nie „herausrutscht“
        const k = (len - R0 * 1.3) / len;
        this.joyOx += dx * k; this.joyOy += dy * k;
        this.joy.style.left = this.joyOx + 'px'; this.joy.style.top = this.joyOy + 'px';
        dx = e.clientX - this.joyOx; dy = e.clientY - this.joyOy;
      }
      const dist = Math.hypot(dx, dy) || 1;
      const nx = dx / dist, ny = dy / dist;
      const mag = clamp(dist / R0, 0, 1);
      const dead = 0.1;
      const lin = mag < dead ? 0 : (mag - dead) / (1 - dead);
      const m = Math.pow(lin, 1.25); // feinfühlig im unteren Bereich, volle Stärke am Rand
      inp.moveX = nx * m; inp.moveY = -ny * m;
      const kd = Math.min(dist, R0);
      this.knob.style.transform = `translate(${nx * kd}px, ${ny * kd}px)`;
      // Sprint-Ring: ganz nach vorn drücken
      const run = Save.settings.autoSprint && mag >= 0.92 && ny < -0.35;
      this.joy.classList.toggle('run', run);
    });
    const endJoy = (e: PointerEvent): void => {
      if (e.pointerId !== this.joyId) return;
      this.joyId = -1; inp.moveX = 0; inp.moveY = 0;
      this.resetJoy();
    };
    L.addEventListener('pointerup', endJoy); L.addEventListener('pointercancel', endJoy);

    R.addEventListener('pointerdown', (e) => {
      if (this.editing || this.lookId >= 0) return;
      e.preventDefault(); capture(R, e.pointerId);
      this.lookId = e.pointerId; this.lookX = e.clientX; this.lookY = e.clientY;
    });
    R.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookId) return;
      e.preventDefault();
      // Gebündelte Ereignisse für feinere Auflösung
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of evs.length ? evs : [e]) { inp.lookX += ev.clientX - this.lookX; inp.lookY += ev.clientY - this.lookY; this.lookX = ev.clientX; this.lookY = ev.clientY; }
    });
    const endLook = (e: PointerEvent): void => { if (e.pointerId === this.lookId) this.lookId = -1; };
    R.addEventListener('pointerup', endLook); R.addEventListener('pointercancel', endLook);
  }

  /* ───────────────────────── Tasten ───────────────────────── */
  private fireHeld(): boolean {
    for (const b of this.btns.values()) if (b.def.look && b.pid >= 0) return true;
    return false;
  }

  private btnDown(e: PointerEvent, b: BtnRec): void {
    e.preventDefault(); e.stopPropagation();
    const id = b.def.id, inp = this.game.input;
    if (this.editing) {
      this.dragId = e.pointerId; this.dragBtn = id; this.sel = id;
      capture(b.el, e.pointerId);
      for (const o of this.btns.values()) o.el.classList.toggle('sel', o === b);
      return;
    }
    capture(b.el, e.pointerId);
    b.pid = e.pointerId; b.el.classList.add('down');
    this.haptic(id === 'fire' || id === 'fire2' ? 6 : 10);
    switch (id) {
      case 'fire': case 'fire2':
        inp.fire = true; inp.press('fireTap');
        b.ox = b.lx = e.clientX; b.oy = b.ly = e.clientY; b.moved = false;
        break;
      case 'ads':
        // Antippen = Zielen umschalten · Halten (> 0,35 s) = nur solange gehalten
        b.adsOn = !inp.ads; inp.ads = b.adsOn; b.t0 = e.timeStamp; // Zeitstempel des Fingers (unabhängig von Verzögerungen im Hauptthread)
        b.el.classList.toggle('down', inp.ads);
        break;
      case 'reload': inp.press('reload'); break;
      case 'jump': inp.press('jump'); break;
      case 'crouch': if (Save.settings.crouchToggle) inp.press('crouchToggle'); else inp.crouchHeld = true; break;
      case 'sprint': inp.sprintHeld = true; break;
    }
  }

  private btnUp(e: PointerEvent, b: BtnRec): void {
    const inp = this.game.input;
    if (this.editing) { if (e.pointerId === this.dragId) { this.dragId = -1; this.dragBtn = null; Save.save(); } return; }
    if (e.pointerId !== b.pid) return;
    b.pid = -1;
    if (b.def.id !== 'ads') b.el.classList.remove('down');
    switch (b.def.id) {
      case 'fire': case 'fire2': inp.fire = this.fireHeld(); break;
      case 'ads':
        if (b.adsOn && e.timeStamp - b.t0 > 350) { inp.ads = false; b.el.classList.remove('down'); }
        break;
      case 'crouch': if (!Save.settings.crouchToggle) inp.crouchHeld = false; break;
      case 'sprint': inp.sprintHeld = false; break;
      default: break;
    }
  }

  private btnMove(e: PointerEvent, b: BtnRec): void {
    const inp = this.game.input;
    if (this.editing) {
      if (e.pointerId !== this.dragId || this.dragBtn !== b.def.id) return;
      const i = this.inset;
      const l = { ...this.lay(b.def.id) };
      l.x = clamp((e.clientX - i.l) / Math.max(1, window.innerWidth - i.l - i.r), 0.04, 0.96);
      l.y = clamp((e.clientY - i.t) / Math.max(1, window.innerHeight - i.t - i.b), 0.06, 0.94);
      Save.settings.touchLayout[b.def.id] = l;
      this.layout();
      return;
    }
    // Feuer-Taste gedrückt halten und ziehen = gleichzeitig schießen und zielen
    if (!b.def.look || e.pointerId !== b.pid) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of evs.length ? evs : [e]) {
      if (!b.moved) {
        if (Math.hypot(ev.clientX - b.ox, ev.clientY - b.oy) < FIRE_DRAG_DEAD) continue;
        b.moved = true; b.lx = ev.clientX; b.ly = ev.clientY; continue;
      }
      inp.lookX += ev.clientX - b.lx; inp.lookY += ev.clientY - b.ly; b.lx = ev.clientX; b.ly = ev.clientY;
    }
  }

  /** ADS-Zustand der Taste synchron halten (z. B. nach Respawn) */
  syncAds(on: boolean): void { this.btns.get('ads')?.el.classList.toggle('down', on); }

  /* ───────────────────────── Layout-Editor ───────────────────────── */
  startEdit(): void {
    this.editing = true; this.sel = null;
    this.root.classList.add('on');
    document.body.classList.add('touch');
    this.game.input.touchActive = true;
    for (const b of this.btns.values()) b.el.classList.add('editing');
    this.layout();
    const bar = document.createElement('div'); bar.className = 'edit-bar';
    bar.innerHTML = `<button class="btn sm" data-e="minus">Kleiner</button><button class="btn sm" data-e="plus">Größer</button><button class="btn sm" data-e="reset">Zurücksetzen</button><button class="btn sm primary" data-e="done">Fertig</button>`;
    bar.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    bar.addEventListener('click', (ev) => {
      const t = (ev.target as HTMLElement).closest('[data-e]') as HTMLElement | null;
      if (!t) return;
      const k = t.dataset.e;
      if (k === 'done') this.stopEdit();
      else if (k === 'reset') { Save.settings.touchLayout = {}; Save.save(); this.layout(); }
      else if ((k === 'plus' || k === 'minus') && this.sel) {
        const l = { ...this.lay(this.sel) };
        l.s = clamp(l.s * (k === 'plus' ? 1.1 : 0.9), 0.6, 1.8);
        Save.settings.touchLayout[this.sel] = l; Save.save(); this.layout();
      }
    });
    this.root.appendChild(bar);
    this.editBar = bar;
  }

  stopEdit(): void {
    this.editing = false;
    this.editBar?.remove(); this.editBar = null;
    for (const b of this.btns.values()) b.el.classList.remove('editing', 'sel');
    this.layout();
    this.root.classList.toggle('on', this.enabledState);
    Save.saveNow();
    this.onEditDone?.();
  }
}

import type { Game } from '../game/Game';
import { Save, type TouchButtonLayout } from '../systems/SaveSystem';
import { clamp } from '../core/math';
import { isMobile, vibrate } from '../core/Platform';

type BtnId = 'fire' | 'fire2' | 'ads' | 'reload' | 'jump' | 'crouch' | 'switch' | 'sprint' | 'joy';

interface BtnDef {
  id: BtnId; label: string; icon: string;
  /** Standardposition (Mittelpunkt, Anteile des sicheren Bereichs, für Rechtshänder) und Skalierung */
  d: TouchButtonLayout;
  /** Größe in rem */
  size: number;
  cls?: string;
  /** Finger auf der Taste kann gleichzeitig umsehen (Feuer-Tasten) */
  look?: boolean;
}

/**
 * Vorgabe-Layout (Querformat, Rechtshänder). Links der Joystick, rechts Feuer im Daumenradius mit den übrigen
 * Tasten im Bogen darum. Die Mitte und der obere rechte Bereich bleiben frei zum Wischen (Kamera).
 */
const DEFAULTS: BtnDef[] = [
  { id: 'fire', label: 'FEUER', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>', d: { x: 0.895, y: 0.66, s: 1 }, size: 7.2, cls: 'fire', look: true },
  { id: 'ads', label: 'ZIEL', icon: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.5"/>', d: { x: 0.765, y: 0.62, s: 1 }, size: 5.0 },
  { id: 'jump', label: 'SPRUNG', icon: '<path d="M12 19V6M6 11l6-6 6 6"/>', d: { x: 0.945, y: 0.4, s: 1 }, size: 4.4 },
  { id: 'switch', label: 'WAFFE', icon: '<path d="M4 9h14l-3-3M20 15H6l3 3"/>', d: { x: 0.83, y: 0.4, s: 1 }, size: 3.8 },
  { id: 'reload', label: 'LADEN', icon: '<path d="M5 12a7 7 0 1 1 2.2 5.1"/><path d="M5 18v-5h5"/>', d: { x: 0.79, y: 0.87, s: 1 }, size: 4.2 },
  { id: 'crouch', label: 'DUCKEN', icon: '<path d="M12 5v14M6 13l6 6 6-6"/>', d: { x: 0.945, y: 0.87, s: 1 }, size: 4.2 },
  { id: 'sprint', label: 'SPRINT', icon: '<path d="M13 4 6 14h5l-1 6 7-10h-5z"/>', d: { x: 0.29, y: 0.87, s: 1 }, size: 4.2 },
  { id: 'fire2', label: 'FEUER', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>', d: { x: 0.3, y: 0.52, s: 1 }, size: 5.0, cls: 'fire', look: true },
  // Joystick (nur im Editor sichtbar, damit er verschoben/skaliert werden kann)
  { id: 'joy', label: 'STICK', icon: '<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>', d: { x: 0.13, y: 0.7, s: 1 }, size: 8.6, cls: 'joyghost' },
];

/** Breite der Joystick-Zone (Anteil des sicheren Bereichs) */
const ZONE_SPLIT = 0.42;
/** Bewegung (px), die ein Finger auf FEUER braucht, bevor er das Umsehen steuert (verhindert Zittern beim Halten). */
const FIRE_DRAG_DEAD = 7;
/** Radius um den festen Joystick (in Joystick-Radien), in dem ein Fingerdruck ihn greift */
const FIXED_GRAB = 2.1;

/** Zeiger an ein Element binden; schlägt auf manchen Geräten/Emulationen fehl – dann ohne Capture weiterarbeiten. */
function capture(el: HTMLElement, id: number): void {
  try { el.setPointerCapture(id); } catch { /* ohne Capture weiterarbeiten */ }
}

interface BtnRec {
  def: BtnDef; el: HTMLElement; pid: number;
  /** Feuer-Taste: Ausgangspunkt/letzte Position des ziehenden Fingers */
  ox: number; oy: number; lx: number; ly: number; moved: boolean;
}

/**
 * Mehrfinger-Touchsteuerung. Jede Berührung wird über ihre Pointer-ID unabhängig verwaltet:
 * Joystick (eine ID), Kamera-Wischen (eine ID), jede Taste (eine ID). Alles landet in InputState,
 * das auch die Desktop-Eingabe nutzt – dadurch gibt es nur ein Gameplay-System.
 */
export class MobileControls {
  private root: HTMLElement;
  private zoneL: HTMLElement;
  private zoneR: HTMLElement;
  private joy: HTMLElement;
  private knob: HTMLElement;
  private btns = new Map<BtnId, BtnRec>();
  private joyId = -1; private lookId = -1;
  /** Joystick-Mittelpunkt (px) der aktuellen Berührung und ob er fest verankert ist */
  private joyOx = 0; private joyOy = 0; private joyAnchored = false;
  private lookX = 0; private lookY = 0;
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
    // Fokusverlust (Benachrichtigungsleiste, App-Wechsel, Tab-Wechsel): nichts darf hängen bleiben
    window.addEventListener('blur', () => this.releaseAll());
    window.addEventListener('pagehide', () => this.releaseAll());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.releaseAll(); });
    // Browser-Gesten unterbinden (Zoom, Scrollen, Kontextmenü)
    document.addEventListener('contextmenu', (e) => { if (game.input.touchActive) e.preventDefault(); });
    for (const t of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(t, (e) => { if (game.input.touchActive) e.preventDefault(); } , { passive: false } as AddEventListenerOptions);
    document.addEventListener('touchmove', (e) => { if (game.input.touchActive && (this.enabledState || this.editing)) e.preventDefault(); }, { passive: false });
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

  /** Alle aktiven Berührungen und Eingaben sauber beenden (Pause, Fokusverlust, Zustandswechsel). */
  releaseAll(): void {
    const inp = this.game.input;
    this.joyId = -1; this.lookId = -1; this.dragId = -1;
    if (inp.touchActive) {
      inp.moveX = inp.moveY = 0; inp.fire = false; inp.sprintHeld = false; inp.crouchHeld = false;
      if (!Save.settings.adsToggle) inp.ads = false;
    }
    this.resetJoy();
    for (const b of this.btns.values()) { b.pid = -1; b.moved = false; b.el.classList.remove('down'); }
    this.btns.get('ads')?.el.classList.toggle('down', inp.ads);
  }

  /* ───────────────────────── Aufbau ───────────────────────── */
  private makeButton(def: BtnDef): void {
    const el = document.createElement('div');
    el.className = 'tbtn ' + (def.cls ?? '');
    el.dataset.id = def.id;
    el.innerHTML = `<svg viewBox="0 0 24 24">${def.icon}</svg><span class="sub">${def.label}</span>`;
    this.root.appendChild(el);
    const rec: BtnRec = { def, el, pid: -1, ox: 0, oy: 0, lx: 0, ly: 0, moved: false };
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

  private get lefty(): boolean { return Save.settings.leftHanded; }
  /** gespeicherte (Rechtshänder-)Position → Bildschirmanteil */
  private mx(x: number): number { return this.lefty ? 1 - x : x; }

  /** Anteil des sicheren Bereichs → Pixel im Fenster. */
  private toPx(x: number, y: number): [number, number] {
    const i = this.inset;
    return [i.l + (window.innerWidth - i.l - i.r) * x, i.t + (window.innerHeight - i.t - i.b) * y];
  }

  private rem(): number { return parseFloat(getComputedStyle(document.documentElement).fontSize) || 12; }

  /** Joystick-Ruheposition (px) und Radius (px) */
  private joyHome(): { x: number; y: number; r: number } {
    const l = this.lay('joy');
    const [x, y] = this.toPx(this.mx(clamp(l.x, 0.06, 0.94)), clamp(l.y, 0.12, 0.92));
    const r = this.rem() * 8.6 * 0.5 * l.s * Save.settings.joySize;
    return { x, y, r };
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
      const size = b.def.size * l.s * (id === 'joy' ? s.joySize : s.touchScale);
      b.el.style.left = calcX(clamp(this.mx(l.x), 0.04, 0.96)); b.el.style.top = calcY(clamp(l.y, 0.06, 0.94));
      b.el.style.width = b.el.style.height = size + 'rem';
      b.el.style.opacity = String(clamp(l.o ?? 1, 0.15, 1));
      let show = true;
      if (id === 'sprint') show = !s.autoSprint;
      else if (id === 'fire2') show = s.leftFire;
      b.el.style.display = id === 'joy' ? (this.editing ? 'flex' : 'none') : (show || this.editing ? 'flex' : 'none');
    }
    // Zonen: Joystick-Seite und Kamera-Seite (bei Linkshändern vertauscht)
    const W = window.innerWidth, safeW = W - i.l - i.r, split = safeW * ZONE_SPLIT;
    if (!this.lefty) {
      this.zoneL.style.left = '0px'; this.zoneL.style.width = i.l + split + 'px';
      this.zoneR.style.left = i.l + split + 'px'; this.zoneR.style.width = W - (i.l + split) + 'px';
    } else {
      this.zoneL.style.left = W - i.r - split + 'px'; this.zoneL.style.width = i.r + split + 'px';
      this.zoneR.style.left = '0px'; this.zoneR.style.width = W - i.r - split + 'px';
    }
    const jl = this.lay('joy');
    this.joy.style.setProperty('--jd', 8.6 * jl.s * s.joySize + 'rem');
    this.joy.style.setProperty('--o', String(clamp(jl.o ?? 1, 0.15, 1)));
    this.joyR = this.joyHome().r;
    if (this.joyId < 0) this.resetJoy();
  }

  /** Joystick zurück an die Ruheposition (Hinweisring) */
  private resetJoy(): void {
    const h = this.joyHome();
    this.joy.style.left = h.x + 'px'; this.joy.style.top = h.y + 'px';
    this.joy.classList.remove('on', 'run'); this.joy.classList.add('idle');
    this.joy.classList.toggle('dyn', Save.settings.joyMode === 'dynamic');
    this.knob.style.transform = 'translate(0,0)';
  }

  /* ───────────────────────── Zonen (Joystick / Umsehen) ───────────────────────── */
  private updateJoy(px: number, py: number): void {
    const inp = this.game.input;
    let dx = px - this.joyOx, dy = py - this.joyOy;
    const len = Math.hypot(dx, dy), R0 = this.joyR;
    if (!this.joyAnchored && len > R0 * 1.3) { // dynamischer Joystick folgt dem Finger, damit er nie „herausrutscht“
      const k = (len - R0 * 1.3) / len;
      this.joyOx += dx * k; this.joyOy += dy * k;
      this.joy.style.left = this.joyOx + 'px'; this.joy.style.top = this.joyOy + 'px';
      dx = px - this.joyOx; dy = py - this.joyOy;
    }
    const dist = Math.hypot(dx, dy) || 1;
    const nx = dx / dist, ny = dy / dist;
    // Joystick-Empfindlichkeit: kleinerer wirksamer Radius = volle Geschwindigkeit früher
    const mag = clamp(dist / (R0 / Save.settings.joySens), 0, 1);
    const dead = 0.1;
    const lin = mag < dead ? 0 : (mag - dead) / (1 - dead);
    const m = Math.pow(lin, 1.25); // feinfühlig im unteren Bereich, volle Stärke am Rand
    inp.moveX = nx * m; inp.moveY = -ny * m;
    const kd = Math.min(dist, R0);
    this.knob.style.transform = `translate(${nx * kd}px, ${ny * kd}px)`;
    // Sprint-Ring: ganz nach vorn drücken
    this.joy.classList.toggle('run', Save.settings.autoSprint && mag >= 0.92 && ny < -0.35);
  }

  private bindZones(): void {
    const inp = this.game.input;
    const L = this.zoneL, R = this.zoneR;
    L.addEventListener('pointerdown', (e) => {
      if (this.editing || this.joyId >= 0) return;
      e.preventDefault(); capture(L, e.pointerId);
      this.joyId = e.pointerId;
      const h = this.joyHome();
      // Fester Joystick: greift, wenn der Finger in seiner Nähe landet – sonst dynamisch dort, wo getippt wurde
      this.joyAnchored = Save.settings.joyMode === 'fixed' && Math.hypot(e.clientX - h.x, e.clientY - h.y) <= h.r * FIXED_GRAB;
      this.joyOx = this.joyAnchored ? h.x : e.clientX; this.joyOy = this.joyAnchored ? h.y : e.clientY;
      this.joy.style.left = this.joyOx + 'px'; this.joy.style.top = this.joyOy + 'px';
      this.joy.classList.add('on'); this.joy.classList.remove('idle', 'run');
      this.knob.style.transform = 'translate(0,0)';
      this.updateJoy(e.clientX, e.clientY);
    });
    L.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyId) return;
      e.preventDefault();
      this.updateJoy(e.clientX, e.clientY);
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
    if (id === 'joy' || b.pid >= 0) return;
    capture(b.el, e.pointerId);
    b.pid = e.pointerId; b.el.classList.add('down');
    this.haptic(id === 'fire' || id === 'fire2' ? 6 : 10);
    switch (id) {
      case 'fire': case 'fire2':
        inp.fire = true; inp.press('fireTap');
        b.ox = b.lx = e.clientX; b.oy = b.ly = e.clientY; b.moved = false;
        break;
      case 'ads':
        // Halten (Standard): zielt nur solange gehalten · Umschalten: Antippen an/aus
        inp.ads = Save.settings.adsToggle ? !inp.ads : true;
        if (!inp.ads) b.el.classList.remove('down');
        break;
      case 'reload': inp.press('reload'); break;
      case 'jump': inp.press('jump'); break;
      case 'switch': inp.switchDir = 1; break;
      case 'crouch': if (Save.settings.crouchToggle) inp.press('crouchToggle'); else inp.crouchHeld = true; break;
      case 'sprint': inp.sprintHeld = true; break;
      default: break;
    }
  }

  private btnUp(e: PointerEvent, b: BtnRec): void {
    const inp = this.game.input;
    if (this.editing) { if (e.pointerId === this.dragId) { this.dragId = -1; this.dragBtn = null; Save.save(); } return; }
    if (e.pointerId !== b.pid) return;
    b.pid = -1;
    switch (b.def.id) {
      case 'fire': case 'fire2': inp.fire = this.fireHeld(); b.el.classList.remove('down'); break;
      case 'ads':
        if (!Save.settings.adsToggle) { inp.ads = false; b.el.classList.remove('down'); }
        else b.el.classList.toggle('down', inp.ads);
        break;
      case 'crouch': if (!Save.settings.crouchToggle) inp.crouchHeld = false; b.el.classList.remove('down'); break;
      case 'sprint': inp.sprintHeld = false; b.el.classList.remove('down'); break;
      default: b.el.classList.remove('down'); break;
    }
  }

  private btnMove(e: PointerEvent, b: BtnRec): void {
    const inp = this.game.input;
    if (this.editing) {
      if (e.pointerId !== this.dragId || this.dragBtn !== b.def.id) return;
      const i = this.inset;
      const l = { ...this.lay(b.def.id) };
      const fx = clamp((e.clientX - i.l) / Math.max(1, window.innerWidth - i.l - i.r), 0.04, 0.96);
      l.x = this.lefty ? 1 - fx : fx;
      l.y = clamp((e.clientY - i.t) / Math.max(1, window.innerHeight - i.t - i.b), 0.06, 0.94);
      Save.settings.touchLayout[b.def.id] = l;
      this.layout();
      return;
    }
    // Feuer-Taste gedrückt halten und ziehen = gleichzeitig schießen und umsehen
    if (!b.def.look || e.pointerId !== b.pid || !Save.settings.fireDrag) return;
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

  /* ───────────────────────── HUD-Editor ───────────────────────── */
  startEdit(): void {
    this.editing = true; this.sel = null;
    this.releaseAll();
    this.root.classList.add('on', 'editing');
    document.body.classList.add('touch');
    this.game.input.touchActive = true;
    for (const b of this.btns.values()) b.el.classList.add('editing');
    this.layout();
    const bar = document.createElement('div'); bar.className = 'edit-bar';
    bar.innerHTML = `<span class="hint">Element antippen &amp; ziehen</span>
      <button class="btn sm" data-e="minus">Kleiner</button><button class="btn sm" data-e="plus">Größer</button>
      <button class="btn sm" data-e="less">Blasser</button><button class="btn sm" data-e="more">Deckender</button>
      <button class="btn sm" data-e="reset">Standard</button><button class="btn sm primary" data-e="done">Speichern</button>`;
    bar.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    bar.addEventListener('click', (ev) => {
      const t = (ev.target as HTMLElement).closest('[data-e]') as HTMLElement | null;
      if (!t) return;
      const k = t.dataset.e;
      if (k === 'done') this.stopEdit();
      else if (k === 'reset') { Save.settings.touchLayout = {}; Save.save(); this.sel = null; for (const o of this.btns.values()) o.el.classList.remove('sel'); this.layout(); }
      else if (this.sel) {
        const l = { ...this.lay(this.sel) };
        if (k === 'plus' || k === 'minus') l.s = clamp(l.s * (k === 'plus' ? 1.1 : 0.9), 0.6, 1.8);
        else if (k === 'less' || k === 'more') l.o = clamp((l.o ?? 1) + (k === 'more' ? 0.15 : -0.15), 0.2, 1);
        Save.settings.touchLayout[this.sel] = l; Save.save(); this.layout();
      }
    });
    this.root.appendChild(bar);
    this.editBar = bar;
  }

  stopEdit(): void {
    this.editing = false;
    this.editBar?.remove(); this.editBar = null;
    this.root.classList.remove('editing');
    for (const b of this.btns.values()) b.el.classList.remove('editing', 'sel');
    this.layout();
    this.root.classList.toggle('on', this.enabledState);
    Save.saveNow();
    this.onEditDone?.();
  }
}

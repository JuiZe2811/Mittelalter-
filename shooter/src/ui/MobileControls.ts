import type { Game } from '../game/Game';
import { Save, type TouchButtonLayout } from '../systems/SaveSystem';
import { clamp } from '../core/math';
import { isMobile } from '../core/Platform';

type BtnId = 'fire' | 'fire2' | 'ads' | 'reload' | 'jump' | 'crouch' | 'switch' | 'sprint';

interface BtnDef { id: BtnId; label: string; icon: string; d: TouchButtonLayout; size: number; cls?: string }

/** Vorgabe-Layout (Mittelpunkte in Anteilen der Bildschirmgröße, Größe in rem). */
const DEFAULTS: BtnDef[] = [
  { id: 'fire', label: 'FEUER', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>', d: { x: 0.9, y: 0.62, s: 1 }, size: 6.6, cls: 'fire' },
  { id: 'ads', label: 'ZIEL', icon: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.5"/>', d: { x: 0.79, y: 0.78, s: 1 }, size: 4.8 },
  { id: 'jump', label: 'SPRUNG', icon: '<path d="M12 19V6M6 11l6-6 6 6"/>', d: { x: 0.92, y: 0.87, s: 1 }, size: 4.2 },
  { id: 'reload', label: 'LADEN', icon: '<path d="M5 12a7 7 0 1 1 2.2 5.1"/><path d="M5 18v-5h5"/>', d: { x: 0.79, y: 0.48, s: 1 }, size: 3.9 },
  { id: 'crouch', label: 'DUCKEN', icon: '<path d="M12 5v14M6 13l6 6 6-6"/>', d: { x: 0.69, y: 0.9, s: 1 }, size: 3.8 },
  { id: 'switch', label: 'WAFFE', icon: '<path d="M4 9h14l-3-3M20 15H6l3 3"/>', d: { x: 0.69, y: 0.66, s: 1 }, size: 3.8 },
  { id: 'sprint', label: 'SPRINT', icon: '<path d="M13 4 6 14h5l-1 6 7-10h-5z"/>', d: { x: 0.3, y: 0.84, s: 1 }, size: 3.6 },
  { id: 'fire2', label: 'FEUER', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>', d: { x: 0.34, y: 0.62, s: 1 }, size: 4.6, cls: 'fire' },
];

/** Mehrfinger-Touchsteuerung: schwebender Joystick, Wischen zum Umsehen, Aktionstasten, anpassbares Layout. */
/** Zeiger an ein Element binden; schlägt auf manchen Geräten/Emulationen fehl – dann ohne Capture weiter. */
function capture(el: HTMLElement, id: number): void {
  try { el.setPointerCapture(id); } catch { /* ohne Capture weiterarbeiten */ }
}

export class MobileControls {
  private root: HTMLElement;
  private zoneL: HTMLElement;
  private zoneR: HTMLElement;
  private joy: HTMLElement;
  private knob: HTMLElement;
  private btns = new Map<BtnId, { def: BtnDef; el: HTMLElement; pid: number }>();
  private joyId = -1; private lookId = -1;
  private joyOx = 0; private joyOy = 0; private lookX = 0; private lookY = 0;
  private joyR = 56;
  private editing = false;
  private sel: BtnId | null = null;
  private editBar: HTMLElement | null = null;
  private dragId = -1; private dragBtn: BtnId | null = null;
  enabledState = false;
  onEditDone: (() => void) | null = null;

  constructor(private game: Game) {
    this.root = document.getElementById('touch')!;
    this.root.innerHTML = '<div class="tz l"></div><div class="tz r"></div><div class="joy idle"><i></i></div>';
    this.zoneL = this.root.querySelector('.tz.l') as HTMLElement;
    this.zoneR = this.root.querySelector('.tz.r') as HTMLElement;
    this.joy = this.root.querySelector('.joy') as HTMLElement;
    this.knob = this.joy.firstElementChild as HTMLElement;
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
  }

  private releaseAll(): void {
    const inp = this.game.input;
    this.joyId = -1; this.lookId = -1;
    inp.moveX = inp.moveY = 0; inp.fire = false; inp.sprintHeld = false; inp.crouchHeld = false;
    this.joy.classList.remove('on'); this.joy.classList.add('idle');
    for (const b of this.btns.values()) { b.pid = -1; b.el.classList.remove('down'); }
  }

  /* ───────────────────────── Aufbau ───────────────────────── */
  private makeButton(def: BtnDef): void {
    const el = document.createElement('div');
    el.className = 'tbtn ' + (def.cls ?? '');
    el.innerHTML = `<svg viewBox="0 0 24 24">${def.icon}</svg><span class="sub">${def.label}</span>`;
    this.root.appendChild(el);
    const rec = { def, el, pid: -1 };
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

  /** Positionen und Größen anwenden. */
  layout(): void {
    const s = Save.settings;
    this.root.style.opacity = String(s.touchOpacity);
    for (const [id, b] of this.btns) {
      const l = this.lay(id);
      const size = b.def.size * l.s * s.touchScale;
      b.el.style.left = l.x * 100 + '%'; b.el.style.top = l.y * 100 + '%';
      b.el.style.width = b.el.style.height = size + 'rem';
      const show = (id !== 'sprint' || !s.autoSprint) && (id !== 'fire2' || s.leftFire);
      b.el.style.display = show || this.editing ? 'flex' : 'none';
    }
    this.joyR = Math.max(44, parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.1);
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
      this.joy.classList.add('on'); this.joy.classList.remove('idle');
      this.knob.style.transform = 'translate(0,0)';
    });
    L.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyId) return;
      e.preventDefault();
      let dx = e.clientX - this.joyOx, dy = e.clientY - this.joyOy;
      const len = Math.hypot(dx, dy), R0 = this.joyR;
      if (len > R0 * 1.25) { // Joystick folgt dem Finger
        const k = (len - R0 * 1.25) / len;
        this.joyOx += dx * k; this.joyOy += dy * k;
        this.joy.style.left = this.joyOx + 'px'; this.joy.style.top = this.joyOy + 'px';
        dx = e.clientX - this.joyOx; dy = e.clientY - this.joyOy;
      }
      const l2 = Math.min(Math.hypot(dx, dy), R0 * 1.25) || 1;
      const nx = dx / (Math.hypot(dx, dy) || 1), ny = dy / (Math.hypot(dx, dy) || 1);
      const mag = clamp(l2 / R0, 0, 1);
      const dead = 0.12;
      const m = mag < dead ? 0 : (mag - dead) / (1 - dead);
      inp.moveX = nx * m; inp.moveY = -ny * m;
      this.knob.style.transform = `translate(${nx * Math.min(l2, R0)}px, ${ny * Math.min(l2, R0)}px)`;
    });
    const endJoy = (e: PointerEvent): void => {
      if (e.pointerId !== this.joyId) return;
      this.joyId = -1; inp.moveX = 0; inp.moveY = 0;
      this.joy.classList.remove('on'); this.joy.classList.add('idle');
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
  private btnDown(e: PointerEvent, b: { def: BtnDef; el: HTMLElement; pid: number }): void {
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
    switch (id) {
      case 'fire': case 'fire2': inp.fire = true; break;
      case 'ads': inp.ads = !inp.ads; b.el.classList.toggle('down', inp.ads); break;
      case 'reload': inp.press('reload'); break;
      case 'jump': inp.press('jump'); break;
      case 'crouch': if (Save.settings.crouchToggle) inp.press('crouchToggle'); else inp.crouchHeld = true; break;
      case 'switch': inp.switchDir = 1; break;
      case 'sprint': inp.sprintHeld = true; break;
    }
  }

  private btnUp(e: PointerEvent, b: { def: BtnDef; el: HTMLElement; pid: number }): void {
    const inp = this.game.input;
    if (this.editing) { if (e.pointerId === this.dragId) { this.dragId = -1; this.dragBtn = null; Save.save(); } return; }
    if (e.pointerId !== b.pid) return;
    b.pid = -1;
    if (b.def.id !== 'ads') b.el.classList.remove('down');
    switch (b.def.id) {
      case 'fire': case 'fire2': inp.fire = false; break;
      case 'crouch': if (!Save.settings.crouchToggle) inp.crouchHeld = false; break;
      case 'sprint': inp.sprintHeld = false; break;
      default: break;
    }
  }

  private btnMove(e: PointerEvent, b: { def: BtnDef; el: HTMLElement; pid: number }): void {
    if (!this.editing || e.pointerId !== this.dragId || this.dragBtn !== b.def.id) return;
    const l = { ...this.lay(b.def.id) };
    l.x = clamp(e.clientX / window.innerWidth, 0.04, 0.96); l.y = clamp(e.clientY / window.innerHeight, 0.06, 0.94);
    Save.settings.touchLayout[b.def.id] = l;
    this.layout();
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

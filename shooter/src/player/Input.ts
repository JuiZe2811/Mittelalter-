import { Save } from '../systems/SaveSystem';

/**
 * Zentraler Eingabe-Zustand. Desktop (Tastatur/Maus) und Touch schreiben beide hierher,
 * das Spiel liest nur diese Struktur.
 */
export class InputState {
  /** Bewegung: x = rechts, y = vorwärts, jeweils -1..1 */
  moveX = 0;
  moveY = 0;
  /** Blickänderung seit letztem Frame, in "Pixel" (wird vom Player verbraucht) */
  lookX = 0;
  lookY = 0;
  /** gehalten */
  fire = false;
  ads = false;
  sprintHeld = false;
  crouchHeld = false;
  /** einmalige Ereignisse (werden mit consume() gelöscht) */
  private edges = new Set<string>();
  /** Waffenwechsel: Index oder -1 */
  switchTo = -1;
  switchDir = 0;
  /** Touch-Eingabe aktiv (Aim-Assist, UI-Anpassungen) */
  touchActive = false;
  pointerLocked = false;
  /** Schaltet Crouch/ADS auf Toggle (Touch) */
  crouchToggle = false;
  adsToggle = false;

  press(name: string): void { this.edges.add(name); }
  consume(name: string): boolean { return this.edges.delete(name); }
  clearEdges(): void { this.edges.clear(); this.switchTo = -1; this.switchDir = 0; }

  reset(): void {
    this.moveX = this.moveY = 0; this.lookX = this.lookY = 0;
    this.fire = this.ads = this.sprintHeld = this.crouchHeld = false;
    this.crouchToggle = this.adsToggle = false;
    this.clearEdges();
  }
}

/** Tastatur- und Maus-Eingabe samt Pointer-Lock. */
export class DesktopInput {
  private keys = new Set<string>();
  private enabled = false;
  onPause: (() => void) | null = null;
  onLockChange: ((locked: boolean) => void) | null = null;

  constructor(private input: InputState, private canvas: HTMLElement) {
    window.addEventListener('keydown', (e) => this.keyDown(e));
    window.addEventListener('keyup', (e) => this.keyUp(e));
    window.addEventListener('blur', () => { this.keys.clear(); this.sync(); this.input.fire = false; this.input.ads = false; });
    canvas.addEventListener('mousedown', (e) => this.mouseDown(e));
    window.addEventListener('mouseup', (e) => this.mouseUp(e));
    window.addEventListener('mousemove', (e) => this.mouseMove(e));
    canvas.addEventListener('wheel', (e) => { if (!this.enabled) return; e.preventDefault(); this.input.switchDir = e.deltaY > 0 ? 1 : -1; }, { passive: false });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => {
      this.input.pointerLocked = document.pointerLockElement === this.canvas;
      this.onLockChange?.(this.input.pointerLocked);
    });
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    if (!on) { this.keys.clear(); this.sync(); this.input.fire = false; this.input.ads = false; }
  }

  lock(): void {
    const c = this.canvas as HTMLElement & { requestPointerLock: (o?: unknown) => Promise<void> | void };
    const plain = (): void => { try { void c.requestPointerLock(); } catch { /* ignorieren */ } };
    try {
      const r = c.requestPointerLock({ unadjustedMovement: true });
      if (r && typeof (r as Promise<void>).catch === 'function') (r as Promise<void>).catch(plain);
    } catch { plain(); }
  }
  unlock(): void { if (document.pointerLockElement) document.exitPointerLock(); }

  private sync(): void {
    const k = this.keys;
    this.input.moveX = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    this.input.moveY = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    this.input.sprintHeld = k.has('ShiftLeft') || k.has('ShiftRight');
    this.input.crouchHeld = k.has('ControlLeft') || k.has('KeyC');
  }

  private keyDown(e: KeyboardEvent): void {
    if (!this.enabled) return;
    if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    if (e.repeat) return;
    this.keys.add(e.code);
    switch (e.code) {
      case 'Space': this.input.press('jump'); break;
      case 'KeyR': this.input.press('reload'); break;
      case 'KeyQ': this.input.press('lastWeapon'); break;
      case 'Digit1': this.input.switchTo = 0; break;
      case 'Digit2': this.input.switchTo = 1; break;
      case 'Digit3': this.input.switchTo = 2; break;
      case 'KeyP': this.onPause?.(); break;
    }
    this.sync();
  }
  private keyUp(e: KeyboardEvent): void { this.keys.delete(e.code); this.sync(); }

  private mouseDown(e: MouseEvent): void {
    if (!this.enabled) return;
    if (!this.input.pointerLocked) { this.lock(); return; }
    if (e.button === 0) { this.input.fire = true; this.input.press('fireTap'); }
    if (e.button === 2) { if (Save.data.settings.adsToggle) this.input.ads = !this.input.ads; else this.input.ads = true; }
  }
  private mouseUp(e: MouseEvent): void {
    if (e.button === 0) this.input.fire = false;
    if (e.button === 2 && !Save.data.settings.adsToggle) this.input.ads = false;
  }
  private mouseMove(e: MouseEvent): void {
    if (!this.enabled || !this.input.pointerLocked) return;
    this.input.lookX += e.movementX; this.input.lookY += e.movementY;
  }
}

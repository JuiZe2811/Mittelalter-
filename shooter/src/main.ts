import { isMobile } from './core/Platform';
import './ui/styles.css';
import { Game } from './game/Game';
import { initUI } from './ui/UI';

function showFatal(e: unknown): void {
  console.error(e);
  const el = document.getElementById('fatal');
  const msg = e instanceof Error ? e.message : String(e);
  if (el) {
    el.style.display = 'flex';
    el.innerHTML = `<div style="font-size:1.6rem;letter-spacing:.2em">FEHLER BEIM STARTEN</div><div style="max-width:40rem;opacity:.8">${msg.replace(/[<>&]/g, '')}</div><div style="opacity:.6">Dein Browser benötigt WebGL 2. Bitte aktualisiere ihn oder versuche einen anderen.</div>`;
  }
}

async function boot(): Promise<void> {
  const fill = document.getElementById('ld-fill');
  const text = document.getElementById('ld-text');
  const game = new Game();
  // Debug-Zugriff nur im Dev-Server oder mit ?debug
  if (import.meta.env.DEV || location.search.includes('debug')) (window as unknown as Record<string, unknown>).__game = game;
  // Audio benötigt eine Nutzergeste
  const unlock = (): void => game.audio.unlock();
  for (const ev of ['pointerdown', 'touchend', 'keydown', 'click']) window.addEventListener(ev, unlock, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) game.pause(); });
  await game.init((p, t) => { if (fill) fill.style.width = Math.round(p * 100) + '%'; if (text) text.textContent = t; });
  initUI(game);
  // Android-Zurück-Geste / Zurück-Taste: im Spiel pausieren statt die Seite zu verlassen
  if (isMobile) {
    let guarded = false;
    game.events.on('state', (st) => { if (st === 'playing' && !guarded) { guarded = true; history.pushState({ kestrel: 1 }, ''); } });
    window.addEventListener('popstate', () => { if (game.state === 'playing') game.pause(); if (guarded) history.pushState({ kestrel: 1 }, ''); });
  }
  game.start();
  const ld = document.getElementById('loading');
  if (ld) { ld.style.transition = 'opacity .5s'; ld.style.opacity = '0'; setTimeout(() => ld.remove(), 520); }
  if (new URLSearchParams(location.search).has('autostart')) game.startRun();
}
boot().catch(showFatal);
window.addEventListener('error', (e) => { if (!document.getElementById('loading')) return; showFatal(e.error ?? e.message); });

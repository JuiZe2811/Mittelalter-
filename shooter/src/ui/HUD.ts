import type { Game } from '../game/Game';
import { WEAPON_IDS, WEAPONS } from '../weapons/WeaponDefs';
import { Save } from '../systems/SaveSystem';
import { fmt, clamp, DEG } from '../core/math';
import { vibrate } from '../core/Platform';

/** Spieleinblendung (DOM): Gesundheit, Munition, Fadenkreuz, Treffer, Punkte, Wellen, Aufgaben. */
export class HUD {
  private root: HTMLElement;
  private scope: HTMLElement;
  private el!: {
    wave: HTMLElement; enemies: HTMLElement; chal: HTMLElement; score: HTMLElement; combo: HTMLElement; comboBar: HTMLElement; fps: HTMLElement;
    wname: HTMLElement; mag: HTMLElement; pips: HTMLElement; slots: HTMLElement; rl: HTMLElement; rlFill: HTMLElement;
    hpNum: HTMLElement; hpBar: HTMLElement; hpGhost: HTMLElement; xh: HTMLElement; hm: HTMLElement; dmg: HTMLElement; vig: HTMLElement;
    feed: HTMLElement; banner: HTMLElement; bannerA: HTMLElement; bannerB: HTMLElement; toast: HTMLElement; hint: HTMLElement; lock: HTMLElement;
  };
  private last: Record<string, string> = {};
  private dmgDirs: { el: HTMLElement; t: number }[] = [];
  private dmgIdx = 0;
  private hmT = 0;
  private toastT = 0;
  private sw = 1;
  private pipsKey = '';

  constructor(private game: Game) {
    this.root = document.getElementById('hud')!;
    this.scope = document.getElementById('scope')!;
    this.build();
    this.bind();
  }

  private build(): void {
    this.root.innerHTML = `
      <div class="hud-wave hud-txt"><div class="w">WELLE <b id="h-wave">1</b></div><div class="e" id="h-en"></div><div class="hud-chal" id="h-chal"></div></div>
      <div class="hud-score hud-txt"><div class="s" id="h-score">0</div><div class="c" id="h-combo"></div><div class="cb"><i id="h-cb"></i></div></div>
      <div class="hud-fps hud-txt" id="h-fps"></div>
      <button class="pausebtn" id="h-pause" aria-label="Pause"></button>
      <div class="dmg-vig" id="h-vig"></div>
      <div class="xh" id="h-xh"><i class="u"></i><i class="d"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="hm" id="h-hm"><i></i><i></i><i></i><i></i></div>
      <div class="dmg-ring" id="h-dmg"></div>
      <div class="feed hud-txt" id="h-feed"></div>
      <div class="banner hud-txt" id="h-banner"><div class="a" id="h-ba"></div><div class="b" id="h-bb"></div></div>
      <div class="toast hud-txt" id="h-toast"></div>
      <div class="hint hud-txt" id="h-hint"></div>
      <div class="hud-health hud-txt"><div class="t"><span>GESUNDHEIT</span><b id="h-hp">100</b></div><div class="b"><u id="h-hg" style="width:100%"></u><i id="h-hb" style="width:100%"></i></div></div>
      <div class="hud-ammo hud-txt"><div class="wn" id="h-wn"></div><div class="mag" id="h-mag"></div><div class="pips" id="h-pips"></div><div class="rl" id="h-rl"><i id="h-rlf"></i></div><div class="slots" id="h-slots"></div></div>
      <div class="lock-hint" id="h-lock">KLICKEN, UM FORTZUFAHREN</div>`;
    const q = (id: string): HTMLElement => this.root.querySelector('#' + id) as HTMLElement;
    this.el = {
      wave: q('h-wave'), enemies: q('h-en'), chal: q('h-chal'), score: q('h-score'), combo: q('h-combo'), comboBar: q('h-cb'), fps: q('h-fps'),
      wname: q('h-wn'), mag: q('h-mag'), pips: q('h-pips'), slots: q('h-slots'), rl: q('h-rl'), rlFill: q('h-rlf'),
      hpNum: q('h-hp'), hpBar: q('h-hb'), hpGhost: q('h-hg'), xh: q('h-xh'), hm: q('h-hm'), dmg: q('h-dmg'), vig: q('h-vig'),
      feed: q('h-feed'), banner: q('h-banner'), bannerA: q('h-ba'), bannerB: q('h-bb'), toast: q('h-toast'), hint: q('h-hint'), lock: q('h-lock'),
    };
    for (let i = 0; i < 4; i++) { const d = document.createElement('i'); this.el.dmg.appendChild(d); this.dmgDirs.push({ el: d, t: 0 }); }
    const SHORT: Record<string, string> = { ar: 'AR', sg: 'PUMP', sr: 'SNIPER' };
    this.el.slots.innerHTML = WEAPON_IDS.map((id, i) => `<span data-w="${id}"><b>${i + 1}</b><i>${SHORT[id] ?? id}</i></span>`).join('');
    // Touch: Waffe direkt antippen
    this.el.slots.addEventListener('pointerdown', (e) => {
      const t = (e.target as HTMLElement).closest('span') as HTMLElement | null;
      if (!t || !this.game.input.touchActive) return;
      e.preventDefault(); e.stopPropagation();
      const i = WEAPON_IDS.indexOf(t.dataset.w as (typeof WEAPON_IDS)[number]);
      if (i >= 0) { this.game.input.switchTo = i; if (Save.settings.haptics) vibrate(8); }
    });
    q('h-pause').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.game.pause(); });
    this.el.lock.addEventListener('pointerdown', () => { this.game.desktop.lock(); });
  }

  private setText(key: string, el: HTMLElement, v: string): void {
    if (this.last[key] === v) return;
    this.last[key] = v; el.textContent = v;
  }

  private bind(): void {
    const g = this.game, ev = g.events;
    ev.on('state', (s) => {
      this.root.classList.toggle('on', s === 'playing' || s === 'paused' || s === 'over');
      this.root.style.visibility = s === 'paused' ? 'hidden' : 'visible';
      if (s === 'playing') this.reset();
    });
    ev.on('hit', (h) => {
      const hm = this.el.hm;
      hm.classList.remove('on', 'head', 'kill'); void hm.offsetWidth;
      hm.classList.add('on'); if (h.headshot) hm.classList.add('head'); if (h.killed) hm.classList.add('kill');
      this.hmT = 0.25;
    });
    ev.on('points', (p) => {
      const d = document.createElement('div');
      d.innerHTML = `${p.label}<b>+${p.pts}</b>`;
      if (p.headshot) d.classList.add('head');
      this.pushFeed(d);
    });
    ev.on('multi', (m) => {
      const names = ['', '', 'DOPPEL-KILL', 'DREIFACH-KILL', 'VIERFACH-KILL', 'MASSAKER', 'MASSAKER'];
      const d = document.createElement('div'); d.className = 'multi'; d.innerHTML = `${names[Math.min(m.n, 6)]}<b>+${m.bonus}</b>`;
      this.pushFeed(d);
    });
    ev.on('combo', (c) => {
      this.el.combo.classList.toggle('on', c.n >= 2);
      this.el.combo.textContent = c.n >= 2 ? `KOMBO ×${c.n} · ${c.mult.toFixed(1)}×` : '';
    });
    ev.on('damage', (d) => this.showDamage(d.angle, d.amount));
    ev.on('waveStart', (c) => {
      this.banner(`WELLE <b>${c.wave}</b>`, `${c.total} GEGNER${c.heavy > 0 ? ' · SCHWERE EINHEIT' : ''}`);
      this.last.chal = '';
    });
    ev.on('waveClear', (w) => this.banner('WELLE <b>GESICHERT</b>', `BONUS +${w.bonus} · NACHSCHUB ERHALTEN`));
    ev.on('intermission', (i) => { if (i.next > 1) this.hintText(`Nächste Welle ${i.next} in ${Math.ceil(i.seconds)} s`, i.seconds); });
    ev.on('challenge', (c) => this.toast(`AUFGABE ERFÜLLT: ${c.def.name.toUpperCase()}  +${c.def.xp} XP`, 'good'));
    ev.on('toast', (t) => this.toast(t.text, t.kind));
    ev.on('pickup', (k) => this.toast(k === 'health' ? 'Sanitätskasten aufgenommen' : 'Munition aufgenommen', 'good'));
    ev.on('hit', () => { if (Save.settings.haptics && g.input.touchActive) vibrate(8); });
    ev.on('damage', (d) => { if (Save.settings.haptics && g.input.touchActive) vibrate(d.amount > 12 ? 60 : 30); });
    g.hooks.push((dt) => this.update(dt));
  }

  private reset(): void {
    this.last = {};
    this.el.feed.innerHTML = '';
    this.pipsKey = '';
    this.el.hint.classList.remove('on');
  }

  private pushFeed(d: HTMLElement): void {
    const f = this.el.feed;
    while (f.childElementCount > 4) f.firstElementChild?.remove();
    f.appendChild(d);
    setTimeout(() => d.remove(), 1750);
  }

  private banner(a: string, b: string): void {
    const el = this.el.banner;
    this.el.bannerA.innerHTML = a; this.el.bannerB.textContent = b;
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  }

  private toast(text: string, kind: 'info' | 'warn' | 'good' = 'info'): void {
    const el = this.el.toast;
    el.textContent = text; el.className = 'toast hud-txt ' + kind;
    void el.offsetWidth; el.classList.add('on');
    this.toastT = 3.2;
  }

  private hintText(text: string, sec: number): void {
    this.el.hint.textContent = text; this.el.hint.classList.add('on');
    window.setTimeout(() => { if (this.el.hint.textContent === text) this.el.hint.classList.remove('on'); }, Math.max(1500, sec * 1000 - 300));
  }

  private showDamage(worldAngle: number, amount: number): void {
    // Winkel relativ zur Blickrichtung des Spielers
    const p = this.game.player;
    // Quelle liegt in Richtung (sin a, cos a); Blickrichtung (-sin yaw, -cos yaw) → atan2(x, z) = yaw + π
    const rel = worldAngle - Math.atan2(-Math.sin(p.yaw), -Math.cos(p.yaw));
    const d = this.dmgDirs[this.dmgIdx++ % this.dmgDirs.length];
    // Bildschirm: 0° = oben (vorne). Links/rechts-Vorzeichen: Quelle rechts vom Blick → positiver Winkel nach rechts
    const deg = -rel / DEG;
    d.el.style.transform = `rotate(${deg}deg)`;
    d.el.style.transition = 'none'; d.el.style.opacity = String(clamp(0.55 + amount * 0.03, 0.55, 1));
    void d.el.offsetWidth;
    d.el.style.transition = 'opacity 1.4s ease-out'; d.el.style.opacity = '0';
    const v = this.el.vig; v.style.transition = 'none'; v.style.opacity = String(clamp(0.4 + amount * 0.04, 0.4, 1)); void v.offsetWidth;
    v.style.transition = 'opacity .9s ease-out'; v.style.opacity = '0';
  }

  /** Pro Frame */
  private update(dt: number): void {
    const g = this.game;
    if (g.state !== 'playing' && g.state !== 'over') return;
    const p = g.player, w = g.weapons, run = g.run, def = w.def;
    // Punkte & Welle
    this.setText('score', this.el.score, fmt(run.score));
    this.setText('wave', this.el.wave, String(Math.max(1, g.waves.wave)));
    const left = g.waves.remaining;
    this.setText('en', this.el.enemies, g.waves.phase === 'intermission' ? 'NACHSCHUB …' : `${left} GEGNER ÜBRIG`);
    this.el.comboBar.style.width = (run.comboTime > 0 ? clamp(run.comboTime / 4.5, 0, 1) * 100 : 0) + '%';
    // Aufgaben
    const ck = run.challenges.map((c) => c.progress).join(',');
    if (this.last.chal !== ck) {
      this.last.chal = ck;
      this.el.chal.innerHTML = run.challenges.map((c) => `<div class="${c.done ? 'done' : ''}"><span>${c.done ? '✔ ' : ''}${c.def.desc}</span><span class="bar"><i style="width:${(c.progress / c.def.target) * 100}%"></i></span></div>`).join('');
    }
    // Gesundheit
    const hp = Math.max(0, Math.ceil(p.health));
    this.setText('hp', this.el.hpNum, String(hp));
    const f = clamp(p.health / p.maxHealth, 0, 1);
    this.el.hpBar.style.width = f * 100 + '%';
    this.el.hpGhost.style.width = f * 100 + '%';
    this.el.hpBar.className = f < 0.3 ? 'low' : f < 0.6 ? 'mid' : '';
    // Munition
    this.setText('wn', this.el.wname, def.name);
    const mag = w.mag, res = w.reserve;
    const magEl = this.el.mag;
    const magStr = `${mag}<small>/ ${res}</small>`;
    if (this.last.mag !== magStr) { this.last.mag = magStr; magEl.innerHTML = magStr; }
    magEl.classList.toggle('low', mag <= Math.ceil(def.mag * 0.25));
    const pk = def.id + ':' + mag;
    if (pk !== this.pipsKey) {
      this.pipsKey = pk;
      let h = '';
      const n = def.mag;
      for (let i = 0; i < n; i++) h += `<i class="${i < mag ? '' : 'off'}"></i>`;
      this.el.pips.innerHTML = h;
    }
    const rl = w.isReloading;
    this.el.rl.classList.toggle('on', rl);
    if (rl) this.el.rlFill.style.width = w.reloadProgress * 100 + '%';
    const sl = this.el.slots.children;
    for (let i = 0; i < sl.length; i++) sl[i].classList.toggle('on', (sl[i] as HTMLElement).dataset.w === def.id);
    // Hinweis „Nachladen“
    if (!g.input.touchActive && p.alive && mag <= Math.ceil(def.mag * 0.25) && !rl && res > 0 && g.waves.phase === 'active') this.setHint('NACHLADEN [R]');
    else if (mag === 0 && res === 0 && p.alive) this.setHint('KEINE MUNITION');
    else if (this.hintOwn) this.clearHint();
    // FPS
    if (Save.settings.showFps) {
      this.el.fps.style.display = 'block';
      this.setText('fps', this.el.fps, `${Math.round(g.fps)} FPS · ${g.qualityId.toUpperCase()}`);
    } else this.el.fps.style.display = 'none';
    // Fadenkreuz
    const xh = this.el.xh;
    const ads = w.adsAmount;
    xh.classList.toggle('scoped', w.def.scope && ads > 0.5);
    xh.classList.toggle('ads', ads > 0.6 && this.game.weapons.current === 'ar' && Save.profile.loadout.optic !== 'iron' || ads > 0.6 && w.def.scope);
    xh.classList.toggle('over', w.overEnemy);
    const fov = Save.settings.fov * p.fovScale * DEG;
    const gap = Math.tan(w.spreadDeg * DEG) / Math.tan(fov / 2) * (window.innerHeight / 2);
    xh.style.setProperty('--g', clamp(gap, 3, 160).toFixed(1) + 'px');
    // Zielfernrohr
    this.sw = w.scopeAmount;
    this.scope.style.opacity = String(this.sw);
    // Treffermarker-Abklingzeit
    if (this.hmT > 0) { this.hmT -= dt; }
    if (this.toastT > 0) this.toastT -= dt;
    // Zeiger-Sperre (nur Desktop)
    const needLock = g.state === 'playing' && !g.input.touchActive && !g.input.pointerLocked && p.alive;
    this.el.lock.classList.toggle('on', needLock);
  }

  private hintOwn = false;
  private setHint(t: string): void { this.hintOwn = true; if (this.last.hint !== t) { this.last.hint = t; this.el.hint.textContent = t; } this.el.hint.classList.add('on'); }
  private clearHint(): void { this.hintOwn = false; this.last.hint = ''; this.el.hint.classList.remove('on'); }

  /** Wird beim Einblenden des Scope-Layers benötigt */
  setScopeVisible(v: boolean): void { this.scope.style.display = v ? 'block' : 'none'; }
  weaponInfo(): string { return WEAPONS[this.game.weapons.current].name; }
}

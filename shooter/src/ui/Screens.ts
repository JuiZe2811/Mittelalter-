import type { Game } from '../game/Game';
import { Save, DEFAULT_SETTINGS } from '../systems/SaveSystem';
import { WEAPONS, WEAPON_IDS, type WeaponId } from '../weapons/WeaponDefs';
import { WEAPON_SKINS, GLOVES, SLEEVES, OPTICS, ARENAS, rankFromXp, xpForRank, rankTitle, isUnlocked, type Unlockable } from '../systems/Unlocks';
import { QUALITY, type QualityId } from '../game/Quality';
import { fmt } from '../core/math';
import { requestFullscreen, lockLandscape, isMobile } from '../core/Platform';
import { ENEMY_DEFS } from '../enemies/Enemy';
import type { RunSummary } from '../systems/Progress';

type ScreenId = 'main' | 'loadout' | 'stats' | 'settings' | 'controls' | 'pause' | 'over';

const HELP_KEY = 'kestrel.help.v1';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));

/** Menüs: Hauptmenü, Ausrüstung, Statistik, Einstellungen, Steuerung, Pause, Game Over. */
export class Screens {
  private root: HTMLElement;
  private screens = new Map<ScreenId, HTMLElement>();
  private current: ScreenId | null = null;
  private returnTo: ScreenId = 'main';
  private tab = 'weapons';
  private previewWeapon: WeaponId = 'ar';
  private setTab = 'allgemein';

  constructor(private game: Game) {
    this.root = document.getElementById('screens')!;
    for (const id of ['main', 'loadout', 'stats', 'settings', 'controls', 'pause', 'over'] as ScreenId[]) {
      const el = document.createElement('div');
      el.className = 'screen'; el.dataset.id = id;
      this.root.appendChild(el);
      this.screens.set(id, el);
    }
    this.root.addEventListener('click', (e) => this.onClick(e));
    this.root.addEventListener('pointerover', (e) => { const t = (e.target as HTMLElement).closest('.btn,.tab,.item,.wcard'); if (t && !(t as HTMLElement).classList.contains('lock')) game.audio.uiHover(); });
    window.addEventListener('keydown', (e) => this.onKey(e));
    game.events.on('state', (s) => this.onState(s));
    game.events.on('gameover', (sum) => this.renderOver(sum));
  }

  /* ───────────────────────── Navigation ───────────────────────── */
  show(id: ScreenId | null): void {
    if (this.current === 'loadout' && id !== 'loadout') this.game.setPreview(null);
    for (const [k, el] of this.screens) el.classList.toggle('on', k === id);
    this.current = id;
    if (!id) return;
    switch (id) {
      case 'main': this.renderMain(); break;
      case 'loadout': this.renderLoadout(); break;
      case 'stats': this.renderStats(); break;
      case 'settings': this.renderSettings(); break;
      case 'controls': this.renderControls(); break;
      case 'pause': this.renderPause(); break;
      default: break;
    }
  }

  private onState(s: string): void {
    if (s === 'menu') this.show('main');
    else if (s === 'playing') this.show(null);
    else if (s === 'paused') this.show('pause');
    else if (s === 'over') this.show('over');
  }

  private onKey(e: KeyboardEvent): void {
    if (e.code === 'Escape') {
      if (this.game.state === 'playing') { this.game.pause(); return; }
      if (this.current === 'pause') { this.game.audio.uiBack(); this.game.resume(); }
      else if (this.current === 'settings' || this.current === 'loadout' || this.current === 'stats' || this.current === 'controls') { this.game.audio.uiBack(); this.show(this.returnTo); }
    } else if (e.code === 'Enter' && this.current === 'main') this.start();
  }

  private start(): void {
    const g = this.game;
    g.audio.unlock(); g.audio.uiConfirm();
    if (isMobile || g.input.touchActive) { requestFullscreen(); void lockLandscape(); }
    let seen = false;
    try { seen = localStorage.getItem(HELP_KEY) === '1'; } catch { /* ignorieren */ }
    if (!seen) { this.returnTo = 'main'; this.show('controls'); return; }
    g.startRun();
  }

  private onClick(e: MouseEvent): void {
    const t = e.target as HTMLElement;
    const a = t.closest('[data-act]') as HTMLElement | null;
    if (!a || a.classList.contains('lock') || a.hasAttribute('disabled')) return;
    const g = this.game;
    g.audio.unlock();
    const act = a.dataset.act!;
    const v = a.dataset.v ?? '';
    if (act !== 'toggle' && act !== 'seg') g.audio.uiClick();
    switch (act) {
      case 'start': this.start(); break;
      case 'restart': g.startRun(); break;
      case 'resume': g.resume(); break;
      case 'menu': g.toMenu(); break;
      case 'go': this.returnTo = this.current === 'pause' ? 'pause' : 'main'; this.show(v as ScreenId); break;
      case 'back': this.show(this.returnTo); break;
      case 'tab': this.tab = v; this.renderLoadout(); break;
      case 'settab': this.setTab = v; this.renderSettings(); break;
      case 'weapon': this.previewWeapon = v as WeaponId; this.game.setPreview(this.previewWeapon); this.renderLoadout(); break;
      case 'equip': this.equip(a.dataset.kind!, v); break;
      case 'helpdone':
        try { localStorage.setItem(HELP_KEY, '1'); } catch { /* ignorieren */ }
        if (this.returnTo === 'main' && this.game.state === 'menu') g.startRun(); else this.show(this.returnTo);
        break;
      case 'toggle': { const k = a.dataset.k as keyof typeof DEFAULT_SETTINGS; (Save.settings as unknown as Record<string, unknown>)[k] = !Save.settings[k]; Save.save(); g.applySettings(); a.classList.toggle('on'); g.audio.uiClick(); g.mobile?.layout(); break; }
      case 'seg': this.setSeg(a.dataset.k!, v); break;
      case 'layout': g.mobile?.startEdit(); this.show(null); break;
      case 'reset': if (confirm('Fortschritt und Statistik wirklich zurücksetzen?')) { Save.resetProgress(); g.applyLoadout(); this.show('main'); } break;
      default: break;
    }
  }

  private setSeg(k: string, v: string): void {
    const g = this.game;
    if (k === 'quality') {
      Save.settings.quality = v as typeof Save.settings.quality; Save.save();
      if (v !== 'auto') g.setQuality(v as QualityId);
    } else if (k === 'adsMode') {
      Save.settings.adsToggle = v === 'toggle'; Save.save();
    } else if (k === 'joyMode') {
      Save.settings.joyMode = v === 'dynamic' ? 'dynamic' : 'fixed'; Save.save();
      g.mobile?.layout();
    }
    this.renderSettings();
  }

  private equip(kind: string, id: string): void {
    const lo = Save.profile.loadout;
    if (kind === 'skin') lo.skin = id; else if (kind === 'gloves') lo.gloves = id; else if (kind === 'sleeves') lo.sleeves = id; else if (kind === 'optic') lo.optic = id; else if (kind === 'arena') lo.arena = id;
    Save.save();
    this.game.applyLoadout();
    this.renderLoadout();
  }

  /* ───────────────────────── Rendering ───────────────────────── */
  private rankInfo(): { rank: number; title: string; cur: number; need: number; frac: number } {
    const xp = Save.profile.xp, rank = rankFromXp(xp);
    const a = xpForRank(rank), b = xpForRank(rank + 1);
    return { rank, title: rankTitle(rank), cur: xp - a, need: b - a, frac: Math.min(1, (xp - a) / Math.max(1, b - a)) };
  }

  private renderMain(): void {
    const r = this.rankInfo(), st = Save.profile.stats;
    const el = this.screens.get('main')!;
    el.className = 'screen dim on';
    el.innerHTML = `
      <div class="col">
        <div class="logo"><div class="k">TAKTISCHER ARENA-SHOOTER</div><h1>Operation<span>Kestrel</span></h1><div class="sub">HALTE DIE STELLUNG · WELLE FÜR WELLE</div></div>
        <button class="btn primary" data-act="start">Einsatz starten <small>${st.bestWave > 0 ? 'Beste Welle ' + st.bestWave : 'Enter'}</small></button>
        <button class="btn" data-act="go" data-v="loadout">Ausrüstung</button>
        <button class="btn" data-act="go" data-v="stats">Statistik</button>
        <button class="btn" data-act="go" data-v="settings">Einstellungen</button>
        <button class="btn" data-act="go" data-v="controls">Steuerung</button>
        <div class="rankbar"><div class="t"><span>RANG <b>${r.rank} · ${esc(r.title.toUpperCase())}</b></span><span>${r.cur} / ${r.need} XP</span></div><div class="xpbar"><i style="width:${r.frac * 100}%"></i></div></div>
      </div>
      <div class="ver">V1.0 · DREI WAFFEN · EINE ARENA · KEIN PAY-TO-WIN</div>`;
  }

  private statRow(label: string, v: number, max: number, txt: string): string {
    return `<div class="stat"><span>${label}</span><span class="b"><i style="width:${Math.min(100, (v / max) * 100)}%"></i></span><span>${txt}</span></div>`;
  }

  private renderLoadout(): void {
    const g = this.game, el = this.screens.get('loadout')!;
    el.className = 'screen dim on';
    g.setPreview(this.previewWeapon);
    const lo = Save.profile.loadout, rank = rankFromXp(Save.profile.xp), bw = Save.profile.stats.bestWave;
    const d = WEAPONS[this.previewWeapon];
    const dps = d.id === 'sg' ? d.damage * d.pellets * (60 / d.cycleTime / 60) * 1 : d.damage * (d.rpm / 60);
    const list = WEAPON_IDS.map((id) => { const w = WEAPONS[id]; return `<div class="wcard ${id === this.previewWeapon ? 'on' : ''}" data-act="weapon" data-v="${id}"><div class="n">${esc(w.name)}</div><div class="t">${esc(w.tagline)}</div></div>`; }).join('');
    const items = (kind: string, arr: Unlockable[], cur: string): string => arr.map((u) => {
      const ok = isUnlocked(u, rank, bw);
      const need = u.wave ? `Welle ${u.wave}` : `Rang ${u.rank}`;
      const col = u.color ? `<div class="sw2" style="background:${u.color}${u.accent ? `;box-shadow:inset -1.6rem 0 0 ${u.accent}` : ''}"></div>` : '';
      return `<div class="item ${u.id === cur ? 'on' : ''} ${ok ? '' : 'lock'}" ${ok ? `data-act="equip" data-kind="${kind}" data-v="${u.id}"` : ''}>${col}<span>${esc(u.name)}</span><small>${ok ? esc(u.desc) : 'Freischaltung: ' + need}</small></div>`;
    }).join('');
    const tabs = [['weapons', 'Waffen'], ['skins', 'Waffenlack'], ['gloves', 'Handschuhe & Ärmel'], ['optics', 'Visiere'], ['arenas', 'Einsatzort']];
    let body = '';
    if (this.tab === 'weapons') {
      body = `<h3 class="title" style="font-size:1.5rem">${esc(d.name)}</h3><div class="desc">${esc(d.desc)}</div>
        ${this.statRow('SCHADEN', d.damage * d.pellets, 130, `${Math.round(d.damage)}${d.pellets > 1 ? '×' + d.pellets : ''}`)}
        ${this.statRow('FEUERRATE', d.id === 'sg' ? 90 : d.rpm, 800, `${d.id === 'sg' ? 90 : d.rpm}`)}
        ${this.statRow('REICHWEITE', d.range[1], 300, `${d.range[1]} m`)}
        ${this.statRow('PRÄZISION', 6 - d.adsSpread * 2, 6, d.adsSpread < 0.1 ? 'SEHR HOCH' : d.adsSpread < 1 ? 'HOCH' : 'NIEDRIG')}
        ${this.statRow('RÜCKSTOSS', d.recoilPitch[1], 4, d.recoilPitch[1] > 2 ? 'STARK' : 'MITTEL')}
        ${this.statRow('MAGAZIN', d.mag, 30, `${d.mag}`)}
        ${this.statRow('KOPFTREFFER', d.headMul, 3, `×${d.headMul}`)}
        <div class="desc" style="margin-top:.6rem">≈ ${Math.round(dps)} Schaden/s · Reserve ${d.reserve} Schuss</div>`;
    } else if (this.tab === 'skins') body = `<div class="subttl">Waffenlack</div><div class="grid">${items('skin', WEAPON_SKINS, lo.skin)}</div>`;
    else if (this.tab === 'gloves') body = `<div class="subttl">Handschuhe</div><div class="grid">${items('gloves', GLOVES, lo.gloves)}</div><div class="subttl">Ärmel</div><div class="grid">${items('sleeves', SLEEVES, lo.sleeves)}</div>`;
    else if (this.tab === 'optics') body = `<div class="subttl">Visier für den Karabiner</div><div class="grid">${items('optic', OPTICS, lo.optic)}</div>`;
    else body = `<div class="subttl">Einsatzort / Tageszeit</div><div class="grid">${items('arena', ARENAS, lo.arena)}</div><div class="desc" style="margin-top:.6rem">Nacht und Nebel verkürzen die Sichtweite – für Spieler und Gegner.</div>`;
    el.innerHTML = `
      <div class="wide">
        <div class="head-row"><h2 class="title">Aus<b>rüstung</b></h2><button class="btn sm" data-act="back">Zurück</button></div>
        <div class="tabs">${tabs.map(([k, n]) => `<button class="tab ${this.tab === k ? 'on' : ''}" data-act="tab" data-v="${k}">${n}</button>`).join('')}</div>
        <div class="loadout">
          <div class="wlist">${list}</div>
          <div class="scroll">${body}</div>
        </div>
      </div>`;
  }

  private renderStats(): void {
    const el = this.screens.get('stats')!;
    el.className = 'screen dark on';
    const s = Save.profile.stats, r = this.rankInfo();
    const acc = s.shotsFired > 0 ? Math.round((s.shotsHit / s.shotsFired) * 100) : 0;
    const t = Math.round(s.playTime / 60);
    const kv = (k: string, v: string): string => `<div><div class="k">${k}</div><div class="v">${v}</div></div>`;
    el.innerHTML = `
      <div class="wide">
        <div class="head-row"><h2 class="title">Sta<b>tistik</b></h2><button class="btn sm" data-act="back">Zurück</button></div>
        <div class="scroll">
          <div class="rankbar" style="margin:0 0 1rem"><div class="t"><span>RANG <b>${r.rank} · ${esc(r.title.toUpperCase())}</b></span><span>${Save.profile.xp} XP gesamt</span></div><div class="xpbar"><i style="width:${r.frac * 100}%"></i></div></div>
          <div class="kv">
            ${kv('Beste Welle', String(s.bestWave))}${kv('Bester Punktestand', fmt(s.bestScore))}${kv('Einsätze', String(s.games))}
            ${kv('Abschüsse', fmt(s.kills))}${kv('Kopfschüsse', fmt(s.headshots))}${kv('Trefferquote', acc + '<small> %</small>')}
            ${kv('Weitester Abschuss', Math.round(s.longestKill) + '<small> m</small>')}${kv('Höchste Kombo', '×' + s.maxCombo)}${kv('Mehrfach-Kills', String(s.multiKills))}
            ${kv('Schaden verursacht', fmt(s.damageDealt))}${kv('Spielzeit', t + '<small> min</small>')}${kv('Aufgaben erfüllt', String(s.challengesDone))}
            ${kv('Karabiner-Kills', String(s.weaponKills.ar ?? 0))}${kv('Pumpgun-Kills', String(s.weaponKills.sg ?? 0))}${kv('Scharfschützen-Kills', String(s.weaponKills.sr ?? 0))}
          </div>
          <div class="subttl" style="margin-top:1rem">Gegnertypen</div>
          <div class="list">${Object.entries(ENEMY_DEFS).map(([k, d]) => `<div><b style="color:var(--accent)">${esc(d.label)}</b> · ${d.hp} LP · ${d.score} Punkte${k === 'heavy' ? ' · gepanzert, Kopf bleibt verwundbar' : k === 'tactical' ? ' · nutzt Deckung & Flanken' : ' · rückt vor'}</div>`).join('')}</div>
          <div style="margin-top:1.2rem"><button class="btn sm" data-act="reset">Fortschritt zurücksetzen</button></div>
        </div>
      </div>`;
  }

  private renderControls(): void {
    const el = this.screens.get('controls')!;
    el.className = 'screen dark on';
    const first = this.returnTo === 'main' && this.game.state === 'menu';
    el.innerHTML = `
      <div class="wide">
        <div class="head-row"><h2 class="title">Steue<b>rung</b></h2></div>
        <div class="scroll"><div class="two">
          <div class="panel"><div class="subttl" style="margin-top:0">Tastatur & Maus</div><div class="keys">
            <kbd>W A S D</kbd><span>Bewegen</span><kbd>Maus</kbd><span>Umsehen</span><kbd>LMB</kbd><span>Feuern</span><kbd>RMB</kbd><span>Zielen (Visier / Zielfernrohr)</span>
            <kbd>Shift</kbd><span>Sprinten</span><kbd>Strg / C</kbd><span>Ducken</span><kbd>Leertaste</kbd><span>Springen</span><kbd>R</kbd><span>Nachladen</span>
            <kbd>1 2 3 / Rad</kbd><span>Waffe wechseln</span><kbd>Q</kbd><span>Letzte Waffe</span><kbd>Esc / P</kbd><span>Pause</span></div></div>
          <div class="panel"><div class="subttl" style="margin-top:0">Touch</div><div class="keys">
            <kbd>Links</kbd><span>Joystick – ganz nach vorn = Sprint (fest oder dynamisch einstellbar)</span><kbd>Rechts</kbd><span>Wischen zum Umsehen</span>
            <kbd>Feuer</kbd><span>Schießen – Daumen auf der Taste ziehen = gleichzeitig umsehen</span><kbd>Ziel</kbd><span>Halten = zielen (Umschalten in den Einstellungen)</span>
            <kbd>Laden</kbd><span>Nachladen (leeres Magazin lädt automatisch)</span><kbd>▲ ▼</kbd><span>Springen / Ducken</span>
            <kbd>⇄</kbd><span>Nächste Waffe</span><kbd>HUD</kbd><span>Tasten verschieben, skalieren und ausblenden: Einstellungen → Steuerung</span></div></div>
        </div>
        <div class="desc" style="margin-top:1rem;max-width:none">Überlebe Welle um Welle. Kopftreffer sind tödlicher. Explosive Fässer reißen Gegner mit. Gegner nutzen Deckung, flankieren und hören Schüsse – bleib in Bewegung. Sammle Munition und Sanitätskästen ein.</div></div>
        <div class="head-row" style="margin-top:.8rem"><span></span>${first ? '<button class="btn primary" data-act="helpdone" style="min-width:16rem">Verstanden – los!</button>' : '<button class="btn sm" data-act="back">Zurück</button>'}</div>
      </div>`;
  }

  private rangeRow(label: string, k: string, min: number, max: number, step: number, fmtFn: (v: number) => string = (v) => String(v)): string {
    const v = (Save.settings as unknown as Record<string, number>)[k];
    return `<label>${label}</label><div class="rng"><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}"><output>${fmtFn(v)}</output></div>`;
  }
  private toggleRow(label: string, k: keyof typeof DEFAULT_SETTINGS): string {
    return `<label>${label}</label><div><button class="sw ${Save.settings[k] ? 'on' : ''}" data-act="toggle" data-k="${k}" aria-label="${label}"></button></div>`;
  }

  private segRow(label: string, key: string, cur: string, opts: [string, string][]): string {
    return `<label>${label}</label><div class="seg">${opts.map(([v, n]) => `<button class="${cur === v ? 'on' : ''}" data-act="seg" data-k="${key}" data-v="${v}">${n}</button>`).join('')}</div>`;
  }

  private renderSettings(): void {
    const el = this.screens.get('settings')!;
    el.className = 'screen dark on';
    const s = Save.settings;
    const pct = (v: number): string => Math.round(v * 100) + '%';
    const dec = (v: number): string => v.toFixed(2);
    const q = ['auto', 'low', 'medium', 'high', 'ultra'] as const;
    const qn: Record<string, string> = { auto: 'Auto', low: 'Niedrig', medium: 'Mittel', high: 'Hoch', ultra: 'Ultra' };
    let body = '';
    if (this.setTab === 'allgemein') {
      body = `<div class="set">
        <div class="grp">Grafik</div>
        <label>Qualität</label><div class="seg">${q.map((k) => `<button class="${s.quality === k ? 'on' : ''}" data-act="seg" data-k="quality" data-v="${k}">${qn[k]}</button>`).join('')}</div>
        ${this.rangeRow('Auflösung', 'resolutionScale', 0.5, 1, 0.05, pct)}
        ${this.rangeRow('Sichtfeld (FOV)', 'fov', 50, 90, 1, (v) => v + '°')}
        ${this.toggleRow('FPS-Anzeige', 'showFps')}
        <div class="grp">Ton</div>
        ${this.rangeRow('Gesamtlautstärke', 'masterVol', 0, 1, 0.05, pct)}
        ${this.rangeRow('Effekte', 'sfxVol', 0, 1, 0.05, pct)}
        ${this.rangeRow('Musik', 'musicVol', 0, 1, 0.05, pct)}
      </div>`;
    } else {
      body = `<div class="set">
        <div class="grp">Kamera</div>
        ${this.rangeRow('Horizontal – Touch', 'sensTouch', 0.2, 3, 0.05, dec)}
        ${this.rangeRow('Horizontal – Maus', 'sensMouse', 0.2, 3, 0.05, dec)}
        ${this.rangeRow('Vertikal (relativ)', 'sensY', 0.4, 1.8, 0.05, dec)}
        ${this.rangeRow('Beschleunigung beim Wischen', 'touchAccel', 0, 1, 0.05, pct)}
        ${this.toggleRow('Kamera invertieren (Y-Achse)', 'invertY')}
        <div class="grp">Zielen</div>
        ${this.segRow('Zielmodus', 'adsMode', s.adsToggle ? 'toggle' : 'hold', [['hold', 'Halten'], ['toggle', 'Umschalten']])}
        ${this.rangeRow('Empfindlichkeit beim Zielen', 'adsSens', 0.2, 1.5, 0.05, pct)}
        ${this.toggleRow('Zielhilfe', 'aimAssist')}
        ${this.toggleRow('Auto-Feuer (beim Zielen auf Gegner)', 'autoFire')}
        <div class="grp">Bewegung &amp; Kamerabewegung</div>
        ${this.toggleRow('Automatisch sprinten (Joystick ganz nach vorn)', 'autoSprint')}
        ${this.toggleRow('Ducken umschalten', 'crouchToggle')}
        ${this.rangeRow('Head Bobbing (0 = aus)', 'headBob', 0, 1.5, 0.05, pct)}
        ${this.rangeRow('Waffenwippen', 'weaponBob', 0, 1.5, 0.05, pct)}
        ${this.rangeRow('Kamerawackeln beim Schießen', 'screenShake', 0, 1.5, 0.1, pct)}
        <div class="grp">Touch-Steuerung</div>
        ${this.segRow('Joystick', 'joyMode', s.joyMode, [['fixed', 'Fest'], ['dynamic', 'Dynamisch']])}
        ${this.rangeRow('Joystickgröße', 'joySize', 0.7, 1.5, 0.05, pct)}
        ${this.rangeRow('Joystick-Empfindlichkeit', 'joySens', 0.6, 1.6, 0.05, dec)}
        ${this.rangeRow('Buttongröße', 'touchScale', 0.7, 1.5, 0.05, pct)}
        ${this.rangeRow('Buttontransparenz', 'touchOpacity', 0.2, 1, 0.05, pct)}
        ${this.toggleRow('Linkshänder-Modus', 'leftHanded')}
        ${this.toggleRow('Zweiter Feuerbutton', 'leftFire')}
        ${this.toggleRow('Feuer-Taste ziehen = Umsehen', 'fireDrag')}
        ${this.toggleRow('Vibration', 'haptics')}
        <label>HUD anpassen</label><div><button class="btn sm" data-act="layout">HUD-Editor öffnen</button></div>
      </div>`;
    }
    el.innerHTML = `
      <div class="wide">
        <div class="head-row"><h2 class="title">Einstel<b>lungen</b></h2><button class="btn sm" data-act="back">Zurück</button></div>
        <div class="tabs"><button class="tab ${this.setTab === 'allgemein' ? 'on' : ''}" data-act="settab" data-v="allgemein">Allgemein</button><button class="tab ${this.setTab === 'steuerung' ? 'on' : ''}" data-act="settab" data-v="steuerung">Steuerung</button></div>
        <div class="scroll">${body}</div>
      </div>`;
    const decKeys = new Set(['sensMouse', 'sensTouch', 'sensY', 'joySens']);
    el.querySelectorAll('input[type=range]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const i = inp as HTMLInputElement;
        const k = i.dataset.k as keyof typeof DEFAULT_SETTINGS;
        const v = parseFloat(i.value);
        (Save.settings as unknown as Record<string, number>)[k] = v;
        const out = i.nextElementSibling as HTMLElement;
        out.textContent = k === 'fov' ? v + '°' : decKeys.has(k) ? v.toFixed(2) : Math.round(v * 100) + '%';
        Save.save(); this.game.applySettings();
        this.game.mobile?.layout();
      });
    });
  }

  private renderPause(): void {
    const el = this.screens.get('pause')!;
    el.className = 'screen dark on';
    const g = this.game;
    el.innerHTML = `
      <div class="col" style="margin:0 auto;align-items:stretch">
        <h2 class="title" style="text-align:center;font-size:2.4rem">PAU<b>SE</b></h2>
        <div style="text-align:center;color:var(--dim);letter-spacing:.14em;margin-bottom:.6rem">WELLE ${g.waves.wave} · ${fmt(g.run.score)} PUNKTE</div>
        <button class="btn primary" data-act="resume">Fortsetzen</button>
        <button class="btn" data-act="go" data-v="settings">Einstellungen</button>
        <button class="btn" data-act="go" data-v="controls">Steuerung</button>
        <button class="btn" data-act="restart">Neustart</button>
        <button class="btn" data-act="menu">Hauptmenü</button>
      </div>`;
  }

  private renderOver(s: RunSummary): void {
    const el = this.screens.get('over')!;
    el.className = 'screen dark go';
    const acc = Math.round(s.accuracy * 100);
    const kv = (k: string, v: string): string => `<div><div class="k">${k}</div><div class="v">${v}</div></div>`;
    const rankUp = s.rankAfter > s.rankBefore ? `<span class="tag g">RANGAUFSTIEG → ${s.rankAfter} · ${esc(rankTitle(s.rankAfter).toUpperCase())}</span>` : '';
    const nb = (s.newBest ? '<span class="tag">NEUER REKORD</span>' : '') + (s.newBestWave ? '<span class="tag">BESTE WELLE</span>' : '');
    const unl = s.unlocked.length ? `<div class="list" style="margin-top:.5rem"><span class="tag g">FREIGESCHALTET</span> ${s.unlocked.map((u) => esc(u.name)).join(' · ')}</div>` : '';
    const ch = s.challenges.map((c) => `<div>${c.done ? '✔' : '○'} ${esc(c.def.name)} – ${esc(c.def.desc)}${c.done ? ` <b style="color:var(--good)">+${c.def.xp} XP</b>` : ` (${c.progress}/${c.def.target})`}</div>`).join('');
    el.innerHTML = `
      <h2>EINSATZ BEENDET</h2>
      <div class="big">${fmt(s.score)}</div>
      <div>${nb}${rankUp}</div>
      <div class="kv" style="max-width:56rem;width:100%">
        ${kv('Welle', String(s.wave))}${kv('Abschüsse', String(s.kills))}${kv('Kopfschüsse', String(s.headshots))}${kv('Trefferquote', acc + '<small> %</small>')}
        ${kv('Höchste Kombo', '×' + s.maxCombo)}${kv('Weitester Schuss', Math.round(s.longestKill) + '<small> m</small>')}${kv('Überlebt', Math.floor(s.time / 60) + ':' + String(Math.floor(s.time % 60)).padStart(2, '0'))}${kv('Erfahrung', '+' + s.xpGained + '<small> XP</small>')}
      </div>
      <div class="list">${ch}</div>${unl}
      <div class="row" style="margin-top:.8rem"><button class="btn primary" data-act="restart" style="min-width:14rem">Neustart</button><button class="btn" data-act="menu" style="min-width:14rem">Hauptmenü</button></div>`;
    // Anzeige erst nach kurzer Verzögerung (Tod verarbeiten)
    this.show('over');
  }
}

# Operation Kestrel

Moderner Militär-Arena-Shooter für den Browser: Ego-Perspektive, Wellen-Überleben, komplett prozedural erzeugt
(Texturen, Modelle, Animationen, Sound, Musik). **TypeScript · Three.js · Vite · Web Audio · localStorage** –
keine externen Assets, keine Netzwerkzugriffe zur Laufzeit.

Läuft auf Android/iOS (Querformat) und Desktop.

## Starten

```bash
cd shooter
npm install
npm run dev        # Entwicklungsserver, http://localhost:5173
npm run build      # Typprüfung (tsc) + Produktions-Build nach shooter/dist
npm run preview    # gebauten Stand lokal ansehen
```

`shooter/dist` ist eingecheckt und nutzt relative Pfade (`base: './'`) – der Ordner lässt sich direkt in jedem
statischen Hosting-Unterordner (z. B. GitHub Pages) ausliefern.

Nützliche URL-Parameter: `?q=low|medium|high|ultra` (Qualität erzwingen), `?autostart` (direkt in den Einsatz),
`?debug` (stellt `window.__game` für Tests bereit; im Dev-Server immer aktiv).

## Steuerung

| Aktion | Desktop | Touch |
| --- | --- | --- |
| Bewegen | `W A S D` | Schwebender Joystick (linke Bildschirmhälfte) |
| Umsehen | Maus | Wischen (rechte Bildschirmhälfte) |
| Feuern | linke Maustaste | Feuer-Taste (rechts, optional zusätzlich links). **Finger auf der Taste ziehen = gleichzeitig zielen** |
| Zielen (ADS / Zielfernrohr) | rechte Maustaste | Ziel-Taste: Antippen = an/aus, Halten = nur solange gehalten |
| Nachladen | `R` | Laden-Taste |
| Springen | `Leertaste` | Sprung-Taste |
| Ducken | `Strg` / `C` | Ducken-Taste (Umschalten oder Halten) |
| Sprinten | `Shift` | Joystick ganz nach vorn schieben (Ring leuchtet orange; abschaltbar, dann eigene Sprint-Taste) |
| Waffenwechsel | `1` `2` `3`, Mausrad; `Q` = zuletzt benutzte Waffe | Waffen-Chips oben rechts direkt antippen |
| Pause | `Esc` | Pause-Taste oben mittig |

Touch-Besonderheiten: Mehrfachberührung (Laufen + Umsehen + Feuern gleichzeitig); der rechte Daumen ruht auf FEUER und
kann dort ziehen, um zu zielen (kleine Totzone gegen Zittern); sehr kurze Taps gehen auch bei niedriger Bildrate nicht
verloren; Wisch-Beschleunigung (langsam = präzise, schnell = weite Drehung); Zielhilfe und optionales Auto-Feuer
(schießt nur beim Zielen auf einen Gegner, nicht mit dem Scharfschützengewehr); Tasten respektieren Notch und
Gestenleiste; die Android-Zurück-Geste pausiert statt die Seite zu verlassen; Vibration bei Tastendruck. In den
Einstellungen (Touch): Empfindlichkeit, Beschleunigung, Tastengröße/-transparenz, zweite Feuertaste, Layout-Editor.
Im Hochformat erscheint ein „Gerät drehen“-Hinweis.

## Spielprinzip

- Eine Industrie-Arena (Halle + Hof, mehrere Ebenen, Deckung, Flankenrouten, Treppen, Mezzanin, Containerdächer).
- Unendliche Wellen mit steigender Schwierigkeit (mehr Gegner, bessere Treffsicherheit, schnellere Reaktion,
  mehr Gesundheit; alle 5 Wellen garantiert ein Schwerer Schütze).
- Drei Gegnertypen mit eigener Optik, Ausrüstung, Animation und Taktik: **Sturm-Schütze**, **Taktiker**
  (Deckung / Flanken), **Schwerer Schütze** (Panzerung, Dauerfeuer).
- Gegner-KI mit Zuständen (Patrouille, Verdacht, Alarm, Angriff, Deckung, Flanke, Rückzug, Nachladen,
  Suche, Tod), Sicht- und Gehörwahrnehmung (Sichtkegel + Sichtlinie, keine Sicht durch Wände),
  Squad-Koordination (Rollen: Pusher / Deckung / Flanker), A*-Navigation auf einem mehrschichtigen Gitter.
- Punkte, Kombo, Mehrfach-Kills, Kopfschüsse, drei zufällige Aufgaben pro Einsatz, Erfahrung und Ränge.
- Freischaltbar (rein kosmetisch, kein Pay-to-Win): Waffen-Skins, Handschuhe, Ärmel, Visiere, Arena-Varianten
  (Abenddämmerung, Nacht, Nebel). Auswahl im Loadout-Menü mit 3D-Waffenvorschau.
- Munitions-/Medkits, explosive Fässer, zerbrechbares Glas.

### Waffen

| Waffe | Rolle |
| --- | --- |
| KS-4 Karabiner | Vollautomat, Rotpunkt/Holo/ACOG |
| M-870 Pumpgun | Schrot, Pump-Action, unterbrechbares Nachladen |
| Falke-7 Scharfschütze | Repetierer, echtes Zielfernrohr mit Overlay |

Jede Waffe hat eigenes Modell, Animationen (Idle, Feuer, Nachladen, Wechsel, Sprint), Rückstoßmuster,
Streuung, Munitionsanzeige und eigene synthetisierte Sounds.

## Technik

- **Render:** eigene HDR-Pipeline (Bloom, Tonemapping, Color-Grading, Vignette, Schaden-/Low-HP-Effekte),
  Viewmodel in eigenem Pass (kein Clipping in Wände), prozedurale PBR-Texturen (in einem Web-Worker erzeugt),
  dynamische Lichter mit Pool, Schatten, Nebel, Himmel-Presets, Partikel/Funken/Rauch/Explosionen mit Licht,
  Mündungsfeuer, Leuchtspur, Einschusslöcher.
- **Performance:** Instancing und Geometrie-Zusammenführung für statische Arena-Teile, Objekt-Pools,
  Qualitätsprofile **Ultra / Hoch / Mittel / Niedrig**, adaptive Auflösungsskalierung anhand der
  Frame-Zeit, Auto-Profilwahl nach Gerät. Pro Frame (Welle 9, 1280×720): ca. 340 Draw-Calls / 170 k Dreiecke
  auf Niedrig, ca. 550 Draw-Calls / 330 k Dreiecke auf Mittel (inkl. Schatten-Pass).
- **Audio:** komplett synthetisiert (Rauschen, Oszillatoren, Formant-Stimmen, Faltungshall), räumlich
  (Panner + Distanz-Tiefpass), Innen-/Außen-Hall, adaptive prozedurale Musik, die mit der Intensität steigt.
- **Kollision/Physik:** AABB-Welt mit Raster-Beschleunigung, Treppen, Hocke, Sicherheitsposition als Schutz gegen Herausfallen aus der Welt.
- **Speicherstand:** `localStorage` (`kestrel.save.v1`): Einstellungen, Ränge, Statistiken, Freischaltungen,
  Loadout, Touch-Layout.

## Projektstruktur

```
shooter/
  index.html            Einstieg, Ladebildschirm
  vite.config.ts
  src/
    main.ts             Boot, Ladefortschritt, Pause bei Tab-Wechsel
    game/               Game (Hauptschleife, Zustände), Quality (Profile + Adaptivität)
    core/               Events, Pool, Math, Plattform-Erkennung
    render/             Pipeline, PostFX, Materialien, Texturen (+Worker), Himmel, Lichter, Sprites
    arena/              Layout, Builder, Props, Kollision, Navigationsgitter, Umgebung/Varianten
    player/             Input (Desktop), Bewegung, Kamera, Rückstoß
    weapons/            Definitionen, Modelle, Arme, Animationen, Viewmodel, Waffensystem
    enemies/            Modelle + Skelettanimation, KI, Manager (Squad, Wahrnehmung), Wellen
    combat/             Ballistik, Gefahren (Fässer/Glas), Pickups
    effects/            Partikel, Einschläge, Mündungsfeuer, Leuchtspur, Dekals
    audio/              Synthese, Musik, räumliche Wiedergabe
    systems/            Fortschritt/Aufgaben/Ränge, Freischaltungen, Speicherstand
    ui/                 HUD, Menüs, Touch-Steuerung, Stile
```

## Bekannte Grenzen / ehrliche Hinweise

- Getestet wurde in Chromium (Headless, Software-Rendering) auf Desktop- und Telefon-Viewports
  (z. B. 800×360 mit Touch-Emulation): Wellenablauf, KI, Waffen, Nachladen, Pause/Neustart, Game-Over,
  Einstellungs-Persistenz, Multi-Touch (Joystick + Umsehen + Feuer gleichzeitig) und der Produktions-Build.
  **Messwerte für echte Bildraten auf realen Telefonen liegen nicht vor** – die adaptive Skalierung und die
  Qualitätsprofile sind dafür gedacht, aber ungetestet auf echter Hardware.
- Fahrzeuge/Requisiten sind prozedural aus Primitiven gebaut und bewusst einfach gehalten.
- Der Bundle enthält three.js (~260 kB gzip gesamt).

# TRACE // Dachläufer - Projektuebergabe

Stand: 2026-10-17

## Projekt

Kleines Three.js-Parkourspiel im Browser. Die Dateien liegen direkt in diesem Ordner:

- `index.html` - Spieloberflaeche und HUD
- `game.js` - Stadt, Inselroute, Physik, Spruenge und Steuerung
- `style.css` - HUD und Hintergrunddarstellung
- `assets/dubai-night.jpg` - ausgewaehltes Dubai-Nachtbild als Spielhintergrund
- `assets/dubai-dusk.jpg` - vorherige Dubai-Abendaufnahme
- `.github/workflows/pages.yml` - automatischer GitHub-Pages-Workflow, falls das Projekt spaeter in ein GitHub-Repository kommt
- `roblox/` - Roblox-Studio-Luau-Grundgeruest mit 40-Level-Parkour, Checkpoints, Respawn und Touch-/Gamepad-HUD; Setup steht in `roblox/README.md`

## Aktueller Spielstand

- 40 Level mit insgesamt 200 Spruengen und schwebenden Insel-Plattformen
- Inseloberseiten und Felsunterseiten sind transparent; helle Kanten markieren die Plattformgrenzen
- Checkpoint nach jedem Level, Respawn setzt den Lauf zurueck
- Der `LAUF`-Schalter startet und stoppt automatisches Vorwaertslaufen
- `A` lenkt links, `D` rechts; im Stand drehen sie die Blickrichtung
- `H` laeuft rueckwaerts
- Linksklick oder `Space` springt; zweiter Sprung in der Luft ist moeglich
- `Shift` sprintet, `R` respawnt

## Lokal starten

PowerShell in diesem Projektordner oeffnen und ausfuehren:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-server.ps1
```

Dann im Browser `http://localhost:8765/` oeffnen. Das Terminal mit dem Server muss waehrend des Spielens offen bleiben. Beenden mit `Ctrl+C`.

## GitHub

Zum Pruefzeitpunkt war in diesem Ordner noch kein Git-Repository initialisiert und kein GitHub-Remote eingerichtet. Die Projektdateien sind lokal gespeichert; fuer eine zusaetzliche Sicherung sollte der Ordner spaeter zu GitHub gepusht werden. Der Pages-Workflow ist schon vorbereitet.

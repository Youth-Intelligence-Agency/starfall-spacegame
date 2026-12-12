# STARFALL // Projektuebergabe

Stand: 2026-11-28

## Projekt

Starfall ist ein browserbasiertes Weltraumkampfspiel in der aktuellen Projektstruktur:

- `space-shooter.html` - Spieloberflaeche, HUD, Hangar und Overlay
- `space-shooter.js` - Sektoren, Gegner, Schuesse, Fortschritt, Credits und Jet-Markt
- `space-shooter.css` - Layout, Darstellung und responsiver Hangar
- `index.html` - Pac-Man-Spiel mit Ruecklink zum Weltraumspiel

## Aktueller Spielstand

- Endlos viele Sektoren
- Gegnerzahl, Trefferpunkte, Bewegung, Feuerrate und Kartengroesse steigen mit dem Sektor
- Verlust startet denselben Sektor erneut
- Sektor und Punktestand werden im Browser gespeichert
- Nach Neuladen gibt es einen `Fortsetzen`-Button
- Credits werden bei abgeschossenen Gegnern vergeben
- Hangar mit drei Jets:
  - Starfall Scout: gratis
  - Audi Vortex: 600 Credits
  - Bugatti Hyperion: 3500 Credits
- Gekaufte und ausgeruestete Jets werden im Browser gespeichert
- Audi und Bugatti haben eigenes Tempo, Feuerrate und Farbgebung

## Gespeicherte Browserdaten

- `starfall-progress` - Sektor und Punkte
- `starfall-best-score` - bester Punktestand
- `starfall-market` - Credits, gekaufte Jets und ausgewaehlter Jet

## Lokal starten

Im Projektordner PowerShell oeffnen und ausfuehren:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-server.ps1
```

Dann im Browser `http://localhost:8765/space-shooter.html` oeffnen.

## Steuerung

- Pfeiltasten oder WASD: bewegen
- Leertaste: schiessen
- P: Pause
- Touch: ziehen zum Steuern, halten zum Schiessen
- `Hangar`: Markt oeffnen und einen Jet kaufen oder ausruesten

## Weiteres Moegliches Ziel

Als naechsten sinnvollen Schritt koennte man weitere Jet-Marken, Upgrades oder Boss-Sektoren mit eigener Gegnerformation ergaenzen.

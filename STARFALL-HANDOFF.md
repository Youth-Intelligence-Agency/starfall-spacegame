# STARFALL // Projektuebergabe

Stand: 2026-12-12

## Projekt

Starfall ist ein browserbasiertes Weltraumkampfspiel in der aktuellen Projektstruktur:

- `space-shooter.html` - Spieloberflaeche, HUD, Hangar und Overlay
- `space-shooter.js` - Sektoren, Gegner, Schuesse, Fortschritt, Credits und Jet-Markt
- `space-shooter.css` - Layout, Darstellung und responsiver Hangar
- `index.html` - Pac-Man-Spiel mit Ruecklink zum Weltraumspiel

## Aktueller Spielstand

- Endlos viele Sektoren
- Gegnerzahl, Trefferpunkte, Bewegung, Feuerrate und Kartenbereich steigen mit dem Sektor
- Die Karte besitzt eine automatische Kamera, ohne sichtbare Seiten- oder Vertikalscrollleiste
- Gegner bleiben nicht am unteren Kartenrand stehen
- Nach einer Niederlage kann derselbe Sektor erneut gestartet werden
- Sektor und Punktestand werden im Browser gespeichert
- Nach Neuladen gibt es einen `Fortsetzen`-Button
- Jeder abgeschlossene Sektor gibt maximal drei Leben bis zur Obergrenze von drei
- Bei 1 oder 2 Leben werden drei Leben aufgefuellt; bei 3 Leben bleibt es bei drei
- Credits werden bei abgeschossenen Gegnern vergeben
- Kaufbarer Hangar mit zehn Marken und unterschiedlichen Werten:
  - Starfall Scout: gratis
  - Audi Vortex: 600 Credits
  - Mercedes Aether: 1200 Credits
  - Bugatti Hyperion: 3500 Credits
  - Lamborghini Veloce: 6500 Credits
  - G-Klasse Titan: 9000 Credits
  - McLaren Stratos: 12000 Credits
  - Porsche Phantom: 16000 Credits
  - Ferrari Futura: 21000 Credits
  - Koenigsklasse Eclipse: 30000 Credits
- Jeder Jet zeigt Marke, Modell, Preis, PS, km/h, Panzerung, Tempo und Feuerrate
- Gekaufte und ausgeruestete Jets werden im Browser gespeichert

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

## GitHub

Projekt-Repository:
https://github.com/Youth-Intelligence-Agency/starfall-spacegame

## Weiteres Moegliches Ziel

Als naechster sinnvoller Schritt koennen Upgrades fuer Feuerkraft, Panzerung und Geschwindigkeit ergaenzt werden. Danach sind Boss-Sektoren und besondere Belohnungen moeglich.

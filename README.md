# Ereigniskarte – Last Oskar Ultra

Zufällige Ereigniskarte für das Spielbrett zum Last Oskar Ultra (Backyard Ultra, Englischer Garten).
Alle QR-Codes auf dem Plakat zeigen auf die Seite dieses Repositories (GitHub Pages).

## Karten ändern
1. Datei **`karten.js`** öffnen → Stift-Symbol (Bearbeiten).
2. Text ändern, Karten löschen oder neue Zeilen nach demselben Muster anhängen.
   Die Felder `en_titel`, `en_text`, `en_aktion`, `en_hinweis` sind die englische Version (leer = deutscher Text).
3. Unten **„Commit changes“** klicken. Nach ca. 1 Minute ist die Änderung online – der QR-Code bleibt gleich.

## Funktionsweise
- Oben rechts umschalten zwischen **DE** und **EN**; die Wahl wird auf dem Handy gemerkt (Standard: Sprache des Handys).
- Jeder Aufruf zieht eine Karte aus einem gemischten Stapel, der im Browser des jeweiligen Handys gespeichert ist.
- Erst wenn alle Karten gezogen wurden, wird neu gemischt; dieselbe Karte kommt nie zweimal hintereinander.
- Werden Karten geändert, mischt jedes Handy beim nächsten Aufruf automatisch neu.

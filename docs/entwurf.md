# Entwurf Version 1

**Zweck:** Schnell sehen, was ein Druckteil selbst kostet.

**Eingaben:** Gewicht (g), Druckzeit (h und min), Filamentpreis (EUR/kg), Strompreis (EUR/kWh), Leistung (W).

**Ausgabe:** Material, Strom und Gesamt in Euro, sofort beim Tippen.

**Regeln**
- Komma und Punkt gelten beide als Dezimalzeichen, Tausendertrennzeichen sind nicht erlaubt.
- Bei ungültigen Eingaben erscheint ein Hinweis statt eines Ergebnisses.
- Material und Strom werden einzeln auf Cent gerundet und dann addiert, damit die Anzeige aufgeht.
- Es werden keine Daten gespeichert oder übertragen.

**Umsetzung:** HTML, CSS und JavaScript ohne Pakete, damit die Seite per Doppelklick und auf GitHub Pages läuft. TypeScript mit Vite wurde verworfen, weil der Build-Schritt für fünf Angaben zu viel ist.

**Nicht in Version 1:** Verkaufspreis, Arbeitszeit, Filamentliste, Fehldruck-Aufschlag, gespeicherte Preise.

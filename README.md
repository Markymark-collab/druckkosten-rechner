# Druckkosten-Rechner

Kleine Webseite, die zeigt, was ein 3D-Druckteil an Material und Strom kostet.

## Benutzen

`index.html` doppelklicken. Es muss nichts installiert werden.

Unter „Filamente verwalten“ lassen sich Filamente mit Name und Preis anlegen, ändern und löschen. Die Auswahl übernimmt den Preis, ein selbst eingetippter Preis geht weiterhin.

Filamentpreis, Strompreis, Leistung, Aufschlag und Filamentliste merkt sich nur der eigene Browser, übertragen wird nichts. Der Knopf „Beispielwerte wiederherstellen“ löscht die gemerkten Werte, die Filamentliste bleibt erhalten.

Gewicht und Druckzeit zeigt der Slicer an. Die vorgegebenen 120 W sind nur ein Platzhalter, genauer wird es mit einem Strommessgerät am Drucker.

Der Fehldruck-Aufschlag rechnet misslungene Drucke ein. Bei 10 % wird jedes Teil um ein Zehntel teurer, bei 0 % ändert sich nichts.

## So wird gerechnet

- Material = Gewicht in kg × Filamentpreis
- Strom = Leistung in kW × Druckzeit in Stunden × Strompreis
- Fehldruck-Aufschlag = (Material + Strom) × Prozentsatz

Alle Beträge werden einzeln auf Cent gerundet und dann addiert.

## Tests

Mit installiertem Node.js im Projektordner:

```
node --test
```

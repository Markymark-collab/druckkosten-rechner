# Druckkosten-Rechner

Kleine Webseite, die zeigt, was ein 3D-Druckteil an Material und Strom kostet.

## Benutzen

`index.html` doppelklicken. Es muss nichts installiert werden.

Filamentpreis, Strompreis und Leistung merkt sich nur der eigene Browser, übertragen wird nichts. Der Knopf „Beispielwerte wiederherstellen“ löscht die gemerkten Werte.

Gewicht und Druckzeit zeigt der Slicer an. Die vorgegebenen 120 W sind nur ein Platzhalter, genauer wird es mit einem Strommessgerät am Drucker.

## So wird gerechnet

- Material = Gewicht in kg × Filamentpreis
- Strom = Leistung in kW × Druckzeit in Stunden × Strompreis

Beide Beträge werden auf Cent gerundet und dann addiert.

## Tests

Mit installiertem Node.js im Projektordner:

```
node --test
```

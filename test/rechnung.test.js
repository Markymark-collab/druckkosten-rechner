const test = require("node:test");
const assert = require("node:assert/strict");
const { zahlLesen, kostenBerechnen } = require("../rechnung.js");

test("liest Komma und Punkt als Dezimalzeichen", () => {
  assert.equal(zahlLesen("20,50"), 20.5);
  assert.equal(zahlLesen(" 0.35 "), 0.35);
  assert.equal(zahlLesen("0"), 0);
});

test("lehnt ungültige Eingaben ab", () => {
  for (const text of ["", " ", "abc", "-5", "1.250,50", "1e3", "5 g", ","]) {
    assert.equal(zahlLesen(text), null, `Eingabe: "${text}"`);
  }
});

const beispiel = { gramm: 45, stunden: 3, minuten: 30, euroProKg: 20, euroProKwh: 0.35, watt: 120, aufschlagProzent: 0 };

test("rechnet das Beispiel aus dem Entwurf", () => {
  assert.deepEqual(kostenBerechnen(beispiel), { material: 0.9, strom: 0.15, aufschlag: 0, gesamt: 1.05 });
});

test("ergibt null Euro ohne Material und Zeit", () => {
  assert.deepEqual(
    kostenBerechnen({ ...beispiel, gramm: 0, stunden: 0, minuten: 0, aufschlagProzent: 10 }),
    { material: 0, strom: 0, aufschlag: 0, gesamt: 0 }
  );
});

test("rundet halbe Cent auf und addiert die gerundeten Beträge", () => {
  // 1,005 EUR Material und 0,005 EUR Strom
  const k = kostenBerechnen({ gramm: 50.25, stunden: 1, minuten: 0, euroProKg: 20, euroProKwh: 0.05, watt: 100, aufschlagProzent: 0 });
  assert.deepEqual(k, { material: 1.01, strom: 0.01, aufschlag: 0, gesamt: 1.02 });
});

test("rechnet den Fehldruck-Aufschlag auf Material und Strom", () => {
  // 10 % von 1,05 EUR sind 0,105 EUR, gerundet 0,11 EUR
  assert.deepEqual(
    kostenBerechnen({ ...beispiel, aufschlagProzent: 10 }),
    { material: 0.9, strom: 0.15, aufschlag: 0.11, gesamt: 1.16 }
  );
  assert.equal(kostenBerechnen({ ...beispiel, aufschlagProzent: 100 }).gesamt, 2.1);
});

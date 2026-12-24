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

const beispiel = { gramm: 45, stunden: 3, minuten: 30, euroProKg: 20, euroProKwh: 0.35, watt: 120 };

test("rechnet das Beispiel aus dem Entwurf", () => {
  assert.deepEqual(kostenBerechnen(beispiel), { material: 0.9, strom: 0.15, gesamt: 1.05 });
});

test("ergibt null Euro ohne Material und Zeit", () => {
  assert.deepEqual(
    kostenBerechnen({ ...beispiel, gramm: 0, stunden: 0, minuten: 0 }),
    { material: 0, strom: 0, gesamt: 0 }
  );
});

test("rundet halbe Cent auf und addiert die gerundeten Beträge", () => {
  // 1,005 EUR Material und 0,005 EUR Strom
  const k = kostenBerechnen({ gramm: 50.25, stunden: 1, minuten: 0, euroProKg: 20, euroProKwh: 0.05, watt: 100 });
  assert.deepEqual(k, { material: 1.01, strom: 0.01, gesamt: 1.02 });
});

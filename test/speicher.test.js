const test = require("node:test");
const assert = require("node:assert/strict");
const { preiseLaden, preiseSpeichern, preiseLoeschen } = require("../speicher.js");

function testSpeicher() {
  const daten = new Map();
  return {
    getItem: (k) => (daten.has(k) ? daten.get(k) : null),
    setItem: (k, v) => daten.set(k, String(v)),
    removeItem: (k) => daten.delete(k),
  };
}

const preise = { euroProKg: "24,90", euroProKwh: "0,31", watt: "95", aufschlagProzent: "7,5" };

test("lädt gespeicherte Preise unverändert wieder", () => {
  const s = testSpeicher();
  preiseSpeichern(s, preise);
  assert.deepEqual(preiseLaden(s), preise);
});

test("ist ohne gespeicherte Werte leer", () => {
  assert.deepEqual(preiseLaden(testSpeicher()), {});
});

test("behält den letzten gültigen Wert bei ungültiger Eingabe", () => {
  const s = testSpeicher();
  preiseSpeichern(s, preise);
  preiseSpeichern(s, { euroProKg: "", euroProKwh: "abc", watt: "110" });
  assert.deepEqual(preiseLaden(s), { ...preise, watt: "110" });
});

test("speichert Gewicht und Druckzeit nicht", () => {
  const s = testSpeicher();
  preiseSpeichern(s, { ...preise, gramm: "45", stunden: "3" });
  assert.deepEqual(preiseLaden(s), preise);
});

test("lädt ältere Daten ohne Aufschlag", () => {
  const s = { ...testSpeicher(), getItem: () => '{"watt":"95"}' };
  assert.deepEqual(preiseLaden(s), { watt: "95" });
});

test("ignoriert beschädigte Daten", () => {
  for (const inhalt of ["kein json", "null", "5", '{"watt":95,"euroProKg":"-1"}']) {
    const s = { ...testSpeicher(), getItem: () => inhalt };
    assert.deepEqual(preiseLaden(s), {}, `Inhalt: ${inhalt}`);
  }
});

test("löscht die gespeicherten Preise", () => {
  const s = testSpeicher();
  preiseSpeichern(s, preise);
  preiseLoeschen(s);
  assert.deepEqual(preiseLaden(s), {});
});

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  filamentFehler, filamentHinzufuegen, filamentAendern, filamentLoeschen, filamenteLaden, filamenteSpeichern,
} = require("../filamente.js");

const leer = { liste: [], auswahl: null };
const daten = {
  liste: [{ id: "a", name: "PLA Schwarz", preis: "24,90" }, { id: "b", name: "PETG Klar", preis: "27,50" }],
  auswahl: "a",
};
const speicherMit = (inhalt) => ({ getItem: () => inhalt });

test("fügt Filamente mit eigener Kennung hinzu, ohne die Auswahl zu ändern", () => {
  const eins = filamentHinzufuegen(leer, "  PLA  ", " 20,00 ");
  const zwei = filamentHinzufuegen(eins, "PETG", "25");
  assert.deepEqual(zwei.liste.map((f) => [f.name, f.preis]), [["PLA", "20,00"], ["PETG", "25"]]);
  assert.notEqual(zwei.liste[0].id, zwei.liste[1].id);
  assert.equal(zwei.auswahl, null);
  assert.deepEqual(leer.liste, []);
});

test("meldet leere, doppelte und zu lange Namen sowie ungültige Preise", () => {
  assert.match(filamentFehler(daten.liste, " ", "20"), /Namen/);
  assert.match(filamentFehler(daten.liste, "pla schwarz ", "20"), /schon/);
  assert.match(filamentFehler(daten.liste, "x".repeat(41), "20"), /40/);
  assert.match(filamentFehler(daten.liste, "TPU", "abc"), /Preis/);
  assert.equal(filamentFehler(daten.liste, "TPU", "30,5"), "");
});

test("ein Filament darf seinen eigenen Namen behalten", () => {
  assert.equal(filamentFehler(daten.liste, "PLA Schwarz", "22", "a"), "");
  assert.match(filamentFehler(daten.liste, "PLA Schwarz", "22", "b"), /schon/);
});

test("ändert nur das gemeinte Filament", () => {
  const neu = filamentAendern(daten, "a", "PLA Matt", "22");
  assert.deepEqual(neu.liste, [{ id: "a", name: "PLA Matt", preis: "22" }, daten.liste[1]]);
  assert.equal(neu.auswahl, "a");
});

test("Löschen hebt nur die Auswahl des gelöschten Filaments auf", () => {
  assert.deepEqual(filamentLoeschen(daten, "a"), { liste: [daten.liste[1]], auswahl: null });
  assert.deepEqual(filamentLoeschen(daten, "b"), { liste: [daten.liste[0]], auswahl: "a" });
});

test("speichert und lädt Liste und Auswahl", () => {
  let inhalt = null;
  filamenteSpeichern({ setItem: (_, v) => { inhalt = v; } }, daten);
  assert.deepEqual(filamenteLaden(speicherMit(inhalt)), daten);
});

test("beginnt ohne oder mit beschädigten Daten leer", () => {
  for (const inhalt of [null, "kein json", "null", "5", '{"liste":5}']) {
    assert.deepEqual(filamenteLaden(speicherMit(inhalt)), leer, `Inhalt: ${inhalt}`);
  }
});

test("lässt beim Laden ungültige Einträge und fehlende Auswahl weg", () => {
  const inhalt = JSON.stringify({
    liste: [daten.liste[0], null, { id: "c", name: "", preis: "1" }, { id: "d", name: "pla schwarz", preis: "1" },
      { id: "a", name: "Gleiche Kennung", preis: "1" }, { id: "e", name: "TPU", preis: 30 }],
    auswahl: "weg",
  });
  assert.deepEqual(filamenteLaden(speicherMit(inhalt)), { liste: [daten.liste[0]], auswahl: null });
});

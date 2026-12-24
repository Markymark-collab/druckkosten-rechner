// Filamentliste: { liste: [{ id, name, preis }], auswahl: id oder null }.
// Die Funktionen geben immer neue Daten zurück und verändern die alten nicht.

const FILAMENT_SCHLUESSEL = "druckkosten-rechner.filamente";
const NAME_MAX = 40;
const filamentZahl = typeof module !== "undefined" ? require("./rechnung.js").zahlLesen : zahlLesen;

const vergleichbar = (name) => name.trim().toLocaleLowerCase("de");

// Gibt eine Meldung zurück oder "", wenn alles stimmt. eigeneId: das Filament, das gerade geändert wird.
function filamentFehler(liste, name, preis, eigeneId = null) {
  if (!name.trim()) return "Bitte einen Namen für das Filament eingeben.";
  if (name.trim().length > NAME_MAX) return `Der Name darf höchstens ${NAME_MAX} Zeichen haben.`;
  if (liste.some((f) => f.id !== eigeneId && vergleichbar(f.name) === vergleichbar(name))) {
    return `„${name.trim()}“ gibt es schon.`;
  }
  if (filamentZahl(preis) === null) return "Preis: bitte eine Zahl ab 0 eingeben, z. B. 24,90.";
  return "";
}

function filamentHinzufuegen(daten, name, preis) {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
  return { ...daten, liste: [...daten.liste, { id, name: name.trim(), preis: preis.trim() }] };
}

function filamentAendern(daten, id, name, preis) {
  const liste = daten.liste.map((f) => (f.id === id ? { id, name: name.trim(), preis: preis.trim() } : f));
  return { ...daten, liste };
}

function filamentLoeschen(daten, id) {
  return {
    liste: daten.liste.filter((f) => f.id !== id),
    auswahl: daten.auswahl === id ? null : daten.auswahl,
  };
}

// Lässt beschädigte Einträge weg, statt die ganze Liste zu verwerfen.
function filamenteLaden(speicher) {
  let roh;
  try {
    roh = JSON.parse(speicher.getItem(FILAMENT_SCHLUESSEL));
  } catch {
    roh = null;
  }
  const liste = [];
  for (const f of Array.isArray(roh?.liste) ? roh.liste : []) {
    if (![f?.id, f?.name, f?.preis].every((wert) => typeof wert === "string")) continue;
    if (!f.id || liste.some((g) => g.id === f.id) || filamentFehler(liste, f.name, f.preis)) continue;
    liste.push({ id: f.id, name: f.name, preis: f.preis });
  }
  return { liste, auswahl: liste.some((f) => f.id === roh.auswahl) ? roh.auswahl : null };
}

function filamenteSpeichern(speicher, daten) {
  speicher.setItem(FILAMENT_SCHLUESSEL, JSON.stringify(daten));
}

if (typeof module !== "undefined") {
  module.exports = {
    filamentFehler, filamentHinzufuegen, filamentAendern, filamentLoeschen, filamenteLaden, filamenteSpeichern,
  };
}

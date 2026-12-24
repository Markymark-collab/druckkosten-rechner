// Merkt sich Preise, Leistung und Aufschlag. "speicher" ist im Browser localStorage, in den Tests ein Ersatz.

// Eigener Name, weil sich alle Seiten unter derselben github.io-Adresse einen Speicher teilen.
const SCHLUESSEL = "druckkosten-rechner.preise";
const PREISFELDER = ["euroProKg", "euroProKwh", "watt", "aufschlagProzent"];
const lesen = typeof module !== "undefined" ? require("./rechnung.js").zahlLesen : zahlLesen;

// Behält nur bekannte Felder mit gültigem Text, z. B. { watt: "120" }.
function nurGueltige(texte) {
  const ergebnis = {};
  for (const id of PREISFELDER) {
    const text = texte?.[id];
    if (typeof text === "string" && lesen(text) !== null) ergebnis[id] = text;
  }
  return ergebnis;
}

function preiseLaden(speicher) {
  try {
    return nurGueltige(JSON.parse(speicher.getItem(SCHLUESSEL)));
  } catch {
    return {}; // Beschädigte Daten zählen wie keine.
  }
}

// Ungültige Eingaben überschreiben den letzten gültigen Wert nicht.
function preiseSpeichern(speicher, texte) {
  const neu = { ...preiseLaden(speicher), ...nurGueltige(texte) };
  speicher.setItem(SCHLUESSEL, JSON.stringify(neu));
}

function preiseLoeschen(speicher) {
  speicher.removeItem(SCHLUESSEL);
}

if (typeof module !== "undefined") {
  module.exports = { preiseLaden, preiseSpeichern, preiseLoeschen };
}

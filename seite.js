// Verbindet die Eingabefelder mit Rechnung und Speicher.

const NAMEN = {
  gramm: "Gewicht",
  stunden: "Stunden",
  minuten: "Minuten",
  euroProKg: "Filamentpreis",
  euroProKwh: "Strompreis",
  watt: "Leistung",
  aufschlagProzent: "Fehldruck-Aufschlag",
};
const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const element = (id) => document.getElementById(id);

function aktualisieren() {
  const werte = {};
  const fehler = [];

  for (const [id, name] of Object.entries(NAMEN)) {
    const feld = element(id);
    werte[id] = zahlLesen(feld.value);
    let meldung = "";
    if (werte[id] === null) meldung = `${name}: bitte eine Zahl ab 0 eingeben, z. B. 12,5.`;
    else if (id === "minuten" && werte[id] >= 60) meldung = "Minuten: bitte weniger als 60 eingeben.";
    feld.setAttribute("aria-invalid", String(meldung !== ""));
    if (meldung) fehler.push(meldung);
  }

  element("hinweis").textContent = fehler.join(" ");
  const kosten = fehler.length ? null : kostenBerechnen(werte);
  for (const id of ["material", "strom", "aufschlag", "gesamt"]) {
    element(id).textContent = kosten ? euro.format(kosten[id]) : "–";
  }
}

// Ist der Speicher im Browser gesperrt, rechnet die Seite trotzdem weiter.
function mitSpeicher(aktion) {
  try {
    return aktion(window.localStorage);
  } catch {
    return undefined;
  }
}

function preiseMerken() {
  const texte = Object.fromEntries(PREISFELDER.map((id) => [id, element(id).value]));
  mitSpeicher((speicher) => preiseSpeichern(speicher, texte));
}

function zuruecksetzen() {
  for (const id of PREISFELDER) element(id).value = element(id).defaultValue;
  mitSpeicher(preiseLoeschen);
  aktualisieren();
}

element("eingaben").addEventListener("input", (ereignis) => {
  aktualisieren();
  if (PREISFELDER.includes(ereignis.target.id)) preiseMerken();
});
element("zuruecksetzen").addEventListener("click", zuruecksetzen);
element("eingaben").addEventListener("submit", (ereignis) => ereignis.preventDefault());

for (const [id, text] of Object.entries(mitSpeicher(preiseLaden) ?? {})) element(id).value = text;
aktualisieren();

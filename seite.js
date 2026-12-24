// Verbindet die Eingabefelder mit der Rechnung.

const NAMEN = {
  gramm: "Gewicht",
  stunden: "Stunden",
  minuten: "Minuten",
  euroProKg: "Filamentpreis",
  euroProKwh: "Strompreis",
  watt: "Leistung",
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
  for (const id of ["material", "strom", "gesamt"]) {
    element(id).textContent = kosten ? euro.format(kosten[id]) : "–";
  }
}

element("eingaben").addEventListener("input", aktualisieren);
element("eingaben").addEventListener("submit", (ereignis) => ereignis.preventDefault());
aktualisieren();

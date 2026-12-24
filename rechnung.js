// Reine Rechnung ohne Bezug zur Seite, damit sie sich einzeln testen lässt.

// Gibt eine Zahl ab 0 zurück oder null, wenn der Text keine gültige Zahl ist.
function zahlLesen(text) {
  const t = text.trim();
  return /^\d+([.,]\d+)?$/.test(t) ? Number(t.replace(",", ".")) : null;
}

// toFixed gleicht winzige Rechenfehler aus, sonst würde 1,005 zu 1,00.
function aufCent(euro) {
  return Math.round(Number((euro * 100).toFixed(6))) / 100;
}

function kostenBerechnen({ gramm, stunden, minuten, euroProKg, euroProKwh, watt, aufschlagProzent }) {
  const kwh = (watt / 1000) * (stunden + minuten / 60);
  const material = aufCent((gramm / 1000) * euroProKg);
  const strom = aufCent(kwh * euroProKwh);
  const aufschlag = aufCent((material + strom) * (aufschlagProzent / 100));
  return { material, strom, aufschlag, gesamt: aufCent(material + strom + aufschlag) };
}

// Nur für die Tests in Node.js, im Browser gibt es "module" nicht.
if (typeof module !== "undefined") {
  module.exports = { zahlLesen, kostenBerechnen };
}

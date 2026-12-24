// Verbindet die Filamentliste mit der Seite. Braucht seite.js.

let filamente = mitSpeicher(filamenteLaden) ?? { liste: [], auswahl: null };

function filamenteSetzen(neu) {
  filamente = neu;
  mitSpeicher((speicher) => filamenteSpeichern(speicher, neu));
  auswahlZeigen();
}

function auswahlZeigen() {
  element("filament").replaceChildren(
    new Option("Eigener Preis", ""),
    ...filamente.liste.map((f) => new Option(f.name, f.id))
  );
  element("filament").value = filamente.auswahl ?? "";
}

function preisUebernehmen() {
  const gewaehlt = filamente.liste.find((f) => f.id === filamente.auswahl);
  if (!gewaehlt) return;
  element("euroProKg").value = gewaehlt.preis;
  aktualisieren();
  preiseMerken();
}

function meldungZeigen(meldung) {
  element("filamentHinweis").textContent = meldung;
}

function filamentZeile(filament) {
  const zeile = element("filamentVorlage").content.firstElementChild.cloneNode(true);
  const [name, preis] = zeile.querySelectorAll("input");
  name.value = filament.name;
  preis.value = filament.preis;
  zeile.setAttribute("aria-label", filament.name);

  zeile.addEventListener("input", () => {
    const meldung = filamentFehler(filamente.liste, name.value, preis.value, filament.id);
    zeile.classList.toggle("fehlerhaft", meldung !== "");
    meldungZeigen(meldung && `${meldung} Die Änderung ist noch nicht gespeichert.`);
    if (meldung) return;
    zeile.setAttribute("aria-label", name.value.trim());
    filamenteSetzen(filamentAendern(filamente, filament.id, name.value, preis.value));
    if (filamente.auswahl === filament.id) preisUebernehmen();
  });

  zeile.querySelector("button").addEventListener("click", () => {
    const { name: gespeichert } = filamente.liste.find((f) => f.id === filament.id);
    if (!window.confirm(`„${gespeichert}“ löschen?`)) return;
    filamenteSetzen(filamentLoeschen(filamente, filament.id));
    zeile.remove();
    meldungZeigen(`„${gespeichert}“ ist gelöscht.`);
    element("neuName").focus();
  });
  return zeile;
}

function listeZeigen() {
  element("filamentListe").replaceChildren(...filamente.liste.map(filamentZeile));
}

function neuesFilament() {
  const name = element("neuName");
  const preis = element("neuPreis");
  const meldung = filamentFehler(filamente.liste, name.value, preis.value);
  meldungZeigen(meldung);
  if (meldung) return;
  filamenteSetzen(filamentHinzufuegen(filamente, name.value, preis.value));
  element("filamentListe").append(filamentZeile(filamente.liste.at(-1)));
  meldungZeigen(`„${name.value.trim()}“ ist gespeichert.`);
  name.value = "";
  preis.value = "";
  name.focus();
}

const eigenerPreis = () => filamenteSetzen({ ...filamente, auswahl: null });

element("filament").addEventListener("change", (ereignis) => {
  filamenteSetzen({ ...filamente, auswahl: ereignis.target.value || null });
  preisUebernehmen();
});
element("euroProKg").addEventListener("input", eigenerPreis);
element("zuruecksetzen").addEventListener("click", eigenerPreis);
element("hinzufuegen").addEventListener("click", neuesFilament);
for (const id of ["neuName", "neuPreis"]) {
  element(id).addEventListener("keydown", (ereignis) => {
    if (ereignis.key === "Enter") neuesFilament();
  });
}

// Änderungen aus einem zweiten Tab übernehmen, damit keiner die Liste des anderen überschreibt.
window.addEventListener("storage", (ereignis) => {
  if (ereignis.key !== FILAMENT_SCHLUESSEL) return;
  const { liste } = mitSpeicher(filamenteLaden) ?? { liste: [] };
  const auswahl = liste.some((f) => f.id === filamente.auswahl) ? filamente.auswahl : null;
  filamente = { liste, auswahl };
  listeZeigen();
  auswahlZeigen();
  preisUebernehmen();
});

listeZeigen();
auswahlZeigen();
preisUebernehmen();

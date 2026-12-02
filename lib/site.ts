// Zentrale Angaben der Website. Wer hier etwas ändert, ändert es auf allen Seiten.

export const site = {
  name: "ZollMetrics",
  url: "https://www.zollmetrics.com",

  phoneDisplay: "+49 176 31384856",
  phoneHref: "+4917631384856",

  // E-Mail-Adresse erst eintragen, wenn das Postfach wirklich funktioniert.
  // Solange das Feld leer ist, zeigt die Website nur Telefon und Formular.
  email: "",

  // Anschrift, eine Zeile pro Eintrag, z. B. ["Musterstraße 1", "12345 Musterstadt"].
  // Solange die Liste leer ist, steht im Impressum keine Anschrift.
  address: [] as string[],

  partners: ["Normann Frei", "Benjamin Eisenhammer", "Tommy Dergunov"],
  responsible: "Normann Frei",

  legalUpdated: "Dezember 2026",
}

export const partnerList = (() => {
  const p = site.partners
  return p.length > 1 ? `${p.slice(0, -1).join(", ")} und ${p[p.length - 1]}` : p[0]
})()

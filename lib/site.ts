// Zentrale Angaben der Website. Wer hier etwas ändert, ändert es auf allen Seiten.

export const site = {
  name: "ZollMetrics",
  url: "https://www.zollmetrics.com",

  phoneDisplay: "+49 176 23295036",
  phoneHref: "+4917623295036",

  // Erscheint in Impressum, Datenschutzerklärung, Fußzeile und in den automatischen Mails.
  email: "contact@zollmetrics.com",

  // Anschrift, eine Zeile pro Eintrag. Erscheint im Impressum und in der Datenschutzerklärung.
  address: ["c/o Frei Transporte GmbH", "Daimlerstraße 7", "74252 Massenbachhausen"] as string[],

  partners: ["Normann Frei", "Benjamin Eisenhammer", "Tommy Dergunov"],
  responsible: "Normann Frei",

  legalUpdated: "Dezember 2026",
}

export const partnerList = (() => {
  const p = site.partners
  return p.length > 1 ? `${p.slice(0, -1).join(", ")} und ${p[p.length - 1]}` : p[0]
})()

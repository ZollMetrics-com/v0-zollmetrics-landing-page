// Externe Primärquellen der Wissensartikel.
export const quellen = {
  uzk: [
    "EUR-Lex · Zollkodex der Union (Verordnung 952/2013)",
    "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32013R0952",
  ],
  taric: [
    "Europäische Kommission · EU-Zolltarif TARIC",
    "https://taxation-customs.ec.europa.eu/online-services/online-services-and-databases-customs/eu-customs-tariff-taric_de",
  ],
  hs: [
    "Europäische Kommission · Harmonisiertes System und Kombinierte Nomenklatur",
    "https://taxation-customs.ec.europa.eu/customs/common-customs-tariff-cct/tariff-classification-goods/harmonized-system_de",
  ],
  ezt: ["Deutscher Zoll · Elektronischer Zolltarif (EZT-online)", "https://auskunft.ezt-online.de/"],
  atlas: [
    "Deutscher Zoll · Merkblatt zu Zollanmeldungen (PDF)",
    "https://www.zoll.de/SharedDocs/Downloads/DE/FormulareMerkblaetter/Zollrecht/mb_zu_zollanmeldungen.pdf?__blob=publicationFile",
  ],
  sap: [
    "SAP Help Portal · Zolltarifnummern verwalten",
    "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/dfb1ceeb602c4a1dbde1171e3493209e/79cb0df87cb64f17b9a87acd3f891c44.html?locale=de-DE",
  ],
  klassifizierung: [
    "SAP Help Portal · Klassifizierung für International Trade anzeigen",
    "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/dfb1ceeb602c4a1dbde1171e3493209e/d5d0918f3b5d4cc9955623257bccf8da.html?locale=de-DE",
  ],
} satisfies Record<string, [string, string]>

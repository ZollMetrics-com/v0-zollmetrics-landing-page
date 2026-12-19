import type { Metadata } from "next"
import { site } from "./site"

// Ein Eintrag je Suchabsicht. Auch die älteren Seiten behalten ihre festen Adressen.
export const themen = {
  pruefen: "Abgaben prüfen und Fehler klären",
  tarif: "Warennummern und Stammdaten",
  technik: "Bauteile im Maschinenbau",
  belege: "Belege und Zollwert",
  verantwortung: "Vertretung und Zollprüfung",
}

type Eintrag = {
  thema: keyof typeof themen
  titel: string
  kurz: string
  weiter: string[]
}

export const katalog = {
  "falsche-zolltarifnummer": {
    thema: "pruefen",
    titel: "Falsche Zolltarifnummer: Folgen und Korrektur",
    kurz: "Welche Folgen eine falsche Warennummer haben kann und wie Sie weitere betroffene Einfuhren finden.",
    weiter: [
      "zollanmeldung-korrigieren",
      "zoll-erstattung-beantragen",
      "sap-zolltarifnummer",
      "verbindliche-zolltarifauskunft",
    ],
  },
  "zollanmeldung-korrigieren": {
    thema: "pruefen",
    titel: "Eine Zollanmeldung nachträglich korrigieren",
    kurz: "Was Sie bei einer Abweichung nach der Einfuhr festhalten sollten und warum für Änderung und Erstattung unterschiedliche Daten zählen.",
    weiter: ["zoll-erstattung-beantragen", "haftung-spediteur-zollanmeldung", "nacherhebung-zoll"],
  },
  "zoll-erstattung-beantragen": {
    thema: "pruefen",
    titel: "Zu viel gezahlten Zoll zurückfordern",
    kurz: "Vier Gründe für eine Erstattung, die Fristen dazu und was ein Antrag enthalten muss.",
    weiter: ["zollanmeldung-korrigieren", "falsche-zolltarifnummer", "zollwertberechnung", "zolloptimierung"],
  },
  zolloptimierung: {
    thema: "pruefen",
    titel: "Zolloptimierung bei wiederkehrenden Einfuhren",
    kurz: "Wie Sie mit einer Stichprobe wiederkehrende Abweichungen finden und die Differenz zwischen zwei Zollsätzen berechnen.",
    weiter: ["sap-zolltarifnummer", "zoll-erstattung-beantragen", "spediteursabrechnung-pruefen"],
  },
  "nacherhebung-zoll": {
    thema: "pruefen",
    titel: "Nacherhebung vom Zoll: was jetzt zu tun ist",
    kurz: "Wie Anhörung, Bescheid und Einspruch zusammenhängen und welche Fristen zu beachten sind.",
    weiter: ["zollpruefung-ablauf", "zollanmeldung-korrigieren", "haftung-spediteur-zollanmeldung"],
  },
  "zolltarifnummer-ermitteln": {
    thema: "tarif",
    titel: "Die Zolltarifnummer einer Ware ermitteln",
    kurz: "Vom Datenblatt zur Einreihung im Zolltarif. Welche Merkmale zählen und wie Sie Ihre Entscheidung nachvollziehbar festhalten.",
    weiter: ["zolltarifnummer-einfuhr", "verbindliche-zolltarifauskunft", "zolltarifnummer-ersatzteile"],
  },
  "zolltarifnummer-einfuhr": {
    thema: "tarif",
    titel: "Die elfstellige Zolltarifnummer bei der Einfuhr",
    kurz: "Wie sich HS-Code, Warennummer und deutsche Codenummer unterscheiden und wo Sie die letzten Stellen für eine Einfuhr nachsehen.",
    weiter: ["zolltarifnummer-ermitteln", "zollanmeldung-einfuhr", "falsche-zolltarifnummer"],
  },
  "sap-zolltarifnummer": {
    thema: "tarif",
    titel: "Zolltarifnummern in SAP prüfen",
    kurz: "Wie Sie Materialstamm, Gültigkeitszeitraum und Einfuhranmeldung abgleichen, wenn unter derselben Materialnummer verschiedene Codes auftauchen.",
    weiter: ["zolltarifnummer-einfuhr", "zolloptimierung", "zolltarifnummer-sensoren"],
  },
  "verbindliche-zolltarifauskunft": {
    thema: "tarif",
    titel: "Verbindliche Zolltarifauskunft (vZTA) beantragen",
    kurz: "Wie Sie die Warennummer vom Zoll verbindlich festlegen lassen, wie lange das dauert und was es bringt.",
    weiter: ["zolltarifnummer-ermitteln", "falsche-zolltarifnummer", "zolltarifnummer-hydraulik"],
  },
  "zolltarifnummer-ersatzteile": {
    thema: "technik",
    titel: "Zolltarifnummern für Ersatzteile und Maschinenteile",
    kurz: "Was bei einem Ersatzteilsatz auf der Rechnung fehlt und wie Sie aus Stückliste und Zeichnung eine brauchbare Warenbeschreibung machen.",
    weiter: ["zolltarifnummer-hydraulik", "zolltarifnummer-ermitteln", "sap-zolltarifnummer"],
  },
  "zolltarifnummer-sensoren": {
    thema: "technik",
    titel: "Zolltarifnummer für Sensoren und Messgeräte ermitteln",
    kurz: "Wie Sie Messgröße, Ausgangssignal und Lieferumfang dokumentieren, wenn die Rechnung nur „Sensor“ nennt.",
    weiter: ["zolltarifnummer-ermitteln", "sap-zolltarifnummer", "verbindliche-zolltarifauskunft"],
  },
  "zolltarifnummer-hydraulik": {
    thema: "technik",
    titel: "Zolltarifnummern für Hydraulikzylinder und Ventile",
    kurz: "Wie Sie einen Zylinder, einen Ventilblock und einen Dichtsatz aus derselben Bestellung in den Einfuhrbelegen auseinanderhalten.",
    weiter: ["zolltarifnummer-ersatzteile", "zollanmeldung-einfuhr", "zolltarifnummer-ermitteln"],
  },
  "zollanmeldung-einfuhr": {
    thema: "belege",
    titel: "Zollanmeldung bei der Einfuhr prüfen",
    kurz: "So finden Sie eine Rechnungszeile in den ATLAS-Unterlagen wieder und prüfen Menge, Warenbeschreibung und Wert je Position.",
    weiter: ["zollwertberechnung", "zollanmeldung-korrigieren", "spediteursabrechnung-pruefen"],
  },
  zollwertberechnung: {
    thema: "belege",
    titel: "Zollwertberechnung mit Frachtkosten",
    kurz: "Ein Rechenbeispiel zur Einfuhr per Schiff und Lkw zeigt, wie Sie bereits im Kaufpreis enthaltene Transportkosten erkennen.",
    weiter: ["zollanmeldung-einfuhr", "spediteursabrechnung-pruefen", "zoll-erstattung-beantragen"],
  },
  "spediteursabrechnung-pruefen": {
    thema: "belege",
    titel: "Die Spediteursabrechnung mit dem Bescheid abgleichen",
    kurz: "Zoll, Einfuhrumsatzsteuer und Entgelt für die Abfertigung getrennt prüfen. So klären Sie, woher eine Differenz kommt.",
    weiter: ["zollanmeldung-einfuhr", "zollwertberechnung", "haftung-spediteur-zollanmeldung"],
  },
  "zollpruefung-ablauf": {
    thema: "verantwortung",
    titel: "Zollprüfung im Unternehmen: Ablauf und Vorbereitung",
    kurz: "Von der Prüfungsanordnung bis zum Bericht. Was geprüft wird und welche Unterlagen bereitliegen sollten.",
    weiter: ["zollanmeldung-einfuhr", "sap-zolltarifnummer", "nacherhebung-zoll"],
  },
  "haftung-spediteur-zollanmeldung": {
    thema: "verantwortung",
    titel: "Haftung des Spediteurs bei der Zollanmeldung",
    kurz: "Direkte oder indirekte Vertretung, wer die Abgaben schuldet und wie lange der Zoll nacherheben kann.",
    weiter: ["zollvollmacht", "nacherhebung-zoll", "zollanmeldung-korrigieren"],
  },
  zollvollmacht: {
    thema: "verantwortung",
    titel: "Zollvollmacht: was drinstehen muss",
    kurz: "Warum die Vollmacht über die Haftung entscheidet, was hineingehört und wie sie abgelegt wird.",
    weiter: ["haftung-spediteur-zollanmeldung", "zollpruefung-ablauf", "zollanmeldung-einfuhr"],
  },
} as const satisfies Record<string, Eintrag>

export type Slug = keyof typeof katalog
export function seite(slug: Slug) {
  return { ...katalog[slug], href: `/wissen/${slug}`, slug }
}

export const wissensseiten = (Object.keys(katalog) as Slug[]).map(seite)

export function wissenMeta(pfad: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pfad },
    openGraph: {
      type: pfad === "/wissen" ? "website" : "article",
      locale: "de_DE",
      siteName: site.name,
      url: pfad,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  }
}

export function artikelMeta(slug: Slug) {
  const { href, titel, kurz } = seite(slug)
  return wissenMeta(href, titel, kurz)
}

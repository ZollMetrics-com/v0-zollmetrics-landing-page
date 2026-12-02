// Beispielbericht. Alle Angaben sind erfunden und dienen nur dazu, Aufbau und Tiefe eines Ergebnisses zu zeigen.

type Stufe = "rot" | "gelb" | "gruen"

const stufenText: Record<Stufe, string> = {
  rot: "Prüffall",
  gelb: "Weitere Daten nötig",
  gruen: "Unauffällig",
}

export const befunde: {
  nr: number
  stufe: Stufe
  titel: string
  beleg: string
  befund: string
  rechnung?: string[]
  offen: string
}[] = [
  {
    nr: 1,
    stufe: "rot",
    titel: "Derselbe Artikel unter zwei Warennummern",
    beleg: "Bescheide vom 12.03., 18.06. und 04.09.2026, Artikel K-2210 (USB-C-Kabel), Lieferant in China",
    befund:
      "Im März wurde der Artikel als 8544 42 10 angemeldet (Zollsatz frei), im Juni und September als 8544 42 90 (Zollsatz 3,3 %). Die Ware ist laut Rechnung und Packliste dieselbe.",
    rechnung: [
      "Juni und September: 18.420,00 € + 22.150,00 € = 40.570,00 € Zollwert",
      "40.570,00 € × 3,3 % = 1.338,81 € Zoll",
      "März: 15.300,00 € Zollwert × 3,3 % = 504,90 € Zoll",
    ],
    offen:
      "Welche Einreihung zutrifft. Stimmt 8544 42 10, wurden 1.338,81 € zu viel gezahlt. Stimmt 8544 42 90, fehlen für März 504,90 € Zoll. Das beurteilt ein zugelassener Berater.",
  },
  {
    nr: 2,
    stufe: "gelb",
    titel: "Zollpräferenz nicht beantragt",
    beleg: "Bescheid vom 02.07.2026, Teile für Flüssigkeitspumpen, Lieferant in Südkorea",
    befund:
      "Angemeldet mit Begünstigung 100, also ohne Präferenz, zum Zollsatz von 1,7 %. Nach dem Abkommen zwischen der EU und Südkorea wären mit gültigem Ursprungsnachweis 0 % möglich. Auf der Handelsrechnung fehlt die Ursprungserklärung.",
    rechnung: ["31.800,00 € Zollwert × 1,7 % = 540,60 € Zoll"],
    offen: "Ob der Lieferant die Ursprungserklärung nachträglich ausstellen kann und darf.",
  },
  {
    nr: 3,
    stufe: "gelb",
    titel: "Fracht innerhalb der EU im Zollwert",
    beleg: "Bescheid vom 04.09.2026, Lieferbedingung DAP bis zum Lager des Käufers",
    befund:
      "Als Zollwert wurde der volle Rechnungsbetrag angemeldet. Der Preis enthält die Fracht bis zum Lager, also auch die Strecke ab der EU-Grenze. Dieser Teil gehört nicht in den Zollwert, wenn er getrennt ausgewiesen ist.",
    offen: "Eine Frachtaufstellung des Lieferanten oder Spediteurs. Ohne sie lässt sich der Betrag nicht beziffern.",
  },
  {
    nr: 4,
    stufe: "gruen",
    titel: "Abrechnung des Spediteurs",
    beleg: "Abrechnungen vom 20.06. und 08.09.2026",
    befund:
      "Die ausgelegten Beträge für Zoll und Einfuhrumsatzsteuer stimmen mit den Bescheiden überein. Keine Position ist doppelt berechnet.",
    offen: "Nichts.",
  },
]

export function BefundZeile({ b, kurz = false }: { b: (typeof befunde)[number]; kurz?: boolean }) {
  return (
    <article className="border-t border-petrol-line px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="h-klein">
          <span className="mr-2 font-mono text-[1rem] font-medium text-petrol">{b.nr}</span>
          {b.titel}
        </h3>
        <span className={`ampel ampel-${b.stufe}`}>{stufenText[b.stufe]}</span>
      </div>
      <dl className="mt-3 grid gap-x-8 gap-y-3 text-[0.97rem] sm:grid-cols-[9rem_1fr]">
        <dt className="feldname pt-1">Beleg</dt>
        <dd className="text-ink-soft">{b.beleg}</dd>
        <dt className="feldname pt-1">Befund</dt>
        <dd>{b.befund}</dd>
        {!kurz && b.rechnung && (
          <>
            <dt className="feldname pt-1">Rechnung</dt>
            <dd className="feldwert">
              {b.rechnung.map((zeile) => (
                <span key={zeile} className="block">{zeile}</span>
              ))}
            </dd>
          </>
        )}
        {!kurz && (
          <>
            <dt className="feldname pt-1">Noch zu klären</dt>
            <dd>{b.offen}</dd>
          </>
        )}
      </dl>
    </article>
  )
}

export function BerichtKopf() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4">
      <div className="zelle">
        <span className="feldname">Unternehmen</span>
        <span className="feldwert">Beispiel GmbH</span>
      </div>
      <div className="zelle">
        <span className="feldname">Erstellt am</span>
        <span className="feldwert">24.09.2026</span>
      </div>
      <div className="zelle max-sm:border-l-0">
        <span className="feldname">Geprüfte Belege</span>
        <span className="feldwert">8</span>
      </div>
      <div className="zelle">
        <span className="feldname">Zeitraum</span>
        <span className="feldwert">03 bis 09/2026</span>
      </div>
    </div>
  )
}

export function BeispielHinweis() {
  return (
    <p className="bg-marker px-4 py-2 text-[0.9rem] font-semibold sm:px-6" style={{ fontStretch: "90%" }}>
      Beispiel mit erfundenen Daten. Kein echtes Unternehmen, keine echten Belege.
    </p>
  )
}

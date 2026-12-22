import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ChecklisteFenster } from "@/components/site/checkliste-fenster"
import { WarennummernCheck } from "@/components/site/warennummern-check"
import { Zollvergleich } from "@/components/site/zollvergleich"
import { quellen } from "@/lib/quellen"
import { site } from "@/lib/site"
import daten from "@/lib/warennummern-2027.json"

const pfad = "/warennummern-check-2027"
const stand = "22. Dezember 2026"
const title = "Zolltarifnummern 2027 prüfen: Warennummern-Check"
const description =
  "Neue Zolltarifnummern 2027: Fügen Sie bis zu 1.000 Warennummern ein und sehen Sie, welche sich im Warenverzeichnis 2027 ändern. Kostenlos, die Prüfung läuft in Ihrem Browser."

export const metadata: Metadata = {
  title,
  description,
  keywords: ["zolltarifnummern 2027", "warennummern 2027", "neue zolltarifnummern", "warenverzeichnis 2027"],
  alternates: { canonical: pfad },
  openGraph: { type: "website", locale: "de_DE", siteName: site.name, url: pfad, title, description },
  twitter: { card: "summary_large_image", title, description },
}

const zahl = new Intl.NumberFormat("de-DE")
const { entfallen, neu, gueltig } = daten.zahlen
const kapitel = [...new Set(Object.keys(daten.aenderungen).map((n) => n.slice(0, 2)))].sort()
const kapitelText = `${kapitel.slice(0, -1).join(", ")} und ${kapitel[kapitel.length - 1]}`

const fragen = [
  {
    f: "Was ändert sich 2027?",
    a: `Das Statistische Bundesamt hat das Warenverzeichnis für die Außenhandelsstatistik zum 1. Januar 2027 geändert. Laut der Gegenüberstellung entfallen ${entfallen} Warennummern, ${neu} kommen neu dazu. Betroffen sind die Kapitel ${kapitelText}. Insgesamt gelten 2027 ${zahl.format(gueltig)} Warennummern. Die meisten Nummern bleiben also, wie sie sind.`,
  },
  {
    f: "Was ist der Unterschied zwischen der 8-stelligen Warennummer und der 11-stelligen Zolltarifnummer?",
    a: "Die Warennummer hat acht Stellen. Sie wird bei der Ausfuhr und in der Statistik verwendet. Die Zolltarifnummer für die Einfuhr hat elf Stellen. Die ersten acht Stellen sind die Warennummer, die letzten drei unterteilen sie weiter. Der Check akzeptiert 8, 10 oder 11 Stellen und prüft nur die ersten acht Stellen. Ob sich bei Ihrer Ware die Stellen neun bis elf geändert haben, sehen Sie im Elektronischen Zolltarif des deutschen Zolls.",
  },
  {
    f: "Was tun, wenn eine Warennummer ab 2027 entfällt?",
    a: "Tragen Sie die neue Nummer in Ihre Stammdaten ein, bevor Sie 2027 die erste Sendung anmelden. Gibt es mehrere Nachfolger, muss die Ware neu eingereiht werden. Welche Nummer passt, hängt von der Ware ab. Geben Sie auch Ihrem Spediteur oder Zollagenten Bescheid. Wenn Sie unsicher sind, fragen Sie einen zugelassenen Berater oder beantragen Sie eine verbindliche Zolltarifauskunft. Eine geänderte Nummer bedeutet nicht, dass Sie bisher zu viel Zoll gezahlt haben.",
  },
  {
    f: "Was passiert mit meinen Daten?",
    a: "Nichts. Die Prüfung läuft in Ihrem Browser. Ihre Nummern werden nicht an uns und nicht an Dritte gesendet und nirgends gespeichert. Wenn Sie die Seite schließen oder neu laden, sind sie weg. Auch die CSV-Datei entsteht auf Ihrem Gerät.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: fragen.map((x) => ({
    "@type": "Question",
    name: x.f,
    acceptedAnswer: { "@type": "Answer", text: x.a },
  })),
}

export default function Seite() {
  return (
    <>
      <Header />
      <main>
        <section className="wrap pt-10 pb-10 lg:pt-16">
          <h1 className="h-seite max-w-[18ch]">Sind Ihre Zolltarifnummern 2027 noch gültig?</h1>
          <p className="lauftext mt-6 text-[1.15rem]">
            Zum 1. Januar 2027 ändert sich das Warenverzeichnis. {entfallen} Warennummern entfallen, {neu} kommen neu
            dazu. Fügen Sie Ihre Nummern ein. Sie sehen sofort, welche betroffen sind und welche Nummern nachfolgen.
          </p>
          <p className="mt-4 text-[0.92rem] text-ink-soft">
            Stand: {stand}. Daten: Statistisches Bundesamt (Destatis),{" "}
            <a href="#quellen" className="verweis">Quellen und Stand der Daten</a>. Diese Seite ersetzt keine Beratung.
          </p>
        </section>

        <section aria-label="Warennummern prüfen" className="wrap pb-16 lg:pb-24">
          <WarennummernCheck />
          <ChecklisteFenster imCheck />
          <noscript>
            <p className="randnotiz mt-4 px-4 py-3">Für die Prüfung muss JavaScript in Ihrem Browser eingeschaltet sein.</p>
          </noscript>
        </section>

        <section className="border-y border-petrol-line bg-white">
          <div className="wrap abschnitt grid items-start gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <h2 className="h-abschnitt">Was ein falscher Zollsatz ausmacht</h2>
              <p className="lauftext mt-5">
                Hinter jeder Zolltarifnummer steht ein Zollsatz. Wird eine Ware unter einer anderen Nummer angemeldet,
                kann ein anderer Satz gelten. Der kann höher sein oder niedriger.
              </p>
              <p className="lauftext mt-4">
                Rechnen Sie mit eigenen Zahlen nach. Tragen Sie den Zollwert einer Sendung und zwei Zollsätze ein. Mit
                dem Zollwert pro Jahr sehen Sie, wie sich der Unterschied über drei Jahre summiert.
              </p>
              <p className="randnotiz mt-6 max-w-[38rem] px-4 py-3 text-[0.95rem]">
                <strong>Das ist ein Rechenbeispiel.</strong> Es sagt nichts darüber, welcher Zollsatz für Ihre Ware
                gilt und ob Ihnen eine Erstattung zusteht.
              </p>
            </div>
            <Zollvergleich mitJahreswert />
          </div>
        </section>

        <section className="bg-petrol-deep text-white">
          <div className="wrap abschnitt flex flex-wrap items-center justify-between gap-8">
            <div>
              <h2 className="h-abschnitt max-w-[24ch]">
                Ihre aktuellen Nummern sind geprüft. Stimmen auch Ihre bisherigen Einfuhren?
              </h2>
              <p className="mt-4 max-w-[38rem] text-white/80">
                Im Erstcheck sehen wir uns 3 bis 10 Ihrer Einfuhrbelege an: Warennummer, Zollwert und Präferenz. Sie
                erfahren, was uns auffällt. Ob daraus etwas folgt, beurteilt ein zugelassener Berater.
              </p>
            </div>
            <Link className="knopf knopf-hell" href="/#erstcheck">
              Kostenlosen Erstcheck starten
            </Link>
          </div>
        </section>

        <section className="wrap abschnitt">
          <h2 className="h-abschnitt">Fragen und Antworten</h2>
          <div className="mt-8 max-w-[52rem]">
            {fragen.map((x) => (
              <details key={x.f} className="frage">
                <summary>{x.f}</summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
          <p className="lauftext mt-6 text-[0.95rem]">
            Mehr dazu: <Link href="/wissen/zolltarifnummer-ermitteln" className="verweis">Zolltarifnummer ermitteln</Link>
            ,{" "}
            <Link href="/wissen/verbindliche-zolltarifauskunft" className="verweis">
              verbindliche Zolltarifauskunft
            </Link>{" "}
            und{" "}
            <a href={quellen.ezt[1]} className="verweis" rel="noopener">
              Elektronischer Zolltarif (EZT-online)
            </a>
            .
          </p>
        </section>

        <section id="quellen" className="border-t border-petrol-line bg-white scroll-mt-24">
          <div className="wrap py-12">
            <h2 className="h-klein">Quellen und Stand der Daten</h2>
            <ul className="mt-4 max-w-[52rem] space-y-2 text-[0.95rem] text-ink-soft">
              <li>
                <a href={daten.gegenueberstellung.url} className="verweis" rel="noopener">
                  {daten.gegenueberstellung.titel}
                </a>
                . Statistisches Bundesamt (Destatis), 2026. Stand: {daten.gegenueberstellung.stand}.
              </li>
              <li>
                <a href={daten.verzeichnis.url} className="verweis" rel="noopener">
                  {daten.verzeichnis.titel}
                </a>
                . Statistisches Bundesamt (Destatis), 2026. Stand: {daten.verzeichnis.stand}.
              </li>
              <li>
                Übersicht bei Destatis:{" "}
                <a href={quellen.wa2027[1]} className="verweis" rel="noopener">
                  Warenverzeichnis für die Außenhandelsstatistik 2027
                </a>
                .
              </li>
            </ul>
            <p className="mt-4 max-w-[52rem] text-[0.95rem] text-ink-soft">
              Abgerufen am {daten.abgerufen}. Die Daten sind hier in veränderter Form dargestellt (eigene Darstellung):
              Wir haben beide Listen zu einer Abfrage zusammengeführt. Ändert Destatis das Verzeichnis nach diesem
              Stand, zeigt der Check das erst nach einer Aktualisierung.
            </p>
            <p className="mt-4 max-w-[52rem] text-[0.95rem] text-ink-soft">
              Stand dieser Seite: {stand}. Die Seite informiert allgemein und ersetzt keine Beratung im Einzelfall.
              ZollMetrics leistet keine Rechts-, Steuer- oder Zollberatung. Maßgeblich für die Einfuhr ist der
              Zolltarif in der jeweils geltenden Fassung.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  )
}

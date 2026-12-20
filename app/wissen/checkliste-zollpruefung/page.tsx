import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ChecklisteForm } from "@/components/site/checkliste-form"
import { wissenMeta } from "@/lib/wissen"

const pfad = "/wissen/checkliste-zollpruefung"

export const metadata = wissenMeta(
  pfad,
  "Checkliste Zollprüfung als PDF: Unterlagen und Fristen",
  "Kostenlose Checkliste zur Zollprüfung: welche Unterlagen je Sendung, Kunde und Artikel bereitliegen sollten und welche Fristen laufen. Zwei Seiten als PDF per E-Mail."
)

const inhalt = [
  ["Nach der Prüfungsanordnung", "Was in den ersten Tagen zu erledigen ist."],
  ["Je Sendung", "Acht Belege, die zu jedem Einfuhrvorgang gehören."],
  ["Je Kunde, Lieferant und Artikel", "Vollmacht, Verträge, Warenbeschreibung, Begründung der Warennummer."],
  ["Im Betrieb", "Arbeitsanweisung, Bewilligungen, Artikelstamm, Schulungen."],
  ["Vier Fristen", "Nacherhebung, Aufbewahrung, Zahlung und Einspruch auf einen Blick."],
]

export default function Seite() {
  return (
    <>
      <Header />
      <main>
        <section className="wrap grid items-start gap-x-16 gap-y-12 pt-10 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:pt-14 lg:pb-24">
          <div>
            <nav aria-label="Sie sind hier" className="text-[0.92rem] text-ink-soft">
              <Link href="/wissen" className="verweis">Wissen</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span>Checkliste Zollprüfung</span>
            </nav>
            <h1 className="h-seite mt-6">Checkliste Zollprüfung</h1>
            <p className="lauftext mt-6 text-[1.15rem]">
              Der Zoll kündigt eine Prüfung an, und Sie wissen nicht, was er sehen will? Die Checkliste zeigt auf zwei
              Seiten, welche Unterlagen bereitliegen sollten und welche Belege Sie uns schicken können, damit wir sie
              vorher durchsehen.
            </p>

            <div className="beleg mt-9 p-5 sm:p-7">
              <h2 className="h-klein">Kostenlos als PDF per E-Mail</h2>
              <div className="mt-4">
                <ChecklisteForm quelle="seite" />
              </div>
            </div>
          </div>

          <figure className="lg:pt-10">
            <img
              src="/bilder/checkliste-zollpruefung-seite-1.webp"
              alt="Erste Seite der Checkliste Zollprüfung: Abschnitte Prüfungsanordnung, Belege je Sendung, je Kunde und je Artikel, jeweils mit Kästchen zum Abhaken."
              width={909}
              height={1287}
              className="w-full border border-petrol-line bg-white shadow-[0_18px_40px_-18px_rgba(11,25,44,0.35)]"
            />
            <figcaption className="mt-3 text-[0.9rem] text-ink-soft">Seite 1 von 2, zum Ausdrucken und Abhaken.</figcaption>
          </figure>
        </section>

        <section className="border-y border-petrol-line bg-white">
          <div className="wrap abschnitt grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 className="h-abschnitt">Was drinsteht</h2>
            <dl className="border-b border-petrol-line">
              {inhalt.map(([name, text]) => (
                <div key={name} className="grid gap-x-8 gap-y-1 border-t border-petrol-line py-4 sm:grid-cols-[15rem_1fr]">
                  <dt className="font-bold" style={{ fontStretch: "88%" }}>{name}</dt>
                  <dd className="text-ink-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap abschnitt grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-abschnitt">Lieber gleich prüfen lassen?</h2>
            <p className="lauftext mt-5">
              Im Erstcheck legen wir 3 bis 10 Ihrer Belege nebeneinander und zeigen Ihnen, was auffällt. Kostenlos und
              ohne Vertrag.
            </p>
            <Link href="/#erstcheck" className="knopf knopf-haupt mt-7">Erstcheck starten</Link>
          </div>
          <div>
            <h3 className="text-[1.6rem]">Zum Nachlesen</h3>
            <ul className="mt-4 border-b border-petrol-line">
              <li className="border-t border-petrol-line py-4">
                <Link href="/wissen/zollpruefung-ablauf" className="verweis">Zollprüfung: Ablauf und Vorbereitung</Link>
              </li>
              <li className="border-t border-petrol-line py-4">
                <Link href="/wissen/nacherhebung-zoll" className="verweis">Nacherhebung vom Zoll: was jetzt zu tun ist</Link>
              </li>
            </ul>
            <p className="mt-6 text-[0.9rem] text-ink-soft">
              Die Checkliste informiert allgemein und ersetzt keine Beratung im Einzelfall. ZollMetrics leistet keine
              Rechts-, Steuer- oder Zollberatung.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

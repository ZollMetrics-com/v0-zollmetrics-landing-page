import Link from "next/link"
import { Header } from "./header"
import { Footer } from "./footer"
import { site } from "@/lib/site"

// Die Wissensseiten in einer Liste. Daraus entstehen Übersicht, Querverweise und Sitemap.
export const wissensseiten = [
  {
    href: "/wissen/haftung-spediteur-zollanmeldung",
    titel: "Haftung des Spediteurs bei der Zollanmeldung",
    kurz: "Direkte oder indirekte Vertretung: wer die Abgaben schuldet und wie lange der Zoll nacherheben kann.",
  },
  {
    href: "/wissen/zollvollmacht",
    titel: "Zollvollmacht: was drinstehen muss",
    kurz: "Warum die Vollmacht über die Haftung entscheidet, was hineingehört und wie sie abgelegt wird.",
  },
  {
    href: "/wissen/falsche-zolltarifnummer",
    titel: "Falsche Zolltarifnummer: Folgen und Korrektur",
    kurz: "Was passiert, wenn die Warennummer nicht stimmt, welche Fristen laufen und wie sich der Fehler beheben lässt.",
  },
  {
    href: "/wissen/verbindliche-zolltarifauskunft",
    titel: "Verbindliche Zolltarifauskunft (vZTA) beantragen",
    kurz: "Wie Sie die Warennummer vom Zoll verbindlich festlegen lassen, wie lange das dauert und was es bringt.",
  },
  {
    href: "/wissen/nacherhebung-zoll",
    titel: "Nacherhebung vom Zoll: was jetzt zu tun ist",
    kurz: "Anhörung, Bescheid, zehn Tage Zahlungsfrist, ein Monat für den Einspruch. Die Reihenfolge, auf die es ankommt.",
  },
  {
    href: "/wissen/zollpruefung-ablauf",
    titel: "Zollprüfung: Ablauf und Vorbereitung",
    kurz: "Von der Prüfungsanordnung bis zum Bericht: was geprüft wird, welche Unterlagen bereitliegen müssen.",
  },
  {
    href: "/wissen/zoll-erstattung-beantragen",
    titel: "Zu viel gezahlten Zoll zurückfordern",
    kurz: "Vier Gründe für eine Erstattung, die Fristen dazu und was ein Antrag enthalten muss.",
  },
]

export const STAND = "Dezember 2026"

type Props = {
  pfad: string
  titel: string
  einleitung: string
  kurz: string[]
  children: React.ReactNode
}

export function Wissensseite({ pfad, titel, einleitung, kurz, children }: Props) {
  const andere = wissensseiten.filter((w) => w.href !== pfad).slice(0, 4)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: titel,
    description: einleitung,
    inLanguage: "de",
    mainEntityOfPage: `${site.url}${pfad}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  }

  return (
    <>
      <Header />
      <main>
        <div className="wrap pt-10 pb-16 lg:pt-14 lg:pb-24">
          <nav aria-label="Sie sind hier" className="text-[0.92rem] text-ink-soft">
            <Link href="/wissen" className="verweis">Wissen</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span>{titel}</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <h1 className="h-abschnitt" style={{ fontSize: "clamp(2.2rem, 4.8vw, 3.5rem)" }}>{titel}</h1>
            <p className="lauftext mt-6 text-[1.15rem]">{einleitung}</p>
          </div>

          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,43rem)_1fr]">
            <div className="min-w-0">
              <div className="beleg max-w-[43rem]">
                <p className="border-b border-petrol-line bg-petrol-tint px-4 py-3 font-bold sm:px-6" style={{ fontStretch: "86%" }}>
                  Kurz gesagt
                </p>
                <ul>
                  {kurz.map((k, i) => (
                    <li key={i} className={`px-4 py-3.5 sm:px-6 ${i > 0 ? "border-t border-petrol-line" : ""}`}>{k}</li>
                  ))}
                </ul>
              </div>

              <article className="artikel">{children}</article>

              <p className="mt-12 max-w-[43rem] border-t border-petrol-line pt-5 text-[0.92rem] text-ink-soft">
                Stand: {STAND}. Dieser Text informiert allgemein über die Rechtslage und ersetzt keine Beratung im
                Einzelfall. ZollMetrics leistet keine Rechts-, Steuer- oder Zollberatung. Ob und wie in Ihrem Fall zu
                handeln ist, beurteilt ein Steuerberater, Rechtsanwalt oder ein dafür zugelassener Zolldienstleister.
              </p>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="border-t-[3px] border-petrol pt-4">
                <p className="h-klein font-bold" style={{ fontStretch: "86%" }}>Stimmen Ihre Anmeldungen?</p>
                <p className="mt-3 text-[0.97rem] text-ink-soft">
                  Wir gleichen Zollanmeldung, Rechnung und Packliste miteinander ab und zeigen Ihnen, was auffällt.
                  Der Erstcheck mit bis zu 10 Belegen kostet nichts.
                </p>
                <Link href="/#erstcheck" className="knopf knopf-haupt mt-5">Erstcheck starten</Link>
                <p className="mt-4 text-[0.95rem] text-ink-soft">
                  Oder anrufen:{" "}
                  <a href={`tel:${site.phoneHref}`} className="verweis whitespace-nowrap">{site.phoneDisplay}</a>
                </p>
              </div>
              <div className="mt-10 border-t border-petrol-line pt-4">
                <p className="font-bold" style={{ fontStretch: "88%" }}>Weiterlesen</p>
                <ul className="mt-2 text-[0.97rem]">
                  <li className="py-2"><Link href="/speditionen" className="verweis">Zoll-Audit für Speditionen</Link></li>
                  {andere.map((w) => (
                    <li key={w.href} className="border-t border-petrol-line py-2">
                      <Link href={w.href} className="verweis">{w.titel}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}

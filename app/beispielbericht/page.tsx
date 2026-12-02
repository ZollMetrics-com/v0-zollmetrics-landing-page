import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { befunde, BefundZeile, BerichtKopf, BeispielHinweis } from "@/components/site/bericht"

export const metadata: Metadata = {
  title: "Beispielbericht: So sieht das Ergebnis eines Erstchecks aus",
  description:
    "Ein Beispielbericht mit erfundenen Daten: geprüfte Belege, Befunde mit Begründung und Rechnung, offene Fragen und der nächste Schritt.",
  alternates: { canonical: "/beispielbericht" },
}

export default function Beispielbericht() {
  return (
    <>
      <Header />
      <main className="wrap pt-12 pb-20 lg:pt-16 lg:pb-28">
        <div className="max-w-3xl">
          <h1 className="h-abschnitt" style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)" }}>
            So sieht das Ergebnis eines Erstchecks aus
          </h1>
          <p className="lauftext mt-6 text-[1.15rem]">
            Dieser Bericht ist ein Beispiel mit erfundenen Daten. Er zeigt, was Sie nach dem Erstcheck von uns
            bekommen: was wir geprüft haben, was aufgefallen ist, worauf wir das stützen und was offen bleibt.
          </p>
        </div>

        <div className="beleg mt-12 max-w-4xl">
          <BeispielHinweis />
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-4 py-5 sm:px-6">
            <h2 className="text-[1.7rem]">Ergebnis des Erstchecks</h2>
            <span className="ampel ampel-rot">Prüffall erkennbar</span>
          </div>
          <BerichtKopf />

          <div className="border-t border-petrol-line px-4 py-5 sm:px-6">
            <span className="feldname">Zusammenfassung</span>
            <p className="mt-1 max-w-2xl">
              In acht Belegen haben wir drei Auffälligkeiten gefunden. Eine davon ist ein Prüffall, bei zweien fehlen
              uns Unterlagen für eine Aussage. Die Abrechnungen des Spediteurs sind unauffällig.
            </p>
          </div>

          {befunde.map((b) => (
            <BefundZeile key={b.nr} b={b} />
          ))}

          <div className="border-t border-petrol-line bg-petrol-tint px-4 py-5 sm:px-6">
            <span className="feldname">In Zahlen, nur für die acht geprüften Belege</span>
            <dl className="mt-2 grid max-w-2xl gap-y-2 text-[0.97rem] sm:grid-cols-[1fr_auto] sm:gap-x-10">
              <dt>Möglicherweise zu viel gezahlt, je nach Einreihung (Befund 1)</dt>
              <dd className="feldwert sm:text-right">1.338,81 €</dd>
              <dt>Möglich bei nachgereichtem Ursprungsnachweis (Befund 2)</dt>
              <dd className="feldwert sm:text-right">540,60 €</dd>
              <dt>Fracht im Zollwert (Befund 3)</dt>
              <dd className="feldwert sm:text-right">noch nicht bezifferbar</dd>
              <dt>Mögliche Nachzahlung, je nach Einreihung (Befund 1)</dt>
              <dd className="feldwert sm:text-right">504,90 €</dd>
            </dl>
            <p className="mt-4 max-w-2xl text-[0.93rem] text-ink-soft">
              Eine Hochrechnung auf drei Jahre steht hier bewusst nicht. Aus acht Belegen lässt sie sich nicht
              seriös ableiten.
            </p>
          </div>

          <div className="border-t border-petrol-line px-4 py-5 sm:px-6">
            <span className="feldname">Nächster Schritt</span>
            <p className="mt-1 max-w-2xl">
              Wir empfehlen eine Vollanalyse aller Bescheide zu Artikel K-2210 und zum Lieferanten in Südkorea, soweit
              die Frist noch läuft. Die Fälle bereiten wir so auf, dass Ihr Berater die Einreihung und den
              Ursprungsnachweis beurteilen kann.
            </p>
          </div>

          <p className="border-t border-petrol-line px-4 py-4 text-[0.85rem] text-ink-soft sm:px-6">
            Der Bericht ist eine datenbasierte Auswertung und keine Rechts-, Steuer- oder Zollberatung. Alle Angaben
            in diesem Beispiel sind erfunden. Warennummern und Zollsätze dienen nur der Veranschaulichung.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link href="/#erstcheck" className="knopf knopf-haupt">
            Erstcheck starten
          </Link>
          <Link href="/#ablauf" className="verweis">
            Ablauf und Kosten ansehen
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}

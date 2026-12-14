import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { wissensseiten } from "@/components/site/wissen"

export const metadata: Metadata = {
  title: "Wissen: Zollanmeldung, Haftung und Warennummern verständlich erklärt",
  description:
    "Kurze, verständliche Erklärungen für Speditionen und Importeure: Haftung bei der Zollanmeldung, falsche Zolltarifnummern, Fristen für Nacherhebung und Erstattung.",
  alternates: { canonical: "/wissen" },
}

export default function Wissen() {
  return (
    <>
      <Header />
      <main className="wrap pt-12 pb-20 lg:pt-16 lg:pb-28">
        <div className="max-w-3xl">
          <h1 className="h-abschnitt" style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)" }}>Wissen</h1>
          <p className="lauftext mt-6 text-[1.15rem]">
            Was bei der Zollanmeldung schiefgehen kann, wer dafür einsteht und welche Fristen laufen. Kurz erklärt,
            mit den Vorschriften zum Nachlesen.
          </p>
        </div>
        <ul className="mt-12 max-w-3xl border-b border-petrol-line">
          {wissensseiten.map((w) => (
            <li key={w.href} className="border-t border-petrol-line py-6">
              <h2 className="h-klein">
                <Link href={w.href} className="hover:text-petrol hover:underline">{w.titel}</Link>
              </h2>
              <p className="mt-2 text-ink-soft">{w.kurz}</p>
              <Link href={w.href} className="verweis mt-3 inline-block">Lesen</Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl text-ink-soft">
          Sie führen eine Spedition mit Zollabfertigung?{" "}
          <Link href="/speditionen" className="verweis">So prüfen wir Ihre Anmeldungen.</Link>
        </p>
      </main>
      <Footer />
    </>
  )
}

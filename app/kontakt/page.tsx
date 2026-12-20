import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { KontaktForm } from "@/components/site/kontakt-form"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Schreiben Sie ZollMetrics über das Kontaktformular, per E-Mail oder rufen Sie an. Wir antworten in der Regel innerhalb von zwei Werktagen.",
  alternates: { canonical: "/kontakt" },
}

export default function Kontakt() {
  return (
    <>
      <Header />
      <main className="wrap grid gap-x-16 gap-y-12 pt-12 pb-20 lg:grid-cols-[0.8fr_1.2fr] lg:pt-16 lg:pb-28">
        <div>
          <h1 className="h-abschnitt" style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)" }}>Kontakt</h1>
          <p className="lauftext mt-6 text-[1.15rem]">
            Sie haben eine Frage, bevor Sie Belege schicken? Schreiben Sie uns. Wir antworten in der Regel innerhalb
            von zwei Werktagen.
          </p>

          <dl className="mt-9 border-b border-petrol-line">
            <div className="border-t border-petrol-line py-4">
              <dt className="feldname text-[0.82rem]">Telefon</dt>
              <dd className="mt-1">
                <a href={`tel:${site.phoneHref}`} className="verweis">{site.phoneDisplay}</a>
              </dd>
            </div>
            <div className="border-t border-petrol-line py-4">
              <dt className="feldname text-[0.82rem]">E-Mail</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="verweis">{site.email}</a>
              </dd>
            </div>
            <div className="border-t border-petrol-line py-4">
              <dt className="feldname text-[0.82rem]">Anschrift</dt>
              <dd className="mt-1">
                {site.name}
                {site.address.map((zeile) => (
                  <span key={zeile}>
                    <br />
                    {zeile}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <p className="mt-7 text-[0.97rem] text-ink-soft">
            Sie wollen gleich Belege prüfen lassen? Dann ist der{" "}
            <Link href="/#erstcheck" className="verweis">Erstcheck</Link> der schnellere Weg. Bitte schicken Sie uns
            Belege nicht als Anhang per E-Mail.
          </p>
        </div>

        <KontaktForm />
      </main>
      <Footer />
    </>
  )
}

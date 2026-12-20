import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ChecklisteForm } from "@/components/site/checkliste-form"
import { wissenMeta } from "@/lib/wissen"

const pfad = "/wissen/checkliste-zollpruefung"

export const metadata = wissenMeta(
  pfad,
  "Checkliste Zollprüfung als PDF",
  "Kostenlose Checkliste zur Zollprüfung, zwei Seiten als PDF. Tragen Sie Ihre E-Mail-Adresse ein, wir schicken sie Ihnen zu."
)

// Die Seite reißt die Checkliste nur an. Ihr Inhalt steht bewusst nicht hier, sondern in der PDF.
export default function Seite() {
  return (
    <>
      <Header />
      <main className="wrap grid items-start gap-x-16 gap-y-10 pt-10 pb-20 lg:grid-cols-2 lg:pt-14 lg:pb-28">
        <div>
          <nav aria-label="Sie sind hier" className="text-[0.92rem] text-ink-soft">
            <Link href="/wissen" className="verweis">Wissen</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span>Checkliste Zollprüfung</span>
          </nav>
          <h1 className="h-seite mt-6">Checkliste Zollprüfung</h1>
          <p className="lauftext mt-6 text-[1.15rem]">
            Der Zoll kündigt eine Prüfung an, und Sie wissen nicht, was er sehen will? Unsere Checkliste hilft Ihnen
            bei der Vorbereitung. Zwei Seiten als PDF, kostenlos per E-Mail.
          </p>
          <p className="mt-8 text-[0.9rem] text-ink-soft">
            Die Checkliste informiert allgemein und ersetzt keine Beratung im Einzelfall. ZollMetrics leistet keine
            Rechts-, Steuer- oder Zollberatung.
          </p>
        </div>

        <div className="beleg p-5 sm:p-8 lg:mt-12">
          <h2 className="h-klein">Checkliste per E-Mail erhalten</h2>
          <div className="mt-4">
            <ChecklisteForm quelle="seite" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

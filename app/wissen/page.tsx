import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Zollvergleich } from "@/components/site/zollvergleich"
import { site } from "@/lib/site"
import { themen, wissenMeta, wissensseiten } from "@/lib/wissen"

export const metadata = wissenMeta(
  "/wissen",
  "Zollwissen für Importeure und Speditionen",
  "Einfuhrbelege prüfen, Zolltarifnummern ermitteln und Abweichungen klären. Mit Rechenbeispielen, Checklisten und einem Vergleich für Zollsätze."
)

const gruppen = Object.entries(themen).map(([id, titel], i) => ({
  id,
  titel,
  nr: String(i + 1).padStart(2, "0"),
  eintraege: wissensseiten.filter((w) => w.thema === id),
}))

export default function Wissen() {
  const index = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Zollwissen",
    url: site.url + "/wissen",
    inLanguage: "de",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: gruppen
        .flatMap((g) => g.eintraege)
        .map((w, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: w.titel,
          url: site.url + w.href,
        })),
    },
  }

  return (
    <>
      <Header />
      <main className="wissen">
        <section className="wrap grid items-center gap-10 pt-12 pb-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="h-seite">Zollwissen für Ihre Einfuhren</h1>
            <p className="lauftext mt-6 text-[1.15rem]">
              Dieselbe Ware, zwei verschiedene Zollsätze. Wo fängt man an? Hier lesen Sie, welche Zeilen Sie in Ihren
              Belegen vergleichen können und wann sich ein zweiter Blick lohnt.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link className="knopf knopf-haupt" href="/wissen/zollanmeldung-einfuhr">
                Erste Sendung prüfen
              </Link>
              <Link className="verweis" href="/wissen/zolloptimierung">
                Zum Rechenbeispiel
              </Link>
            </div>
          </div>
          <Zollvergleich />
        </section>

        <div className="border-y border-petrol-line bg-white">
          <div className="wrap grid gap-12 py-14 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-20 lg:py-20">
            <nav
              aria-label="Themen im Überblick"
              className="self-start border-t-[3px] border-petrol lg:sticky lg:top-28"
            >
              <h2 className="h-klein py-4">Alle Themen</h2>
              {gruppen.map((g) => (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  className="flex gap-4 border-t border-petrol-line py-3 text-base font-semibold hover:text-petrol hover:underline"
                >
                  <span className="feldwert pt-0.5 text-petrol">{g.nr}</span>
                  {g.titel}
                </a>
              ))}
            </nav>
            <div className="min-w-0 space-y-16">
              {gruppen.map((g) => (
                <section key={g.id} id={g.id}>
                  <h2 className="h-abschnitt mb-6 flex items-baseline gap-4">
                    <span className="feldwert text-petrol">{g.nr}</span>
                    {g.titel}
                  </h2>
                  <ul className="border-b border-petrol-line">
                    {g.eintraege.map((w) => (
                      <li key={w.href} className="border-t border-petrol-line">
                        <Link className="group grid grid-cols-[1fr_auto] gap-3 py-5" href={w.href}>
                          <div>
                            <h3 className="h-klein group-hover:text-petrol group-hover:underline">{w.titel}</h3>
                            <p className="mt-2 text-base text-ink-soft">{w.kurz}</p>
                          </div>
                          <span className="text-xl leading-6 text-petrol" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
        <section className="wrap flex flex-wrap items-center justify-between gap-8 py-16">
          <div>
            <h2 className="h-abschnitt">Was fällt in Ihren Belegen auf?</h2>
            <p className="lauftext mt-4">Für einen kostenlosen Erstcheck genügen 3 bis 10 Belege.</p>
            <Link href="/speditionen" className="verweis mt-3 inline-block">
              Zur Prüfung für Speditionen
            </Link>
          </div>
          <Link className="knopf knopf-haupt" href="/#erstcheck">
            Erstcheck starten
          </Link>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(index) }} />
    </>
  )
}

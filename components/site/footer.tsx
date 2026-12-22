import Link from "next/link"
import { Logo } from "./logo"
import { site } from "@/lib/site"

export function Footer() {
  return (
    <footer className="bg-petrol-deep text-white">
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo hell />
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-white/75">
            ZollMetrics wertet Importbelege datenbasiert aus und bereitet Prüffälle auf. Das ist keine Rechts- oder
            Steuerberatung im Sinne des Steuerberatungsgesetzes oder des Rechtsdienstleistungsgesetzes. Anträge beim
            Zoll stellt ein dafür zugelassener Berater, den Sie selbst beauftragen.
          </p>
        </div>

        <nav aria-label="Seiten" className="flex flex-col gap-2.5 text-[0.98rem]">
          <Link href="/#pruefung" className="hover:underline">Was wir prüfen</Link>
          <Link href="/#ablauf" className="hover:underline">Ablauf und Kosten</Link>
          <Link href="/beispielbericht" className="hover:underline">Beispielbericht</Link>
          <Link href="/speditionen" className="hover:underline">Für Speditionen</Link>
          <Link href="/wissen" className="hover:underline">Wissen</Link>
          <Link href="/wissen/checkliste-zollpruefung" className="hover:underline">Checkliste Zollprüfung</Link>
          <Link href="/warennummern-check-2027" className="hover:underline">Warennummern-Check 2027</Link>
          <Link href="/#ueber-uns" className="hover:underline">Über uns</Link>
          <Link href="/kontakt" className="hover:underline">Kontakt</Link>
          <Link href="/#erstcheck" className="hover:underline">Erstcheck starten</Link>
        </nav>

        <div className="flex flex-col gap-2.5 text-[0.98rem]">
          <a href={`tel:${site.phoneHref}`} className="font-semibold hover:underline">
            {site.phoneDisplay}
          </a>
          {site.email && (
            <a href={`mailto:${site.email}`} className="hover:underline">
              {site.email}
            </a>
          )}
          <Link href="/impressum" className="mt-3 hover:underline">Impressum</Link>
          <Link href="/datenschutz" className="hover:underline">Datenschutz</Link>
          <Link href="/agb" className="hover:underline">AGB</Link>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap py-5 text-sm text-white/60">© 2026 ZollMetrics</div>
      </div>
    </footer>
  )
}

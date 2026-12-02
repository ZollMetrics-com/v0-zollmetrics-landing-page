import type { Metadata } from "next"
import { Rechtsseite } from "@/components/site/rechtsseite"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
}

export default function Impressum() {
  return (
    <Rechtsseite titel="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        <strong>ZollMetrics</strong>
        <br />
        Gesellschaft bürgerlichen Rechts
        {site.address.map((zeile) => (
          <span key={zeile}>
            <br />
            {zeile}
          </span>
        ))}
      </p>

      <h2>Gesellschafter</h2>
      <p>
        {site.partners.map((name, i) => (
          <span key={name}>
            {i > 0 && <br />}
            {name}
          </span>
        ))}
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>
        {site.email && (
          <>
            <br />
            E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
          </>
        )}
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>{site.responsible}</p>

      <h2>Hinweis zur Leistung</h2>
      <p>
        ZollMetrics wertet Importbelege datenbasiert aus und bereitet Prüffälle auf. ZollMetrics leistet keine Rechts-,
        Steuer- oder Zollberatung im Sinne des Steuerberatungsgesetzes oder des Rechtsdienstleistungsgesetzes, stellt
        keine Anträge bei Zollbehörden und vertritt niemanden gegenüber Zollbehörden.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Die Inhalte dieser Seiten haben wir mit Sorgfalt erstellt. Für ihre Richtigkeit, Vollständigkeit und Aktualität
        übernehmen wir keine Gewähr. Als Diensteanbieter sind wir nach § 7 Abs. 1 DDG für eigene Inhalte auf diesen
        Seiten nach den allgemeinen Gesetzen verantwortlich.
      </p>
    </Rechtsseite>
  )
}

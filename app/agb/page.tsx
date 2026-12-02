import type { Metadata } from "next"
import { Rechtsseite } from "@/components/site/rechtsseite"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Allgemeine Geschäftsbedingungen",
  alternates: { canonical: "/agb" },
}

export default function AGB() {
  return (
    <Rechtsseite titel="Allgemeine Geschäftsbedingungen">
      <h2>§ 1 Geltungsbereich</h2>
      <p>
        Diese Allgemeinen Geschäftsbedingungen gelten für alle Leistungen von ZollMetrics gegenüber Unternehmen, soweit
        nicht ausdrücklich etwas anderes vereinbart ist.
      </p>

      <h2>§ 2 Leistung</h2>
      <p>
        ZollMetrics wertet Importbelege des Kunden datenbasiert auf Auffälligkeiten aus und bereitet Prüffälle auf.
        Der Umfang ergibt sich aus dem jeweiligen Angebot oder der individuellen Vereinbarung.
      </p>
      <p>
        ZollMetrics leistet keine Rechts-, Steuer- oder Zollberatung, stellt keine Anträge bei Zollbehörden und
        vertritt den Kunden nicht gegenüber Zollbehörden. Ob und wie ein Erstattungsantrag gestellt wird, entscheidet
        der Kunde mit einem dafür zugelassenen Berater, den er selbst beauftragt. Eine Erstattung sagt ZollMetrics
        nicht zu.
      </p>

      <h2>§ 3 Vergütung</h2>
      <p>
        Der Erstcheck ist kostenlos. Die Vergütung für weitergehende Leistungen wird vor deren Beginn individuell in
        Textform vereinbart. Ist eine erfolgsabhängige Vergütung vereinbart, wird sie nur fällig, wenn der Kunde
        tatsächlich eine Erstattung oder Gutschrift von der Zollbehörde erhält. Das Honorar eines vom Kunden
        beauftragten Beraters ist nicht Teil der Vergütung von ZollMetrics.
      </p>

      <h2>§ 4 Datenschutz und Vertraulichkeit</h2>
      <p>
        ZollMetrics behandelt alle vom Kunden übermittelten Daten und Unterlagen vertraulich und verwendet sie nur, um
        die vereinbarte Leistung zu erbringen. Näheres regelt die Datenschutzerklärung.
      </p>

      <h2>§ 5 Haftung</h2>
      <p>
        ZollMetrics haftet nur für Schäden, die auf vorsätzlichem oder grob fahrlässigem Verhalten beruhen. Die Haftung
        für leichte Fahrlässigkeit ist ausgeschlossen, soweit das gesetzlich zulässig ist.
      </p>

      <h2>§ 6 Anwendbares Recht und Gerichtsstand</h2>
      <p>Es gilt deutsches Recht. Gerichtsstand ist, soweit gesetzlich zulässig, Nürnberg.</p>

      <h2>§ 7 Änderungen</h2>
      <p>
        ZollMetrics kann diese Bedingungen mit Wirkung für die Zukunft ändern. Über wesentliche Änderungen werden
        Kunden rechtzeitig informiert.
      </p>

      <p>Stand: {site.legalUpdated}</p>
    </Rechtsseite>
  )
}

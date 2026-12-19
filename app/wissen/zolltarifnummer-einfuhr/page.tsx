import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zolltarifnummer-einfuhr"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Der Lieferant nennt sechs Stellen. Im Warenstamm stehen acht. Auf der Einfuhranmeldung finden Sie elf. Alle drei Angaben können zur selben Ware gehören. Entscheidend ist, bis zu welcher Stelle die Nummern übereinstimmen."
      kurz={[
        "Der HS-Code umfasst sechs Stellen, die Kombinierte Nomenklatur der EU acht.",
        "Der TARIC unterteilt weiter. Für die reguläre deutsche Einfuhranmeldung prüfen Sie die elfstellige Codenummer im EZT.",
        "Übernehmen Sie fehlende Stellen erst nach Prüfung der Unterteilungen zum jeweiligen Stichtag.",
      ]}
      quellen={[quellen.hs, quellen.taric, quellen.ezt, quellen.atlas]}
    >
      <h2>Welche Stelle steht wofür?</h2>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Aufbau der Codenummer für die deutsche Einfuhr</caption>
          <thead>
            <tr>
              <th scope="col">Stellen</th>
              <th scope="col">Bedeutung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1 bis 6</th>
              <td>Harmonisiertes System (HS). Diese Ebene findet sich häufig auf der Lieferantenrechnung.</td>
            </tr>
            <tr>
              <th scope="row">1 bis 8</th>
              <td>Kombinierte Nomenklatur (KN). Die EU ergänzt zwei Stellen.</td>
            </tr>
            <tr>
              <th scope="row">1 bis 10</th>
              <td>TARIC. Die zusätzlichen Stellen bilden weitere Unterteilungen der EU ab.</td>
            </tr>
            <tr>
              <th scope="row">1 bis 11</th>
              <td>Deutsche Codenummer mit einer weiteren Stelle für nationale Zwecke.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ein Lieferant außerhalb der EU kann ebenfalls eine zehnstellige Nummer angeben. Die letzten vier Stellen können
        zu seinem nationalen Zolltarif gehören. Vergleichen Sie deshalb zuerst die sechs HS-Stellen und prüfen Sie die
        europäische Unterteilung separat.
      </p>
      <h2>Wie finden Sie die vollständige Nummer?</h2>
      <ol>
        <li>
          Öffnen Sie den elektronischen Zolltarif EZT-online und wählen Sie die Einfuhr und den relevanten Stichtag.
        </li>
        <li>
          Steigen Sie mit dem bekannten Teil der Nummer ein. Lesen Sie die übergeordneten Warenbeschreibungen mit.
        </li>
        <li>
          Folgen Sie den Unterteilungen anhand der tatsächlichen Ware bis zur passenden Endlinie. Prüfen Sie beim
          Ursprungsland die angezeigten Maßnahmen und Hinweise.
        </li>
      </ol>
      <p className="randnotiz">
        Die Endung „000“ hinter eine achtstellige Nummer zu setzen, überspringt genau die Auswahl, die für Ihre Einfuhr
        entscheidend sein kann.
      </p>
      <h2>Was tun, wenn schon die ersten Stellen abweichen?</h2>
      <p>
        Prüfen Sie, ob Rechnung und Anmeldung dieselbe Ausführung und denselben Lieferumfang beschreiben. Bei einem
        anderen Funktionsumfang kann bereits der Einstieg in den Tarif abweichen. Gehen Sie dann die{" "}
        <Link href="/wissen/zolltarifnummer-ermitteln">Einreihung anhand des Datenblatts</Link> neu durch. Archivieren
        Sie die Nummer als Text, damit führende Nullen beim Tabellenexport erhalten bleiben.
      </p>
    </Ratgeber>
  )
}

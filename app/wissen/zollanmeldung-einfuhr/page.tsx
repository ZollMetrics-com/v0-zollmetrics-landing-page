import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zollanmeldung-einfuhr"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Die Handelsrechnung hat acht Zeilen, die Zollanmeldung nur drei Positionen. Wie finden Sie eine einzelne Ware wieder? Beginnen Sie mit den Bezügen zwischen den Dokumenten, bevor Sie Beträge vergleichen."
      kurz={[
        "Nehmen Sie zu einer Sendung die Einfuhranmeldung mit Positionsdaten, den Bescheid, die Rechnung und die Packliste.",
        "Ordnen Sie Rechnungszeilen den Anmeldepositionen zu. Die laufenden Nummern können voneinander abweichen.",
        "Prüfen Sie erst die Ware, dann die Werte und zuletzt die abgerechneten Abgaben.",
      ]}
      quellen={[quellen.atlas, quellen.ezt]}
    >
      <h2>Was brauchen Sie aus ATLAS?</h2>
      <p>
        Wenn eine Spedition für Sie anmeldet, bitten Sie zur konkreten Registriernummer um die übermittelten
        Positionsdaten und den zugehörigen Einfuhrabgabenbescheid. Eine Abrechnung über die ausgelegten Beträge enthält
        häufig zu wenig Einzelheiten. Legen Sie auch etwaige spätere Änderungen dazu.
      </p>
      <h2>Welche Rechnung gehört zu welcher Position?</h2>
      <p>
        Im fiktiven Beispiel hat die Spedition zwei Rechnungszeilen für denselben Artikel zusammengefasst. Die dritte
        Zeile gehört zu einer anderen Ware. Alle Preise sind in Euro angegeben.
      </p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Zuordnung einer Rechnung zu zwei Anmeldepositionen</caption>
          <thead>
            <tr>
              <th scope="col">Rechnung</th>
              <th scope="col">Artikel und Preis</th>
              <th scope="col">Anmeldung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Zeile 1</th>
              <td>V-7 · 600 €</td>
              <td>Position 1</td>
            </tr>
            <tr>
              <th scope="row">Zeile 2</th>
              <td>V-7 · 400 €</td>
              <td>Position 1</td>
            </tr>
            <tr>
              <th scope="row">Zeile 3</th>
              <td>S-3 · 300 €</td>
              <td>Position 2</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Der Warenpreis der ersten Position beträgt somit 1.000 €. Steht dort ein Zollwert von 1.060 €, suchen Sie die
        Berechnung für die zusätzlichen 60 €. Eine anteilige Fracht kann die Differenz erklären. Prüfen Sie dafür die{" "}
        <Link href="/wissen/zollwertberechnung">Zollwertberechnung</Link>.
      </p>
      <h2>Welche Felder vergleichen Sie danach?</h2>
      <ul>
        <li>
          <strong>Warenbeschreibung und Code.</strong> Passt die technische Ausführung zum Wortlaut der angemeldeten
          Warennummer?
        </li>
        <li>
          <strong>Menge und Gewicht.</strong> Unterscheiden Sie Kartons, Stückzahl und Masse mit oder ohne Verpackung.
        </li>
        <li>
          <strong>Ursprung und Präferenz.</strong> Welches Land wurde angegeben und welche Nachweise lagen für diese
          Ware vor?
        </li>
        <li>
          <strong>Beträge.</strong> Stimmen Währung, Umrechnung und Zuschläge? Vergleichen Sie Zoll und
          Einfuhrumsatzsteuer jeweils separat.
        </li>
      </ul>
      <p>
        Dokumentieren Sie ungeklärte Abweichungen mit Positionsnummer und Fundstelle. Weicht erst der weiterberechnete
        Betrag ab, gehen Sie direkt zur <Link href="/wissen/spediteursabrechnung-pruefen">Spediteursabrechnung</Link>.
      </p>
    </Ratgeber>
  )
}

import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "spediteursabrechnung-pruefen"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Auf dem Bescheid stehen 960 € Einfuhrabgaben. Die Spedition fordert 1.005 €. Die Differenz von 45 € kann sich bereits durch eine eigene Leistung der Spedition erklären. Entscheidend sind die einzelnen Zeilen."
      kurz={[
        "Ordnen Sie Bescheid und Abrechnung über die Sendungsreferenz und die Registriernummer einander zu.",
        "Vergleichen Sie weiterberechneten Zoll und Einfuhrumsatzsteuer jeweils mit der passenden Abgabenart.",
        "Prüfen Sie gesondert berechnete Leistungen anhand der vereinbarten Konditionen.",
      ]}
      quellen={[quellen.atlas, quellen.uzk]}
    >
      <h2>Welche Beträge gehören zusammen?</h2>
      <p>
        Eine Sammelrechnung kann mehrere Einfuhren enthalten. Markieren Sie zuerst nur die Zeilen zur ausgewählten
        Sendung. Ordnen Sie anschließend jeder ausgelegten Abgabe den entsprechenden Betrag im Bescheid zu. Eigene
        Entgelte der Spedition bekommen eine eigene Zeile.
      </p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Fiktive Abrechnung einer Sendung ohne weitere Rechnungspositionen</caption>
          <thead>
            <tr>
              <th scope="col">Position</th>
              <th scope="col">Bescheid</th>
              <th scope="col">Abrechnung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Zoll</th>
              <td>200 €</td>
              <td>200 €</td>
            </tr>
            <tr>
              <th scope="row">Einfuhrumsatzsteuer</th>
              <td>760 €</td>
              <td>760 €</td>
            </tr>
            <tr>
              <th scope="row">Abfertigung</th>
              <td>–</td>
              <td>
                <span className="marker">45 €</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Summe</th>
              <td>960 €</td>
              <td>1.005 €</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        In diesem vereinfachten Beispiel stimmen die weiterberechneten Abgaben überein. Für die 45 € sehen Sie im
        Angebot oder Preisverzeichnis nach. Aus dem Unterschied der Summen ergibt sich kein Hinweis auf zu viel
        gezahlten Zoll.
      </p>
      <h2>Was tun bei einer doppelten Belastung?</h2>
      <p>
        Tauchen dieselben 200 € später erneut auf, prüfen Sie, ob eine Stornorechnung, Gutschrift oder ein geänderter
        Bescheid dazwischenliegt. Lassen Sie sich für beide Buchungen die Sendungsreferenz geben. Bei einem eigenen
        Aufschubkonto gehört auch der zugehörige Kontoauszug in den Abgleich.
      </p>
      <h2>Wer kann die Abweichung klären?</h2>
      <p>
        Eine Differenz zwischen Rechnung und Bescheid klären Sie zuerst mit der Abrechnung der Spedition. Steht dagegen
        schon im Bescheid ein unerwarteter Wert, gehen Sie zur
        <Link href="/wissen/zollanmeldung-einfuhr"> zugehörigen Anmeldeposition</Link> zurück. Damit lässt sich die
        Frage an die richtige Stelle richten, bevor Sie eine
        <Link href="/wissen/zollanmeldung-korrigieren"> Änderung der Anmeldung</Link> prüfen lassen.
      </p>
    </Ratgeber>
  )
}

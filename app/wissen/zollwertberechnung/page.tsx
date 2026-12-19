import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zollwertberechnung"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Der Spediteur setzt 600 € Fracht an. Auf der Handelsrechnung steht ebenfalls ein Transportbetrag. Ob die Kosten doppelt erfasst wurden, lässt sich an der Strecke und am vereinbarten Kaufpreis prüfen."
      kurz={[
        "Bei der Transaktionswertmethode ist der tatsächlich gezahlte oder zu zahlende Preis der Ausgangspunkt.",
        "Prüfen Sie, welche Transportkosten im Preis enthalten sind und wo die Ware ins Zollgebiet der Union gelangt.",
        "Lassen Sie sich für eine durchgehende Fracht die Aufteilung und deren Berechnungsgrundlage zeigen.",
      ]}
      quellen={[quellen.uzk, quellen.atlas]}
    >
      <h2>Welche Strecke ist für den Zollwert relevant?</h2>
      <p>
        Bei der Transaktionswertmethode werden Beförderungs- und Versicherungskosten bis zum Ort des Verbringens in das
        Zollgebiet der Union berücksichtigt, soweit sie noch fehlen. Hinzu kommen gegebenenfalls Lade- und
        Behandlungskosten für diese Beförderung. Transport nach dem Eingang gehört nach Artikel 72 Buchstabe a UZK nicht
        in diesen Wert.
      </p>
      <p>
        Fragen Sie bei einer Pauschale nach den einzelnen Strecken und Kostenbelegen. Der Lieferort auf der Rechnung und
        der zollrechtliche Ort des Verbringens können auseinanderfallen.
      </p>
      <h2>Beispiel für einen Seetransport nach Hamburg</h2>
      <p>
        Die Ware kostet 20.000 € ohne Fracht. Das Schiff erreicht in Hamburg seinen ersten EU-Hafen. Für die
        anschließende Fahrt nach Heilbronn gibt es eine separate Rechnung. Weitere Zu- oder Abschläge lassen wir im
        Beispiel weg.
      </p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Fiktive Berechnung des Zollwerts</caption>
          <thead>
            <tr>
              <th scope="col">Bestandteil</th>
              <th scope="col">Beleg</th>
              <th scope="col">Im Zollwert</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Warenpreis</th>
              <td>20.000 €</td>
              <td>20.000 €</td>
            </tr>
            <tr>
              <th scope="row">Seefracht</th>
              <td>600 €</td>
              <td>600 €</td>
            </tr>
            <tr>
              <th scope="row">Lkw ab Hamburg</th>
              <td>350 €</td>
              <td>0 €</td>
            </tr>
            <tr>
              <th scope="row">Summe</th>
              <td>20.950 €</td>
              <td>
                <span className="marker">20.600 €</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Was ändert sich bei einem Preis frei Hamburg?</h2>
      <p>
        Enthält der vereinbarte Preis von 20.600 € die Seefracht bereits, ergibt sich derselbe Zollwert. Ein weiterer
        Zuschlag von 600 € würde die Fracht doppelt erfassen. Bei einem angenommenen Wertzollsatz von 4 % wären das 24 €
        Unterschied beim Zoll.
      </p>
      <p>
        Vergleichen Sie dafür Angebot, Lieferbedingung, Frachtrechnung und die Berechnung zur
        <Link href="/wissen/zollanmeldung-einfuhr"> Einfuhranmeldung</Link>. Für Luftfracht gelten besondere Regeln zur
        Aufteilung. Das Seefrachtbeispiel lässt sich darauf nicht einfach übertragen.
      </p>
    </Ratgeber>
  )
}

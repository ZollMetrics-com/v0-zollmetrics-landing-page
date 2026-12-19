import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "sap-zolltarifnummer"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Im Materialstamm steht heute eine andere Zolltarifnummer als auf dem Einfuhrbeleg vom Frühjahr. Für die Prüfung zählt, welche Zuordnung damals galt und welche Daten die Spedition tatsächlich bekommen hat."
      kurz={[
        "Vergleichen Sie Materialnummer, Ausführung, Nummernschema und Stichtag.",
        "Sichern Sie den damaligen Stand, bevor Sie heutige Daten überschreiben.",
        "Eine neue Zuordnung in SAP ändert frühere Zollanmeldungen nicht.",
      ]}
      quellen={[quellen.sap, quellen.klassifizierung, quellen.ezt]}
    >
      <h2>Wo finden Sie die Zolltarifnummer in SAP?</h2>
      <p>
        Der Weg hängt von Ihrer SAP-Version und den eingerichteten Prozessen ab. In S/4HANA können Sie etwa mit
        „Klassifizierung für International Trade anzeigen“ die Zuordnungen eines Produkts ansehen. „Zolltarifnummern
        verwalten“ dient dagegen der Pflege der Nummern und ihrer Gültigkeit. Ob Ihr Betrieb zusätzlich SAP GTS oder ein
        externes System nutzt, weiß das Stammdatenteam.
      </p>
      <p>
        Fragen Sie nach dem für die Einfuhr maßgeblichen Nummernschema. Eine achtstellige statistische Warennummer kann
        zu demselben Material gehören wie die
        <Link href="/wissen/zolltarifnummer-einfuhr"> elfstellige Codenummer</Link> in der deutschen Einfuhranmeldung.
      </p>
      <h2>Wie grenzen Sie den Fehler ein?</h2>
      <p>Ein fiktiver Fall aus dem Einkauf. Ein Sensor wird unter derselben Materialnummer zweimal eingeführt.</p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Abgleich der Zuordnungen für Material S-42</caption>
          <thead>
            <tr>
              <th scope="col">S-42</th>
              <th scope="col">März</th>
              <th scope="col">Mai</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">SAP zum Stichtag</th>
              <td>Code A</td>
              <td>Code B</td>
            </tr>
            <tr>
              <th scope="row">Export an Spedition</th>
              <td>Code A</td>
              <td>
                <span className="marker">Code A</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Anmeldung</th>
              <td>Code A</td>
              <td>Code A</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Die erste Abweichung im Mai liegt bereits zwischen SAP und dem Export. Prüfen Sie, ob der Einkauf noch eine alte
        Excel-Vorlage verschickt hat. Bevor Sie Code B übernehmen, brauchen Sie die Begründung der Änderung und das
        Datenblatt der tatsächlich gelieferten Variante.
      </p>
      <h2>Welche Daten brauchen Sie für die Stichprobe?</h2>
      <ol>
        <li>Eine Liste mit Materialnummer, Herstellerteilenummer, Revision und Gültigkeit der Zuordnung.</li>
        <li>Je eine Sendung vor und nach der Änderung, einschließlich der damaligen Nachricht an die Spedition.</li>
        <li>Die Anmeldepositionen mit Warennummer, Zollsatz und dem tatsächlich angesetzten Zollwert.</li>
      </ol>
      <p>
        Falls die historischen Daten fehlen, kennzeichnen Sie die Lücke. Ein heutiger Export ist kein Beleg für die
        frühere Zuordnung. Wenn der Fehler feststeht, prüfen Sie getrennt die Pflege für künftige Importe und mögliche{" "}
        <Link href="/wissen/zollanmeldung-korrigieren">Korrekturen früherer Anmeldungen</Link>.
      </p>
    </Ratgeber>
  )
}

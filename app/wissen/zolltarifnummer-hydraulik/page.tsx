import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zolltarifnummer-hydraulik"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="„Hydraulik für Hubtisch“ kann einen vollständigen Antrieb oder nur einen Dichtsatz bezeichnen. Eine markierte Zeichnung hilft beim Einordnen, wenn eindeutig zu sehen ist, was die Sendung enthält."
      kurz={[
        "Markieren Sie auf dem Hydraulikplan die tatsächlich gelieferten Teile.",
        "Beschreiben Sie bei einem Zylinder die Bewegung und bei einem Ventil die Aufgabe im Kreislauf.",
        "Vergleichen Sie Komplettlieferung und Reparaturteile getrennt.",
      ]}
      quellen={[quellen.ezt, quellen.taric]}
    >
      <h2>Was macht das Bauteil im Kreislauf?</h2>
      <p>
        Der Zylinder führt die Bewegung aus. Ein Wegeventil bestimmt, wohin das Öl strömt. Die Pumpe fördert das Öl. Auf
        der Händlerrechnung können alle drei unter „Hydraulikkomponenten“ stehen. Bitten Sie die Technik um die genaue
        Funktion jeder Lieferposition.
      </p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Unterlagen für die Einreihung von Hydraulikteilen</caption>
          <thead>
            <tr>
              <th scope="col">Lieferung</th>
              <th scope="col">Was im Beleg fehlen kann</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Zylinder</th>
              <td>Linearer Hub, einfach oder doppelt wirkend, mit Kolben und Kolbenstange oder nur das Rohr.</td>
            </tr>
            <tr>
              <th scope="row">Ventilblock</th>
              <td>Unbestückter Block mit Bohrungen oder montierte Ventile mit konkreter Schaltfunktion.</td>
            </tr>
            <tr>
              <th scope="row">Dichtsatz</th>
              <td>Einzelne Werkstoffe, Anzahl und Zusammenstellung der Dichtungen.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Ist die alte Nummer noch ein brauchbarer Ausgangspunkt?</h2>
      <p>
        Angenommen, beim ersten Import war ein Ventilblock bereits mit vier Ventilen bestückt. Die Nachlieferung enthält
        nur den bearbeiteten Grundkörper. Die gleiche Zeichnungsnummer in der Bestellung kann dann in die Irre führen.
        Vergleichen Sie die Positionen der Packliste mit der Montagezeichnung und dokumentieren Sie, welche Ventile
        fehlen.
      </p>
      <h2>Wie grenzen Sie die Prüfung ein?</h2>
      <p>
        Trennen Sie komplette Baugruppen, Einzelteile und{" "}
        <Link href="/wissen/zolltarifnummer-ersatzteile">Wartungssätze</Link>. Prüfen Sie die Zuordnung jeweils für die
        gelieferte Ausführung anhand des damaligen Tarifs. Taucht derselbe Grundkörper unter mehreren Nummern auf,
        lassen Sie sich die verwendeten Warenbeschreibungen geben. Für wiederkehrende Zweifelsfälle kommt eine
        <Link href="/wissen/verbindliche-zolltarifauskunft"> verbindliche Zolltarifauskunft</Link> in Betracht.
      </p>
    </Ratgeber>
  )
}

import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zolltarifnummer-ersatzteile"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Ein Ersatzteilsatz für eine Verpackungsmaschine enthält ein Lager, einen Dichtungsring und einen Halter. Auf der Rechnung steht nur die Bestellnummer des Satzes. Welche Informationen braucht die Zollabteilung?"
      kurz={[
        "Halten Sie den tatsächlichen Lieferumfang fest, auch wenn der Einkauf nur eine Bestellnummer nutzt.",
        "Unterscheiden Sie die Funktion des Teils von der Funktion der gesamten Maschine.",
        "Prüfen Sie bei einem Satz die gemeinsame Aufmachung und die Merkmale der Bestandteile.",
      ]}
      quellen={[quellen.ezt, quellen.taric, quellen.hs]}
    >
      <h2>Was sagt die Stückliste über die Lieferung?</h2>
      <p>
        Die Stückliste der Maschine zeigt, wo ein Teil sitzt. Für die Einfuhr brauchen Sie zusätzlich die Liste der
        gelieferten Teile. Eine Ersatzteilzeichnung kann Baugruppen enthalten, die beim Austausch im Werk bleiben und
        gar nicht mitreisen.
      </p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Rückfragen zu einem fiktiven Wartungssatz</caption>
          <thead>
            <tr>
              <th scope="col">Bauteil</th>
              <th scope="col">Rückfrage an die Technik</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Lager</th>
              <td>Welche Bauart hat das Lager? Kommt es einzeln oder bereits im Gehäuse?</td>
            </tr>
            <tr>
              <th scope="row">Dichtung</th>
              <td>Aus welchem Material besteht der Ring? Enthält er weitere Schichten oder eine Verstärkung?</td>
            </tr>
            <tr>
              <th scope="row">Halter</th>
              <td>Zeigt die Zeichnung eine besondere Aufnahme für diese Maschine oder einen universellen Winkel?</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Eine Warennummer für den ganzen Satz?</h2>
      <p>
        Eine gemeinsame Bestellnummer beantwortet die Frage nicht. Dokumentieren Sie, wie die Teile verpackt sind, ob
        sie gemeinsam einem bestimmten Zweck dienen und wie sie weitergegeben werden. Die Einreihung einer
        Zusammenstellung richtet sich nach den einschlägigen Tarifregeln. Lassen Sie auch prüfen, ob einzelne
        Bestandteile unter eigene Warenpositionen fallen.
      </p>
      <h2>Wie prüfen Sie frühere Bestellungen?</h2>
      <p>
        Vergleichen Sie die Revision der Stückliste. Liefert der Hersteller seit April einen kompletten Lagerblock statt
        eines einzelnen Lagers, trennen Sie die Sendungen vor und nach dem Wechsel. Bei gleich gebliebenem Inhalt und
        wechselnden Codes ziehen Sie die
        <Link href="/wissen/sap-zolltarifnummer"> damals gültigen Stammdaten</Link> heran.
      </p>
      <p>
        Für die Rückfrage an den Anmelder reicht oft ein markierter Ausschnitt der Zeichnung mit Positionsnummer,
        Werkstoff und Verweis auf das passende Datenblatt. Damit lässt sich die
        <Link href="/wissen/zolltarifnummer-ermitteln"> Suche im Tarif</Link> gezielt eingrenzen.
      </p>
    </Ratgeber>
  )
}

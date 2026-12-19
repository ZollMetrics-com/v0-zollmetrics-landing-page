import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zolltarifnummer-sensoren"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Zwei Bauteile tragen im Einkauf die Bezeichnung „Drucksensor“. Eines liefert einen Messwert, das andere schaltet eine Pumpe bei einem Grenzwert ab. Für die Warennummer ist genau dieser Unterschied eine Rückfrage wert."
      kurz={[
        "Klären Sie, welche physikalische Größe das Gerät erfasst und was am Ausgang passiert.",
        "Prüfen Sie die komplette Modellbezeichnung einschließlich der Endung.",
        "Halten Sie fest, ob nur das Sensorelement oder ein vollständiges Gerät mit Auswertung geliefert wurde.",
      ]}
      quellen={[quellen.ezt, quellen.taric]}
    >
      <h2>Welcher Teil des Datenblatts hilft weiter?</h2>
      <p>
        Der Katalog beschreibt häufig eine ganze Modellreihe. Suchen Sie den Bestellschlüssel auf der letzten Seite und
        gleichen Sie ihn mit dem Typenschild ab. In einer einzigen Baureihe können Ausführungen mit Analogausgang,
        Schaltkontakt oder integrierter Regelung vorkommen.
      </p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Zwei fiktive Ausführungen eines Drucksensors</caption>
          <thead>
            <tr>
              <th scope="col">Merkmal</th>
              <th scope="col">D-10A</th>
              <th scope="col">D-10S</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Bereich</th>
              <td>0 bis 10 bar</td>
              <td>0 bis 10 bar</td>
            </tr>
            <tr>
              <th scope="row">Ausgang</th>
              <td>4 bis 20 mA</td>
              <td>Schaltkontakt</td>
            </tr>
            <tr>
              <th scope="row">Aufgabe</th>
              <td>Druckwert an die Steuerung melden</td>
              <td>Bei 6 bar einen Stromkreis öffnen</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Die Tabelle begründet eine Prüfung der Funktion. Aus der Signalart allein lässt sich keine verlässliche
        Zolltarifnummer ableiten. Im Zweifel brauchen Sie das Funktionsschema der konkreten Variante.
      </p>
      <h2>Wie formulieren Sie die Warenbeschreibung?</h2>
      <p className="randnotiz">
        Beispiel für D-10A: „Elektrischer Druckmessumformer für Flüssigkeiten, Messbereich 0 bis 10 bar, analoger
        Ausgang 4 bis 20 mA, ohne Schaltkontakt, einzeln geliefert.“
      </p>
      <p>
        Prüfen Sie beim nächsten Import, ob diese Merkmale weiterhin zutreffen. Wenn der Einkauf beide Modelle unter
        einer Sammelnummer führt, ergänzen Sie die Herstellerreferenz in der Übergabe an die Spedition.
      </p>
      <h2>Wie finden Sie den ersten betroffenen Import?</h2>
      <p>
        Filtern Sie die Rechnungen nach der vollständigen Modellnummer. Vergleichen Sie je Modell die früheste und die
        jüngste <Link href="/wissen/zollanmeldung-einfuhr">Anmeldeposition</Link>. Wechseln die Codes bei unveränderter
        Technik, prüfen Sie den damaligen Tarifstand und den Zeitpunkt der Änderung im{" "}
        <Link href="/wissen/sap-zolltarifnummer">Materialstamm</Link>.
      </p>
    </Ratgeber>
  )
}

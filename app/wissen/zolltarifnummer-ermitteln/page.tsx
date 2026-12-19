import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zolltarifnummer-ermitteln"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="„Ersatzteil für Abfüllanlage“ klingt im Einkauf eindeutig. Für die Zolltarifierung bleibt offen, ob eine Dichtung, ein Motor oder eine Messvorrichtung geliefert wird. Die Suche beginnt deshalb beim Produkt."
      kurz={[
        "Beschreiben Sie die Ware in dem Zustand, in dem sie eingeführt wird.",
        "Lesen Sie neben dem Wortlaut der Position auch die Anmerkungen zum Abschnitt und Kapitel.",
        "Halten Sie die entscheidenden Merkmale und eine verworfene Alternative fest.",
      ]}
      quellen={[quellen.ezt, quellen.taric, quellen.hs]}
    >
      <h2>Was steht auf dem Tisch?</h2>
      <p>
        Fragen Sie die Technik, was das Teil selbst tut, woraus es besteht und was mitgeliefert wird. Eine Zeichnung
        zeigt etwa, ob ein Gehäuse leer oder mit Bauteilen bestückt ankommt. Ein Foto vom eingebauten Zustand lässt
        diesen Unterschied oft offen.
      </p>
      <p>
        Legen Sie die Herstellerreferenz und die Revision neben die Rechnung. Weicht die Modellnummer nur im letzten
        Buchstaben ab, prüfen Sie, ob dahinter eine andere Funktion oder nur eine Verpackungsgröße steckt.
      </p>
      <h2>Wie wählen Sie zwischen zwei Treffern im Zolltarif?</h2>
      <ol>
        <li>
          Nutzen Sie die Warenbezeichnung oder einen vorhandenen Code für den Einstieg im EZT. Prüfen Sie den geltenden
          Stand für die jeweilige Sendung.
        </li>
        <li>
          Lesen Sie die vollständige Position und die Anmerkungen. Gerade bei Maschinenteilen kann dort eine bestimmte
          Ware ausgenommen sein.
        </li>
        <li>
          Vergleichen Sie die in Betracht kommenden Unterpositionen derselben Ebene. Notieren Sie, welches Merkmal den
          Ausschlag gibt.
        </li>
        <li>
          Prüfen Sie für eine deutsche Einfuhr die{" "}
          <Link href="/wissen/zolltarifnummer-einfuhr">vollständige Codenummer</Link> und die zugehörigen Maßnahmen.
        </li>
      </ol>
      <h2>Wie sieht eine brauchbare Aktennotiz aus?</h2>
      <div className="beleg p-5">
        <span className="feldname">Fiktive Prüfnotiz · Artikel V-18</span>
        <p className="feldwert mt-2">
          Geliefert wurde das leere Gehäuse laut Zeichnung 18-B. Das Foto im Katalog zeigt dagegen das vollständige
          Ventil. Die Nummer des Komplettgeräts ist für diese Lieferung noch zu prüfen.
        </p>
      </div>
      <p>
        Hinterlegen Sie zu so einer Notiz den Tarifstand, die geprüften Textstellen und die verantwortliche Person.
        Bleibt die Einreihung für künftige Lieferungen unklar, kann eine
        <Link href="/wissen/verbindliche-zolltarifauskunft"> verbindliche Zolltarifauskunft</Link> sinnvoll sein. Bei
        bereits abgefertigten Sendungen prüfen Sie die{" "}
        <Link href="/wissen/falsche-zolltarifnummer">Folgen einer abweichenden Nummer</Link> getrennt.
      </p>
    </Ratgeber>
  )
}

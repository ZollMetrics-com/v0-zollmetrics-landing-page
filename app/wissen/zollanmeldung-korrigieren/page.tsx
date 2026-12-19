import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zollanmeldung-korrigieren"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Beim Abgleich fällt auf, dass in der Anmeldung 120 Stück stehen, die Rechnung aber nur 100 ausweist. Bevor Sie die Zollanmeldung ändern lassen, müssen Sie wissen, was tatsächlich angekommen ist."
      kurz={[
        "Sichern Sie die ursprüngliche Anmeldung, die betroffene Position und die dazugehörigen Belege.",
        "Halten Sie die Annahme der Anmeldung und die Mitteilung der Zollschuld getrennt fest.",
        "Eine Änderung der Anmeldung und eine Erstattung verfolgen unterschiedliche Ziele.",
      ]}
      quellen={[quellen.uzk, quellen.atlas]}
    >
      <h2>Welche Angabe stimmt?</h2>
      <p>
        Prüfen Sie im Beispiel zuerst die Stückzahl im Wareneingang. Sind 120 Stück eingegangen, davon 20 als kostenlose
        Beigabe? Fehlt eine zweite Rechnung? Oder stehen auf der Packliste 120 Kartons, während die Rechnung
        Verkaufseinheiten zählt? Eine korrigierte Rechnung allein beantwortet diese Fragen selten.
      </p>
      <p>
        Verknüpfen Sie jede Abweichung mit der Registriernummer der Anmeldung und der Positionsnummer. So kann der
        Anmelder genau die Zeile aufrufen, auch wenn mehrere Rechnungen zur Sendung gehören. Der{" "}
        <Link href="/wissen/zollanmeldung-einfuhr">Abgleich einer Einfuhrposition</Link> zeigt die Reihenfolge.
      </p>
      <h2>Kann der Anmelder nach der Überlassung noch etwas ändern?</h2>
      <p>
        Artikel 173 Absatz 3 des Unionszollkodex (UZK) lässt eine Änderung auf Antrag des Anmelders zu, wenn sie dazu
        dient, seine Pflichten aus dem betreffenden Zollverfahren zu erfüllen. Der Zoll entscheidet, ob die
        Voraussetzungen vorliegen. Die Änderung darf die Anmeldung nicht auf andere als die ursprünglich erfassten Waren
        ausdehnen.
      </p>
      <div className="beleg">
        <table className="vergleich">
          <caption className="sr-only">Unterschiedliche Fristbeginne bei Änderung und Erstattung</caption>
          <thead>
            <tr>
              <th scope="col">Anliegen</th>
              <th scope="col">Welches Datum zählt?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Änderung nach Überlassung</th>
              <td>Grundsätzlich drei Jahre ab Annahme der Anmeldung nach Art. 173 Abs. 3 UZK.</td>
            </tr>
            <tr>
              <th scope="row">Erstattung wegen zu hoher Abgaben</th>
              <td>In der Regel drei Jahre ab Mitteilung der Zollschuld nach Art. 117 und 121 UZK.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Geht es um zu viel gezahlten Zoll, lassen Sie den{" "}
        <Link href="/wissen/zoll-erstattung-beantragen">Erstattungsweg</Link> gesondert prüfen. Andere Gründe können
        andere Fristen auslösen. Bei einem möglichen Fehlbetrag oder einer laufenden Frist sollten Sie umgehend
        fachlichen Rat einholen.
      </p>
      <h2>Was geben Sie der Spedition mit?</h2>
      <p>Eine präzise Rückfrage spart eine Suchrunde. Beispiel für eine fiktive Sendung:</p>
      <p className="randnotiz">
        „Zu Position 3 der Einfuhr vom 7. Mai liegen uns Rechnung R-412 und Wareneingang über je 100 Stück vor. In der
        Anmeldung stehen 120 Stück. Welcher Beleg und welche Mengeneinheit lagen der Angabe zugrunde?“
      </p>
      <p>
        Wer als Anmelder auftritt, hängt von der{" "}
        <Link href="/wissen/haftung-spediteur-zollanmeldung">Art der Vertretung</Link> ab. Legen Sie die Rückmeldung
        zusammen mit dem ursprünglichen Beleg ab. Prüfen Sie dann, ob derselbe Übertragungsfehler in weiteren Sendungen
        vorkommt.
      </p>
    </Ratgeber>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { Wissensseite } from "@/components/site/wissen"

const pfad = "/wissen/nacherhebung-zoll"
const titel = "Nacherhebung vom Zoll: was jetzt zu tun ist"
const einleitung =
  "Das Hauptzollamt fordert für alte Einfuhren Zoll nach. Ab jetzt laufen kurze Fristen, und die wichtigste ist nicht die für den Einspruch, sondern die für die Zahlung. Hier steht, was in welcher Reihenfolge ansteht."

export const metadata: Metadata = {
  title: "Nacherhebung vom Zoll: Fristen, Einspruch und nächste Schritte",
  description:
    "Nacherhebungsbescheid vom Hauptzollamt erhalten? Anhörung, zehn Tage Zahlungsfrist, ein Monat Einspruchsfrist, Aussetzung der Vollziehung und Verjährung verständlich erklärt.",
  alternates: { canonical: pfad },
}

export default function Seite() {
  return (
    <Wissensseite
      pfad={pfad}
      titel={titel}
      einleitung={einleitung}
      kurz={[
        "Vor dem Bescheid kommt in der Regel eine Anhörung. Für die Stellungnahme bleiben meist 30 Tage.",
        "Nach dem Bescheid ist der Betrag innerhalb von höchstens zehn Tagen zu zahlen.",
        "Der Einspruch muss innerhalb eines Monats eingehen. Er schiebt die Zahlung nicht auf.",
        "Wer nicht zahlen will, bevor über den Einspruch entschieden ist, braucht zusätzlich die Aussetzung der Vollziehung.",
      ]}
    >
      <h2>Was eine Nacherhebung ist</h2>
      <p>
        Stellt der Zoll nach der Abfertigung fest, dass zu wenig Abgaben erhoben wurden, setzt er den fehlenden
        Betrag nachträglich fest und teilt ihn dem Zollschuldner mit (Art. 102 UZK). Auslöser ist meist eine
        Zollprüfung, eine nachträgliche Kontrolle einzelner Anmeldungen oder eine Mitteilung aus einem anderen
        Mitgliedstaat.
      </p>
      <p>
        Typische Gründe: eine Warennummer mit zu niedrigem Zollsatz, eine Präferenz ohne gültigen Nachweis, ein zu
        niedrig angesetzter Zollwert.
      </p>

      <h2>Die Fristen in der Reihenfolge, in der sie laufen</h2>
      <div className="beleg overflow-x-auto">
        <table className="vergleich">
          <thead>
            <tr>
              <th scope="col">Schritt</th>
              <th scope="col">Frist</th>
              <th scope="col">Grundlage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Anhörung</th>
              <td>in der Regel 30 Tage für die Stellungnahme</td>
              <td>Art. 22 Abs. 6 UZK</td>
            </tr>
            <tr>
              <th scope="row">Zahlung</th>
              <td>höchstens 10 Tage ab Mitteilung</td>
              <td>Art. 108 UZK</td>
            </tr>
            <tr>
              <th scope="row">Einspruch</th>
              <td>ein Monat ab Bekanntgabe</td>
              <td>Art. 44 UZK, § 355 AO</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>1. Die Anhörung ernst nehmen</h3>
      <p>
        Bevor der Zoll eine belastende Entscheidung erlässt, teilt er die Gründe mit und gibt Gelegenheit zur
        Stellungnahme. Das ist der Zeitpunkt, an dem sich am meisten bewegen lässt: Fehlende Nachweise können
        nachgereicht, falsche Annahmen des Prüfers richtiggestellt werden. Wer hier schweigt, bekommt den Bescheid
        so, wie er angekündigt wurde.
      </p>

      <h3>2. Die Zahlungsfrist im Blick behalten</h3>
      <p>
        Der mitgeteilte Betrag ist innerhalb der gesetzten Frist zu zahlen, und die darf zehn Tage nicht
        überschreiten (Art. 108 UZK). Danach fallen Verzugszinsen an (Art. 114 UZK), und der Zoll kann vollstrecken.
      </p>

      <h3>3. Einspruch einlegen und Aussetzung beantragen</h3>
      <p>
        Gegen den Bescheid ist der Einspruch beim Hauptzollamt möglich. Er hat keine aufschiebende Wirkung
        (Art. 45 Abs. 1 UZK): Gezahlt werden muss trotzdem. Wer das vermeiden will, beantragt zusammen mit dem
        Einspruch die Aussetzung der Vollziehung. Sie wird gewährt, wenn begründete Zweifel an der Rechtmäßigkeit
        bestehen oder ein unersetzbarer Schaden droht, in der Regel gegen Sicherheitsleistung.
      </p>
      <p className="randnotiz">
        Die Zahlungsfrist endet lange vor der Einspruchsfrist. Wer mit dem Einspruch bis zur vierten Woche wartet
        und nicht zahlt, ist bereits im Verzug.
      </p>

      <h2>Was sich gegen eine Nacherhebung einwenden lässt</h2>
      <ul>
        <li>
          <strong>Verjährung.</strong> Nach Ablauf von drei Jahren ab Entstehen der Zollschuld darf sie nicht mehr
          mitgeteilt werden (Art. 103 UZK). Bei jeder einzelnen Anmeldung lohnt der Blick auf das Datum.
        </li>
        <li>
          <strong>Die Sache selbst.</strong> War die Warennummer doch richtig, lag der Nachweis doch vor, stimmt
          die Berechnung?
        </li>
        <li>
          <strong>Irrtum der Behörde.</strong> Beruht der zu niedrige Betrag auf einem Irrtum des Zolls, den der
          Zollschuldner vernünftigerweise nicht erkennen konnte, und hat er gutgläubig gehandelt, kommt ein Erlass
          in Betracht (Art. 119 UZK).
        </li>
        <li>
          <strong>Der falsche Schuldner.</strong> Wer war Anmelder, wer wurde wie vertreten? Davon hängt ab, an
          wen sich der Zoll überhaupt halten darf. Mehr unter{" "}
          <Link href="/wissen/haftung-spediteur-zollanmeldung">Haftung des Spediteurs bei der Zollanmeldung</Link>.
        </li>
      </ul>
      <p>
        Welche dieser Einwände tragen, ist eine rechtliche Frage und gehört zu einem Steuerberater oder Anwalt.
        Angesichts der Zehn-Tage-Frist sollte er den Bescheid am Tag des Eingangs sehen.
      </p>

      <h2>Was danach ansteht</h2>
      <p>
        Eine Nacherhebung betrifft selten nur die geprüften Anmeldungen. Steckt derselbe Fehler in anderen
        Sendungen, die noch keine drei Jahre alt sind, kann er dort ebenfalls nacherhoben werden. Es lohnt sich
        deshalb, selbst nachzusehen, wo er noch vorkommt, und ihn für künftige Anmeldungen abzustellen.
      </p>
      <p>
        Diesen Abgleich über alle Vorgänge übernehmen wir. Für Speditionen steht das unter{" "}
        <Link href="/speditionen">Zoll-Audit für Speditionen</Link>, für Importeure im{" "}
        <Link href="/#erstcheck">Erstcheck</Link>.
      </p>
    </Wissensseite>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { Wissensseite } from "@/components/site/wissen"

const pfad = "/wissen/haftung-spediteur-zollanmeldung"
const titel = "Haftung des Spediteurs bei der Zollanmeldung"
const einleitung =
  "Ob eine Spedition für Zoll und Abgaben ihres Kunden einstehen muss, entscheidet sich an einem Feld der Zollanmeldung: der Art der Vertretung. Hier steht, was direkte und indirekte Vertretung bedeuten und wie lange der Zoll Geld nachfordern kann."

export const metadata: Metadata = {
  title: "Haftung des Spediteurs bei der Zollanmeldung: direkte und indirekte Vertretung",
  description:
    "Wer schuldet den Zoll, wenn die Spedition anmeldet? Direkte und indirekte Vertretung nach dem Unionszollkodex, fehlende Vollmacht, Frist für die Nacherhebung.",
  alternates: { canonical: pfad },
}

export default function Seite() {
  return (
    <Wissensseite
      pfad={pfad}
      titel={titel}
      einleitung={einleitung}
      kurz={[
        "Direkte Vertretung: Die Spedition meldet im Namen des Kunden an. Anmelder und Zollschuldner ist der Kunde.",
        "Indirekte Vertretung: Die Spedition meldet im eigenen Namen an. Sie ist selbst Anmelder und schuldet den Zoll gemeinsam mit dem Kunden.",
        "Fehlt die Vollmacht oder die Angabe zur Vertretung, gilt die Spedition als Anmelder in eigener Sache.",
        "Der Zoll kann eine Zollschuld in der Regel drei Jahre lang nachträglich mitteilen.",
      ]}
    >
      <h2>Zwei Arten, für einen Kunden anzumelden</h2>
      <p>
        Der Unionszollkodex (UZK) kennt zwei Formen der Zollvertretung (Art. 18 UZK). Bei der{" "}
        <strong>direkten Vertretung</strong> handelt die Spedition im Namen und für Rechnung des Kunden. Bei der{" "}
        <strong>indirekten Vertretung</strong> handelt sie im eigenen Namen, aber für Rechnung des Kunden.
      </p>
      <p>
        Das klingt nach einer Formalie. Tatsächlich legt diese Angabe fest, an wen sich das Hauptzollamt halten
        kann, wenn später Abgaben nachzuzahlen sind.
      </p>

      <div className="beleg overflow-x-auto">
        <table className="vergleich">
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Frage</span></th>
              <th scope="col">Direkte Vertretung</th>
              <th scope="col">Indirekte Vertretung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Die Spedition handelt</th>
              <td>im Namen des Kunden</td>
              <td>im eigenen Namen</td>
            </tr>
            <tr>
              <th scope="row">Anmelder ist</th>
              <td>der Kunde</td>
              <td>die Spedition</td>
            </tr>
            <tr>
              <th scope="row">Den Zoll schuldet</th>
              <td>der Kunde</td>
              <td>die Spedition und der Kunde gemeinsam</td>
            </tr>
            <tr>
              <th scope="row">Nachweis</th>
              <td>Vollmacht des Kunden</td>
              <td>Auftrag des Kunden</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Wer den Zoll schuldet</h2>
      <p>
        Zollschuldner ist der Anmelder. Bei indirekter Vertretung ist zusätzlich die Person Zollschuldner, in deren
        Auftrag angemeldet wird (Art. 77 Abs. 3 UZK). Gibt es mehrere Zollschuldner, haften sie als Gesamtschuldner
        (Art. 84 UZK). Das Hauptzollamt kann den ganzen Betrag also von der Spedition verlangen.
      </p>
      <p>
        Praktisch heißt das: Ist der Kunde bei einer Nacherhebung nicht mehr zahlungsfähig oder sitzt er im
        Ausland, bleibt die Forderung an der Spedition hängen. Ob sie das Geld vom Kunden zurückbekommt, ist dann
        eine Frage ihres Vertrags mit ihm.
      </p>

      <h2>Auch die direkte Vertretung ist nicht ohne Risiko</h2>
      <h3>Wenn die Vollmacht fehlt</h3>
      <p>
        Wer als Vertreter auftritt, muss angeben, dass er für einen anderen handelt und ob er das direkt oder
        indirekt tut. Wer das nicht angibt oder keine Vertretungsmacht hat, gilt als Person, die im eigenen Namen
        und in eigener Verantwortung handelt (Art. 19 Abs. 1 UZK). Eine Spedition, die in direkter Vertretung
        anmeldet und keine Vollmacht vorlegen kann, steht dann selbst als Anmelder da.
      </p>
      <h3>Wenn Angaben erkennbar falsch waren</h3>
      <p>
        Beruht die Anmeldung auf unrichtigen Angaben und werden deshalb zu wenig Abgaben erhoben, ist auch
        Zollschuldner, wer diese Angaben geliefert hat und wusste oder vernünftigerweise hätte wissen müssen, dass
        sie nicht stimmen (Art. 77 Abs. 3 UZK). Das kann den Kunden treffen, im Einzelfall aber auch den, der die
        Anmeldung erstellt hat.
      </p>

      <h2>Wie lange der Zoll nachfordern kann</h2>
      <p>
        Eine Zollschuld darf dem Schuldner nach Ablauf von drei Jahren ab ihrem Entstehen nicht mehr mitgeteilt
        werden (Art. 103 Abs. 1 UZK). Bis dahin ist jede Anmeldung offen. Ist die Zollschuld durch eine strafbare
        Handlung entstanden, verlängert sich die Frist nach nationalem Recht auf fünf bis zehn Jahre (Art. 103
        Abs. 2 UZK).
      </p>
      <p className="randnotiz">
        Ein Fehler, der sich bei jeder Sendung desselben Artikels wiederholt, sammelt sich über drei Jahre. Aus
        wenigen Euro je Anmeldung wird so eine Forderung, die eine Zollprüfung in einem Bescheid nachholt.
      </p>

      <h2>Und die Einfuhrumsatzsteuer?</h2>
      <p>
        Für die Einfuhrumsatzsteuer gilt die gemeinsame Haftung nicht automatisch. Der Europäische Gerichtshof hat
        2022 entschieden, dass die Gesamtschuld des Zollkodex die Einfuhrumsatzsteuer nicht erfasst (Urteil vom
        12. Mai 2022, C-714/20). Ob ein indirekter Vertreter sie schuldet, hängt davon ab, was das nationale Recht
        ausdrücklich regelt. Wie das für Deutschland im einzelnen Fall zu beurteilen ist, gehört zu einem Berater.
      </p>

      <h2>Was Speditionen daraus machen können</h2>
      <ul>
        <li>
          <strong>Vollmacht oder Auftrag schriftlich einholen</strong>, bevor die erste Anmeldung rausgeht, und so
          ablegen, dass sie bei einer Prüfung in Minuten vorliegt.
        </li>
        <li>
          <strong>Die Art der Vertretung bewusst wählen.</strong> Sie sollte zum Vertrag mit dem Kunden passen und
          nicht bloß die Voreinstellung der Zollsoftware sein.
        </li>
        <li>
          <strong>Festhalten, welche Angaben vom Kunden kamen:</strong> Warenbeschreibung, Warennummer, Ursprung,
          Zollwert. Das entscheidet später, wer für einen Fehler einsteht.
        </li>
        <li>
          <strong>Stichproben machen.</strong> Wer regelmäßig einige Anmeldungen gegen Rechnung und Packliste
          legt, findet wiederkehrende Fehler, bevor sie drei Jahre alt sind.
        </li>
      </ul>
      <p>
        Der häufigste dieser Fehler ist eine Warennummer, die nicht zur Ware passt. Mehr dazu unter{" "}
        <Link href="/wissen/falsche-zolltarifnummer">Falsche Zolltarifnummer: Folgen und Korrektur</Link>. Wie wir
        solche Stichproben für Speditionen übernehmen, steht unter{" "}
        <Link href="/speditionen">Zoll-Audit für Speditionen</Link>.
      </p>
    </Wissensseite>
  )
}

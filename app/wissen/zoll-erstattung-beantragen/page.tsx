import type { Metadata } from "next"
import Link from "next/link"
import { Wissensseite } from "@/components/site/wissen"

const pfad = "/wissen/zoll-erstattung-beantragen"
const titel = "Zu viel gezahlten Zoll zurückfordern"
const einleitung =
  "Wer zu viel Zoll gezahlt hat, bekommt ihn nicht von allein zurück. Es braucht einen Antrag, einen der vier Gründe aus dem Unionszollkodex und die Einhaltung der Frist."

export const metadata: Metadata = {
  title: "Zoll-Erstattung beantragen: Gründe, Fristen und Antrag",
  description:
    "Zu viel Zoll gezahlt? Die vier Erstattungsgründe nach Art. 116 UZK, die Fristen von einem und drei Jahren, wer den Antrag stellen kann und was er enthalten muss.",
  alternates: { canonical: pfad },
}

const gruende = [
  ["Zu hoch bemessener Betrag", "Der Zoll war höher als gesetzlich geschuldet, etwa wegen falscher Warennummer, zu hohem Zollwert oder nicht beantragter Präferenz.", "Art. 117", "3 Jahre"],
  ["Schadhafte oder vertragswidrige Ware", "Die Ware war bei der Überlassung mangelhaft oder entsprach nicht dem Vertrag und wird deshalb zurückgewiesen.", "Art. 118", "1 Jahr"],
  ["Irrtum der Behörde", "Die Zollbehörde hat sich geirrt, der Zollschuldner konnte das nicht erkennen und hat gutgläubig gehandelt.", "Art. 119", "3 Jahre"],
  ["Billigkeit", "Besondere Umstände, bei denen dem Zollschuldner weder Täuschung noch offensichtliche Fahrlässigkeit vorzuwerfen ist.", "Art. 120", "3 Jahre"],
]

export default function Seite() {
  return (
    <Wissensseite
      pfad={pfad}
      titel={titel}
      einleitung={einleitung}
      kurz={[
        "Der Unionszollkodex kennt vier Gründe für eine Erstattung. Der häufigste ist ein zu hoch bemessener Betrag.",
        "Die Frist beträgt drei Jahre ab Mitteilung der Zollschuld, bei mangelhafter Ware nur ein Jahr.",
        "Über den Antrag entscheidet das Hauptzollamt. Einen Anspruch auf Zinsen gibt es in der Regel nicht.",
      ]}
    >
      <h2>Die vier Gründe</h2>
      <div className="beleg overflow-x-auto">
        <table className="vergleich">
          <thead>
            <tr>
              <th scope="col">Grund</th>
              <th scope="col">Worum es geht</th>
              <th scope="col">Frist</th>
            </tr>
          </thead>
          <tbody>
            {gruende.map(([g, w, a, f]) => (
              <tr key={g}>
                <th scope="row">{g}</th>
                <td>{w}</td>
                <td>
                  <strong>{f}</strong>
                  <br />
                  {a} UZK
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Die Fristen laufen ab der Mitteilung der Zollschuld, also in der Regel ab dem Bescheid (Art. 121 Abs. 1
        UZK). Sie können verlängert werden, wenn der Antragsteller nachweist, dass er durch ein unvorhersehbares
        Ereignis oder höhere Gewalt gehindert war.
      </p>

      <h2>Der häufigste Fall: zu hoch bemessener Betrag</h2>
      <p>In der Praxis geht es fast immer um einen dieser drei Fehler:</p>
      <ul>
        <li>
          <strong>Warennummer mit zu hohem Zollsatz.</strong> Mehr dazu unter{" "}
          <Link href="/wissen/falsche-zolltarifnummer">Falsche Zolltarifnummer</Link>.
        </li>
        <li>
          <strong>Präferenz nicht beantragt,</strong> obwohl ein Freihandelsabkommen galt und der Nachweis
          vorlag oder noch beschafft werden kann.
        </li>
        <li>
          <strong>Zollwert zu hoch,</strong> weil Kosten mitverzollt wurden, die nicht dazugehören, zum Beispiel
          Fracht innerhalb der EU.
        </li>
      </ul>
      <p className="randnotiz">
        Jeden Monat fällt ein Monat aus der Frist. Ein Fehler, der seit Jahren in jeder Sendung steckt, lässt sich
        nur für die letzten drei Jahre zurückholen.
      </p>

      <h2>Wer den Antrag stellt und was hineingehört</h2>
      <p>
        Den Antrag stellt, wer die Abgaben gezahlt hat oder zahlen musste, oder sein Vertreter. Zuständig ist das
        Hauptzollamt, das den Betrag festgesetzt hat. Der Antrag sollte enthalten:
      </p>
      <ul>
        <li>die betroffenen Zollanmeldungen mit Registriernummer und Datum,</li>
        <li>den Erstattungsgrund und eine Begründung, warum der Betrag zu hoch war,</li>
        <li>die Belege dazu: Rechnung, Warenbeschreibung, Präferenznachweis, bei Rücksendungen den Ausfuhrnachweis,</li>
        <li>den Betrag, der erstattet werden soll.</li>
      </ul>
      <p>
        Kann der Zoll den Antrag aus dem genannten Grund nicht bewilligen, muss er von sich aus prüfen, ob ein
        anderer der vier Gründe greift (Art. 121 Abs. 2 UZK).
      </p>

      <h2>Was Sie realistisch erwarten können</h2>
      <ul>
        <li>
          <strong>Keine Garantie.</strong> Über die Erstattung entscheidet das Hauptzollamt nach Prüfung der
          Belege.
        </li>
        <li>
          <strong>Keine Zinsen.</strong> Auf erstattete Beträge zahlt der Zoll grundsätzlich keine Zinsen
          (Art. 116 Abs. 6 UZK).
        </li>
        <li>
          <strong>Prüfung in beide Richtungen.</strong> Wer einen Antrag stellt, lenkt den Blick des Zolls auf
          seine Anmeldungen. Deshalb sollte vorher feststehen, ob es auch Fehler zu den eigenen Ungunsten gibt.
        </li>
      </ul>
      <p>
        Ob ein Antrag Aussicht hat, beurteilt ein Steuerberater, Anwalt oder zugelassener Zolldienstleister, und er
        stellt ihn auch. Wir finden die Fälle in Ihren Belegen und bereiten sie dafür auf:{" "}
        <Link href="/#erstcheck">zum Erstcheck</Link>.
      </p>
    </Wissensseite>
  )
}

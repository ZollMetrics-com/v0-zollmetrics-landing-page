import type { Metadata } from "next"
import Link from "next/link"
import { Wissensseite } from "@/components/site/wissen"

const pfad = "/wissen/verbindliche-zolltarifauskunft"
const titel = "Verbindliche Zolltarifauskunft (vZTA) beantragen"
const einleitung =
  "Mit einer verbindlichen Zolltarifauskunft legt der Zoll die Warennummer für eine bestimmte Ware fest. Danach gibt es über die Einreihung keinen Streit mehr, in keinem Mitgliedstaat."

export const metadata: Metadata = {
  title: "Verbindliche Zolltarifauskunft (vZTA): Antrag, Dauer, Gültigkeit",
  description:
    "Wie Sie eine verbindliche Zolltarifauskunft beantragen, wer zuständig ist, wie lange es dauert, was sie kostet und wann sie sich lohnt.",
  alternates: { canonical: pfad },
}

export default function Seite() {
  return (
    <Wissensseite
      pfad={pfad}
      titel={titel}
      einleitung={einleitung}
      kurz={[
        "Die vZTA bindet die Zollbehörden aller Mitgliedstaaten und den Inhaber an die festgelegte Warennummer.",
        "Sie gilt drei Jahre und nur für Anmeldungen nach ihrer Erteilung.",
        "In Deutschland ist das Hauptzollamt Hannover zuständig. Der Antrag wird elektronisch gestellt.",
        "Die Entscheidung dauert in der Regel bis zu 120 Tage. Der Antrag selbst kostet nichts.",
      ]}
    >
      <h2>Was die vZTA bewirkt</h2>
      <p>
        Die vZTA ist eine Entscheidung der Zollbehörde über die Einreihung einer bestimmten Ware in den Zolltarif
        (Art. 33 UZK). Sie bindet beide Seiten: Der Zoll muss die Ware unter dieser Nummer abfertigen, und der
        Inhaber muss sie unter dieser Nummer anmelden und die vZTA in der Zollanmeldung angeben.
      </p>
      <p>
        Sie gilt für die Ware, die im Antrag beschrieben ist. Ändert sich die Ware, passt die Auskunft nicht mehr.
      </p>

      <h2>Wann sie sich lohnt</h2>
      <ul>
        <li>Der Artikel wird regelmäßig und in größerer Menge eingeführt.</li>
        <li>Es kommen mehrere Nummern mit unterschiedlichen Zollsätzen in Frage.</li>
        <li>Derselbe Artikel wurde bisher uneinheitlich angemeldet.</li>
        <li>An der Nummer hängt mehr als der Zollsatz, zum Beispiel ein Antidumpingzoll oder eine Genehmigung.</li>
      </ul>
      <p>
        Für Einzelsendungen und Standardware mit eindeutiger Nummer lohnt der Aufwand selten. Dort genügt oft
        eine unverbindliche Auskunft oder der Blick in bereits erteilte vZTA anderer Unternehmen, die die EU in
        einer öffentlichen Datenbank bereitstellt.
      </p>

      <h2>So läuft der Antrag</h2>
      <ol>
        <li>
          <strong>Zugang einrichten.</strong> Der Antrag wird elektronisch gestellt. Sie brauchen eine
          EORI-Nummer und ein Konto im Zoll-Portal.
        </li>
        <li>
          <strong>Ware beschreiben.</strong> Zusammensetzung, Funktion, Verwendung, Aufmachung. Je Antrag eine
          Ware. Datenblätter, Fotos und wenn nötig ein Muster gehören dazu.
        </li>
        <li>
          <strong>Eigene Einreihung vorschlagen.</strong> Das ist freiwillig, beschleunigt aber die Bearbeitung
          und zeigt, worauf es Ihnen ankommt.
        </li>
        <li>
          <strong>Entscheidung abwarten.</strong> Zuständig ist das Hauptzollamt Hannover. Nach Annahme des
          Antrags hat der Zoll in der Regel 120 Tage Zeit.
        </li>
      </ol>
      <p>
        Der Antrag ist gebührenfrei. Kosten können entstehen, wenn Muster untersucht oder Gutachten eingeholt
        werden müssen.
      </p>

      <h2>Was die vZTA nicht kann</h2>
      <ul>
        <li>
          <strong>Sie wirkt nicht zurück.</strong> Für Anmeldungen vor ihrer Erteilung gilt sie nicht. Sie kann
          aber ein Anhaltspunkt dafür sein, ob frühere Anmeldungen richtig waren.
        </li>
        <li>
          <strong>Sie kann vorzeitig enden.</strong> Ändert sich die Nomenklatur oder ergeht eine
          Einreihungsverordnung der EU, verliert die vZTA ihre Gültigkeit vor Ablauf der drei Jahre.
        </li>
        <li>
          <strong>Sie kann anders ausfallen als erhofft.</strong> Legt der Zoll eine Nummer mit höherem Zollsatz
          fest, sind Sie auch daran gebunden.
        </li>
      </ul>
      <p className="randnotiz">
        Fällt die vZTA anders aus als die bisherige Praxis, stellt sich die Frage nach den alten Anmeldungen: in
        die eine Richtung als mögliche Erstattung, in die andere als mögliche Nacherhebung.
      </p>
      <p>
        Mehr dazu unter <Link href="/wissen/falsche-zolltarifnummer">Falsche Zolltarifnummer: Folgen und Korrektur</Link>{" "}
        und <Link href="/wissen/zoll-erstattung-beantragen">Zu viel gezahlten Zoll zurückfordern</Link>.
      </p>
    </Wissensseite>
  )
}

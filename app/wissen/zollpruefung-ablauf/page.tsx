import type { Metadata } from "next"
import Link from "next/link"
import { Wissensseite } from "@/components/site/wissen"

const pfad = "/wissen/zollpruefung-ablauf"
const titel = "Zollprüfung: Ablauf und Vorbereitung"
const einleitung =
  "Eine Zollprüfung kommt mit Ankündigung und folgt einem festen Ablauf. Wer weiß, was geprüft wird und welche Unterlagen der Prüfer sehen will, kann die Wochen davor nutzen."

export const metadata: Metadata = {
  title: "Zollprüfung: Ablauf, Unterlagen und Vorbereitung",
  description:
    "Wie eine Zollprüfung abläuft: Prüfungsanordnung, Prüfung vor Ort, Schlussbesprechung und Bericht. Welche Unterlagen bereitliegen müssen und wie lange sie aufzubewahren sind.",
  alternates: { canonical: pfad },
}

export default function Seite() {
  return (
    <Wissensseite
      pfad={pfad}
      titel={titel}
      einleitung={einleitung}
      kurz={[
        "Der Zoll darf Anmeldungen auch nach der Überlassung der Ware prüfen, im Betrieb und anhand der Buchhaltung.",
        "Die Prüfung wird schriftlich angeordnet. Die Anordnung nennt Zeitraum und Umfang.",
        "Geprüft werden vor allem Warennummern, Zollwert, Ursprung und Präferenzen sowie Bewilligungen.",
        "Zollunterlagen sind in Deutschland zehn Jahre aufzubewahren.",
      ]}
    >
      <h2>Warum der Zoll nachträglich prüfen darf</h2>
      <p>
        Bei der Abfertigung sieht der Zoll nur einen kleinen Teil der Sendungen genauer an. Dafür darf er
        nachträglich kontrollieren: Er kann die Richtigkeit der Angaben in einer Zollanmeldung und die
        Unterlagen dazu auch nach der Überlassung prüfen, beim Anmelder, bei seinem Vertreter und bei jedem, der
        an den Vorgängen beteiligt war (Art. 48 UZK). In Deutschland läuft das als Außenprüfung nach der
        Abgabenordnung (§§ 193 ff. AO).
      </p>

      <h2>Der Ablauf</h2>
      <ol>
        <li>
          <strong>Prüfungsanordnung.</strong> Das Hauptzollamt kündigt die Prüfung schriftlich an und nennt
          Zeitraum, Umfang und voraussichtlichen Beginn (§§ 196, 197 AO). In der Regel bleiben einige Wochen.
        </li>
        <li>
          <strong>Prüfung.</strong> Der Prüfer arbeitet im Betrieb oder fordert Unterlagen und Daten an. Er sieht
          sich Anmeldungen, Rechnungen, Verträge, Zahlungen und die Abläufe im Unternehmen an.
        </li>
        <li>
          <strong>Schlussbesprechung.</strong> Die Feststellungen werden besprochen (§ 201 AO). Hier lassen sich
          Missverständnisse klären und Nachweise nachreichen.
        </li>
        <li>
          <strong>Prüfungsbericht.</strong> Er hält das Ergebnis schriftlich fest (§ 202 AO).
        </li>
        <li>
          <strong>Bescheide.</strong> Ergibt die Prüfung zu wenig erhobene Abgaben, folgt die{" "}
          <Link href="/wissen/nacherhebung-zoll">Nacherhebung</Link>. Zu viel gezahlte Abgaben werden erstattet.
        </li>
      </ol>

      <h2>Was geprüft wird</h2>
      <ul>
        <li>
          <strong>Einreihung.</strong> Passt die Warennummer zur Ware, und wird derselbe Artikel immer gleich
          angemeldet?
        </li>
        <li>
          <strong>Zollwert.</strong> Stimmt der angemeldete Wert mit Rechnung und Zahlung überein? Fehlen Kosten,
          die hinzuzurechnen sind, etwa Fracht bis zur EU-Grenze, Lizenzgebühren oder Beistellungen?
        </li>
        <li>
          <strong>Ursprung und Präferenz.</strong> Liegt zu jeder beantragten Präferenz ein gültiger Nachweis vor?
        </li>
        <li>
          <strong>Vertretung.</strong> Gibt es zu den Anmeldungen Vollmachten oder Aufträge?
        </li>
        <li>
          <strong>Bewilligungen und Verfahren.</strong> Werden die Auflagen eingehalten?
        </li>
      </ul>

      <h2>Welche Unterlagen bereitliegen müssen</h2>
      <p>
        Wer an Zollförmlichkeiten beteiligt ist, muss dem Zoll auf Verlangen alle nötigen Unterlagen und Auskünfte
        geben (Art. 15 UZK). Der Unionszollkodex verlangt eine Aufbewahrung von mindestens drei Jahren (Art. 51
        UZK). In Deutschland gilt für Zollunterlagen die längere Frist von zehn Jahren (§ 147 Abs. 1 Nr. 4a,
        Abs. 3 AO).
      </p>
      <div className="beleg">
        {[
          ["Je Sendung", "Zollanmeldung und Bescheid, Handelsrechnung, Packliste, Frachtpapiere, Präferenznachweis"],
          ["Je Kunde", "Vollmacht oder Auftrag, Vereinbarungen zur Vertretung, Schriftverkehr zu Warennummern"],
          ["Je Artikel", "Warenbeschreibung, Begründung der Einreihung, verbindliche Zolltarifauskunft, wenn vorhanden"],
          ["Im Betrieb", "Arbeitsanweisungen für die Zollabfertigung, Bewilligungen, Nachweise über Schulungen"],
        ].map(([n, t], i) => (
          <div key={n} className={`grid gap-x-8 gap-y-1 px-4 py-4 sm:grid-cols-[8rem_1fr] sm:px-6 ${i > 0 ? "border-t border-petrol-line" : ""}`}>
            <p className="feldname pt-1 text-[0.82rem]">{n}</p>
            <p className="text-[0.98rem]">{t}</p>
          </div>
        ))}
      </div>

      <h2>Wie Sie die Zeit vor der Prüfung nutzen</h2>
      <ul>
        <li>
          <strong>Den Prüfungszeitraum selbst durchgehen.</strong> Eine Stichprobe über die eigenen Anmeldungen
          zeigt, was der Prüfer finden wird.
        </li>
        <li>
          <strong>Lücken schließen.</strong> Fehlende Vollmachten, Präferenznachweise und Belege lassen sich oft
          noch beschaffen.
        </li>
        <li>
          <strong>Einen Ansprechpartner benennen,</strong> der dem Prüfer Auskunft gibt, und festlegen, wer was
          herausgibt.
        </li>
        <li>
          <strong>Früh den Berater einbinden.</strong> Finden Sie selbst Fehler zu Ihren Ungunsten, muss vor
          Prüfungsbeginn geklärt sein, wie damit umzugehen ist.
        </li>
      </ul>
      <p>
        Die Stichprobe über die eigenen Anmeldungen ist genau das, was wir anbieten:{" "}
        <Link href="/speditionen">Zoll-Audit für Speditionen</Link>.
      </p>
    </Wissensseite>
  )
}

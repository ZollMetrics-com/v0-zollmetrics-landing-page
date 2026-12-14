import type { Metadata } from "next"
import Link from "next/link"
import { Wissensseite } from "@/components/site/wissen"

const pfad = "/wissen/zollvollmacht"
const titel = "Zollvollmacht: was drinstehen muss"
const einleitung =
  "Die Zollvollmacht ist ein unscheinbares Papier. Fehlt sie oder ist sie ungenau, steht bei einer Nacherhebung die Spedition als Anmelder da und nicht ihr Kunde."

export const metadata: Metadata = {
  title: "Zollvollmacht: Inhalt, direkte und indirekte Vertretung, Aufbewahrung",
  description:
    "Was eine Zollvollmacht enthalten muss, warum die Art der Vertretung hineingehört, was ohne Vollmacht passiert und wie Speditionen sie ablegen sollten.",
  alternates: { canonical: pfad },
}

export default function Seite() {
  return (
    <Wissensseite
      pfad={pfad}
      titel={titel}
      einleitung={einleitung}
      kurz={[
        "Wer für einen anderen anmeldet, muss das angeben und sagen, ob er direkt oder indirekt vertritt.",
        "Ohne Vertretungsmacht gilt der Vertreter als Anmelder in eigener Sache.",
        "Die Vollmacht sollte die Art der Vertretung ausdrücklich nennen und vor der ersten Anmeldung vorliegen.",
        "Der Zoll kann den Nachweis jederzeit verlangen.",
      ]}
    >
      <h2>Wozu die Vollmacht dient</h2>
      <p>
        Ein Zollvertreter muss gegenüber dem Zoll angeben, dass er für Rechnung eines anderen handelt und ob er
        das direkt oder indirekt tut. Die Zollbehörden können verlangen, dass er seine Vertretungsmacht nachweist
        (Art. 19 UZK).
      </p>
      <p>
        Kann er das nicht, gilt er als Person, die im eigenen Namen und in eigener Verantwortung handelt. Für eine
        Spedition heißt das: Sie ist Anmelder und Zollschuldner, auch wenn sie in direkter Vertretung anmelden
        wollte. Die Folgen stehen unter{" "}
        <Link href="/wissen/haftung-spediteur-zollanmeldung">Haftung des Spediteurs bei der Zollanmeldung</Link>.
      </p>

      <h2>Was in eine Zollvollmacht gehört</h2>
      <div className="beleg">
        {[
          ["Vollmachtgeber", "Firma, Anschrift und EORI-Nummer des Kunden"],
          ["Bevollmächtigter", "Firma, Anschrift und EORI-Nummer der Spedition"],
          ["Art der Vertretung", "Direkt oder indirekt, ausdrücklich benannt. Soll beides möglich sein, muss das dastehen."],
          ["Umfang", "Welche Verfahren umfasst sind: Einfuhr, Ausfuhr, Versand. Für einzelne Sendungen oder auf Dauer."],
          ["Untervollmacht", "Ob die Spedition einen weiteren Zollagenten beauftragen darf"],
          ["Geltung", "Beginn, Befristung oder Widerruf"],
          ["Unterschrift", "Einer Person, die den Kunden vertreten darf, mit Namen und Funktion"],
        ].map(([n, t], i) => (
          <div key={n} className={`grid gap-x-8 gap-y-1 px-4 py-4 sm:grid-cols-[10rem_1fr] sm:px-6 ${i > 0 ? "border-t border-petrol-line" : ""}`}>
            <p className="feldname pt-1 text-[0.82rem]">{n}</p>
            <p className="text-[0.98rem]">{t}</p>
          </div>
        ))}
      </div>
      <p>
        Der Unionszollkodex schreibt keine bestimmte Form vor. Weil der Nachweis im Streitfall bei der Spedition
        liegt, ist die schriftliche Vollmacht der Normalfall.
      </p>

      <h2>Die häufigsten Schwachstellen</h2>
      <ul>
        <li>
          <strong>Die Vollmacht deckt die Vertretungsart nicht.</strong> Erteilt ist die direkte Vertretung,
          angemeldet wird indirekt, oder umgekehrt.
        </li>
        <li>
          <strong>Sie kommt zu spät.</strong> Die erste Sendung ist schon abgefertigt, die Vollmacht trägt ein
          späteres Datum.
        </li>
        <li>
          <strong>Sie ist nicht auffindbar.</strong> Der Kunde hat sie vor Jahren gemailt, der Sachbearbeiter ist
          nicht mehr im Haus.
        </li>
        <li>
          <strong>Der Unterzeichner durfte nicht unterschreiben.</strong> Ein Sachbearbeiter des Kunden ohne
          Vertretungsbefugnis.
        </li>
        <li>
          <strong>Der Kunde hat sich geändert.</strong> Umfirmierung, Verschmelzung oder neue EORI-Nummer, die
          alte Vollmacht läuft weiter.
        </li>
      </ul>

      <h2>Wie Speditionen Vollmachten ablegen sollten</h2>
      <ul>
        <li>Je Kunde eine Akte mit Vollmacht, Datum und Vertretungsart, für alle Niederlassungen zugänglich.</li>
        <li>Keine Anmeldung für einen neuen Kunden, bevor die Vollmacht in der Akte liegt.</li>
        <li>Einmal im Jahr durchsehen: Gibt es den Kunden noch in dieser Form, passt die Vertretungsart?</li>
        <li>Zusammen mit den Zollunterlagen aufbewahren. Für die gelten in Deutschland zehn Jahre.</li>
      </ul>
      <p>
        Ein Muster ersetzt nicht die Prüfung, ob die Vollmacht zum eigenen Vertrag mit dem Kunden passt. Lassen
        Sie Ihre Vorlage einmal von einem Anwalt ansehen. Ob zu Ihren Anmeldungen überall die passende Vollmacht
        vorliegt, zeigt eine <Link href="/speditionen">Stichprobe über Ihre Vorgänge</Link>.
      </p>
    </Wissensseite>
  )
}

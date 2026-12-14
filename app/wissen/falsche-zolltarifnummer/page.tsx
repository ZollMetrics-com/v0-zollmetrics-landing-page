import type { Metadata } from "next"
import Link from "next/link"
import { Wissensseite } from "@/components/site/wissen"

const pfad = "/wissen/falsche-zolltarifnummer"
const titel = "Falsche Zolltarifnummer: Folgen und Korrektur"
const einleitung =
  "An der Warennummer hängen Zollsatz, Präferenz, Einfuhrbeschränkungen und Meldepflichten. Stimmt sie nicht, ist entweder zu viel oder zu wenig Zoll gezahlt worden. Beides lässt sich drei Jahre lang korrigieren, in die eine wie in die andere Richtung."

export const metadata: Metadata = {
  title: "Falsche Zolltarifnummer: Folgen, Fristen und Korrektur",
  description:
    "Was passiert bei einer falschen Zolltarifnummer? Erstattung bei zu viel gezahltem Zoll, Nacherhebung bei zu wenig, Fristen nach dem Unionszollkodex und wie sich Fehler vermeiden lassen.",
  alternates: { canonical: pfad },
}

export default function Seite() {
  return (
    <Wissensseite
      pfad={pfad}
      titel={titel}
      einleitung={einleitung}
      kurz={[
        "Zu hoher Zollsatz durch die falsche Nummer: Der zu viel gezahlte Zoll kann in der Regel drei Jahre lang zurückgefordert werden.",
        "Zu niedriger Zollsatz: Der Zoll kann den fehlenden Betrag in der Regel drei Jahre lang nacherheben.",
        "Die Nummer wirkt über den Zollsatz hinaus: Präferenzen, Antidumpingzölle, Genehmigungen und CBAM hängen daran.",
        "Sicherheit für die Zukunft gibt eine verbindliche Zolltarifauskunft. Sie gilt drei Jahre.",
      ]}
    >
      <h2>Was die Zolltarifnummer ist</h2>
      <p>
        Jede Ware, die in die EU eingeführt wird, bekommt eine Warennummer aus dem Zolltarif. Die ersten sechs
        Stellen sind weltweit einheitlich, die EU ergänzt sie auf acht Stellen (Kombinierte Nomenklatur) und für
        die Einfuhr um weitere Stellen. In der deutschen Einfuhranmeldung ist die Nummer elfstellig.
      </p>
      <p>
        Zolltarifnummer, Warennummer, Codenummer und HS-Code meinen im Alltag dasselbe, nur mit unterschiedlich
        vielen Stellen.
      </p>

      <h2>Wie falsche Nummern entstehen</h2>
      <ul>
        <li>
          <strong>Ungenaue Warenbeschreibung.</strong> Auf der Rechnung steht „Kabel“ oder „Ersatzteil“. Wer
          anmeldet, muss raten.
        </li>
        <li>
          <strong>Zeitdruck.</strong> Die Ware steht am Terminal, die Anmeldung muss raus. Übernommen wird die
          Nummer vom letzten Mal oder die vom Lieferanten.
        </li>
        <li>
          <strong>Veraltete Stammdaten.</strong> Die Kombinierte Nomenklatur ändert sich jedes Jahr zum 1. Januar.
          Eine Nummer, die im Vorjahr stimmte, kann weggefallen oder geteilt worden sein.
        </li>
        <li>
          <strong>Derselbe Artikel, verschiedene Nummern.</strong> Mal meldet die eine Niederlassung an, mal die
          andere, und jede reiht anders ein.
        </li>
      </ul>

      <h2>Was eine falsche Nummer auslöst</h2>
      <div className="beleg">
        <div className="grid sm:grid-cols-2">
          <div className="px-4 py-5 sm:px-6">
            <p className="feldname text-[0.82rem]">Zollsatz zu hoch</p>
            <p className="mt-1 font-bold" style={{ fontStretch: "88%" }}>Es wurde zu viel gezahlt</p>
            <p className="mt-2 text-[0.97rem]" style={{ color: "var(--color-ink-soft)" }}>
              Der Betrag kann auf Antrag erstattet werden (Art. 117 UZK). Die Frist beträgt drei Jahre ab
              Mitteilung der Zollschuld (Art. 121 UZK).
            </p>
          </div>
          <div className="border-t border-petrol-line px-4 py-5 sm:border-t-0 sm:border-l sm:px-6">
            <p className="feldname text-[0.82rem]">Zollsatz zu niedrig</p>
            <p className="mt-1 font-bold" style={{ fontStretch: "88%" }}>Es wurde zu wenig gezahlt</p>
            <p className="mt-2 text-[0.97rem]" style={{ color: "var(--color-ink-soft)" }}>
              Der Zoll kann den Unterschied nacherheben, in der Regel drei Jahre ab Entstehen der Zollschuld
              (Art. 103 UZK).
            </p>
          </div>
        </div>
      </div>
      <p>Am Zollsatz allein bleibt es oft nicht. An der Nummer hängt auch,</p>
      <ul>
        <li>ob eine Zollpräferenz aus einem Freihandelsabkommen überhaupt in Frage kommt,</li>
        <li>ob ein Antidumping- oder Ausgleichszoll fällig wird,</li>
        <li>ob die Ware eine Genehmigung braucht oder einem Einfuhrverbot unterliegt,</li>
        <li>ob sie unter den CO₂-Grenzausgleich (CBAM) fällt.</li>
      </ul>
      <p>
        Wurde zu wenig erhoben und war das nicht bloß ein Versehen, kann aus dem Fehler ein Bußgeld- oder
        Strafverfahren werden. Leichtfertige Steuerverkürzung ist eine Ordnungswidrigkeit (§ 378 AO), vorsätzliche
        eine Straftat (§ 370 AO).
      </p>

      <h2>Wie sich der Fehler korrigieren lässt</h2>
      <h3>Solange die Ware noch nicht überlassen ist</h3>
      <p>
        Der Anmelder kann beantragen, Angaben in der Zollanmeldung zu ändern (Art. 173 Abs. 1 UZK). Das geht nicht
        mehr, sobald der Zoll eine Beschau angekündigt oder die Unrichtigkeit selbst festgestellt hat.
      </p>
      <h3>Nach der Überlassung</h3>
      <p>
        Auf Antrag kann die Anmeldung noch innerhalb von drei Jahren nach ihrer Annahme geändert werden (Art. 173
        Abs. 3 UZK). Wurde zu viel gezahlt, kommt daneben der Erstattungsantrag in Betracht.
      </p>
      <h3>Wenn zu wenig gezahlt wurde</h3>
      <p>
        Wer nachträglich erkennt, dass eine Anmeldung unrichtig war und dadurch Abgaben verkürzt wurden, ist in
        der Regel verpflichtet, das unverzüglich anzuzeigen und richtigzustellen (§ 153 AO). Wie und wann das
        geschieht, sollte ein Berater festlegen, bevor etwas an das Hauptzollamt geht.
      </p>
      <p className="randnotiz">
        Die Änderung der Anmeldung kann nur der Anmelder beantragen. Bei indirekter Vertretung ist das die
        Spedition, nicht der Importeur. Mehr dazu unter{" "}
        <Link href="/wissen/haftung-spediteur-zollanmeldung">Haftung des Spediteurs bei der Zollanmeldung</Link>.
      </p>

      <h2>Wie sich falsche Nummern vermeiden lassen</h2>
      <ul>
        <li>
          <strong>Verbindliche Zolltarifauskunft (vZTA) einholen.</strong> Sie legt die Nummer für eine bestimmte
          Ware fest, bindet die Zollbehörden aller Mitgliedstaaten und den Inhaber und gilt drei Jahre (Art. 33
          UZK). Für Anmeldungen, die vorher abgegeben wurden, wirkt sie nicht.
        </li>
        <li>
          <strong>Artikelstamm mit Nummer und Begründung führen.</strong> Zu jedem Artikel gehört die Nummer und
          ein Satz, warum sie passt. Dann meldet jede Niederlassung gleich an.
        </li>
        <li>
          <strong>Zum Jahreswechsel prüfen,</strong> welche Nummern sich geändert haben.
        </li>
        <li>
          <strong>Anmeldungen gegen die Rechnung legen.</strong> Taucht derselbe Artikel unter zwei Nummern auf,
          ist mindestens eine davon falsch.
        </li>
      </ul>
      <p>
        Genau diesen Abgleich übernehmen wir: für Importeure im <Link href="/#erstcheck">Erstcheck</Link>, für
        Speditionen als <Link href="/speditionen">Stichprobe über die eigenen Anmeldungen</Link>.
      </p>
    </Wissensseite>
  )
}

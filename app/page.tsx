import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Beleg } from "@/components/site/beleg"
import { Frist } from "@/components/site/frist"
import { ErstcheckForm } from "@/components/site/erstcheck-form"
import { befunde, BefundZeile, BerichtKopf, BeispielHinweis } from "@/components/site/bericht"
import { site } from "@/lib/site"

const pruefungen = [
  {
    angabe: "Warennummer",
    frage: "Wird derselbe Artikel immer unter derselben Nummer angemeldet?",
    typisch:
      "Ein Kabel läuft in einer Sendung als Ware für die Telekommunikation, in der nächsten als sonstiger Leiter. Der Zollsatz ist nicht derselbe.",
  },
  {
    angabe: "Ursprung und Präferenz",
    frage: "Gab es ein Freihandelsabkommen, das nicht genutzt wurde?",
    typisch:
      "Ware aus Südkorea, Vietnam oder dem Vereinigten Königreich wird zum vollen Zollsatz verzollt, weil bei der Anmeldung der Ursprungsnachweis fehlte.",
  },
  {
    angabe: "Zollwert",
    frage: "Steckt im Zollwert etwas, das nicht hineingehört?",
    typisch:
      "Fracht innerhalb der EU oder Montagekosten werden mitverzollt, weil sie auf der Rechnung nicht getrennt ausgewiesen sind.",
  },
  {
    angabe: "Abrechnung des Spediteurs",
    frage: "Stimmen die weiterberechneten Abgaben mit dem Bescheid überein?",
    typisch:
      "Zoll und Einfuhrumsatzsteuer stehen mit einem anderen Betrag auf der Abrechnung als im Bescheid, oder eine Position taucht zweimal auf.",
  },
  {
    angabe: "Rücksendungen und Reklamationen",
    frage: "Wurde Zoll für Ware gezahlt, die mangelhaft war und zurückging?",
    typisch:
      "Die Ware geht an den Lieferanten zurück, der Zoll bleibt beim Importeur. Hier ist die Frist kürzer, in der Regel ein Jahr.",
  },
  {
    angabe: "Muster über alle Sendungen",
    frage: "Welche Abweichung kehrt bei welchem Artikel oder Lieferanten wieder?",
    typisch: "Ein einzelner Fehler ist selten viel Geld. Derselbe Fehler in 200 Sendungen schon.",
  },
]

const schritte = [
  {
    titel: "Sie laden 3 bis 10 Belege hoch",
    text: "Abgabenbescheide, Handelsrechnungen, Packlisten oder Spediteursabrechnungen. Dazu ein kurzes Formular zu Ihren Importen. Das dauert etwa zehn Minuten.",
    kosten: "0 €",
  },
  {
    titel: "Wir prüfen",
    text: "Unsere Software gleicht die Belege miteinander ab. Jede Abweichung sehen wir selbst durch, bevor sie in Ihr Ergebnis kommt. In der Regel dauert das zwei Werktage.",
    kosten: "0 €",
  },
  {
    titel: "Sie bekommen das Ergebnis",
    text: "Schriftlich, mit einer von drei Aussagen: nichts Auffälliges, mehr Daten nötig oder ein konkreter Prüffall mit Beleg und Begründung.",
    kosten: "0 €",
  },
  {
    titel: "Wenn es sich lohnt: Vollanalyse",
    text: "Wir werten alle Belege aus, für die die Frist noch läuft, und bereiten jeden Fall so auf, dass ein zugelassener Berater ihn beurteilen und den Antrag stellen kann.",
    kosten: "Vorab vereinbart, fällig nur bei Erstattung",
  },
]

const rollen = [
  {
    wer: "Sie",
    was: ["stellen die Belege bereit", "entscheiden, ob ein Antrag gestellt wird", "beauftragen den Berater selbst"],
  },
  {
    wer: "ZollMetrics",
    was: ["gleicht die Belege ab", "findet und belegt Auffälligkeiten", "bereitet die Fälle für den Berater auf"],
  },
  {
    wer: "Ihr Berater",
    was: [
      "beurteilt, ob ein Antrag Aussicht hat",
      "stellt den Erstattungsantrag",
      "vertritt Sie gegenüber dem Hauptzollamt",
    ],
  },
]

const umgang = [
  ["Umfang", "Für den Erstcheck brauchen wir 3 bis 10 Belege, kein Jahresarchiv. Welche das sind, entscheiden Sie."],
  [
    "Zugriff",
    "Ihre Belege sehen nur wir drei und die technischen Dienstleister, über die Upload und Auswertung laufen. An einen Berater geben wir sie nur weiter, wenn Sie das ausdrücklich wollen.",
  ],
  [
    "Speicherort",
    "Der Upload läuft verschlüsselt über den Dienst Uploadcare, die Website bei Vercel. Beides sind US-Anbieter, Daten können also auch außerhalb der EU verarbeitet werden.",
  ],
  ["Löschung", "Nach dem Erstcheck löschen wir Ihre Belege. Wenn Sie es wünschen, sofort."],
  ["Vertraulichkeit", "Auf Wunsch unterschreiben wir vor dem Upload eine Vertraulichkeitsvereinbarung."],
]

const fragen = [
  {
    f: "Brauche ich vorher ein Gespräch?",
    a: `Nein. Das Formular und die Belege reichen. Wenn Sie lieber erst telefonieren, erreichen Sie uns unter ${site.phoneDisplay}.`,
  },
  {
    f: "Welche Belege eignen sich?",
    a: "Abgabenbescheide, Handelsrechnungen, Packlisten und Spediteursabrechnungen aus den letzten zwölf Monaten. Am meisten sehen wir, wenn die Belege zu denselben Sendungen gehören.",
  },
  {
    f: "Was passiert, wenn Sie nichts finden?",
    a: "Dann schreiben wir Ihnen genau das. Es kostet nichts und Sie sind zu nichts verpflichtet.",
  },
  {
    f: "Finden Sie auch Fehler zu meinen Ungunsten?",
    a: "Das kommt vor: Zoll, der zu niedrig angesetzt wurde. Auch das steht im Ergebnis. Was daraus folgt, besprechen Sie mit Ihrem Berater.",
  },
  {
    f: "Muss ich meinen Spediteur wechseln?",
    a: "Nein. Wir ersetzen weder Spediteur noch Zollagent. Viele Fehler lassen sich für die Zukunft mit einer klaren Anweisung an den Dienstleister abstellen.",
  },
  {
    f: "Sind Sie Zollberater?",
    a: "Nein. Wir werten Belege aus und bereiten Prüffälle auf. Ob ein Antrag Aussicht hat, beurteilt ein Steuerberater, Rechtsanwalt oder ein dafür zugelassener Zolldienstleister, und der stellt ihn auch.",
  },
  {
    f: "Garantieren Sie eine Erstattung?",
    a: "Nein. Über eine Erstattung entscheidet das Hauptzollamt. Wir sagen Ihnen, was wir in den Belegen sehen und wie belastbar es ist.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: fragen.map((x) => ({
    "@type": "Question",
    name: x.f,
    acceptedAnswer: { "@type": "Answer", text: x.a },
  })),
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hinweis auf den Warennummern-Check. Kann weg, wenn das Thema 2027 durch ist. */}
        <Link
          href="/warennummern-check-2027"
          className="group block border-b border-marker bg-marker-soft text-ink hover:bg-marker focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
        >
          <span className="wrap flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 text-[0.98rem]">
            <span className="font-bold" style={{ fontStretch: "88%" }}>Neu: Warennummern-Check 2027</span>
            <span>Sind Ihre Zolltarifnummern 2027 noch gültig?</span>
            <span className="font-semibold underline decoration-[1.5px] underline-offset-[0.2em]">Jetzt kostenlos prüfen</span>
          </span>
        </Link>
        {/* Kopf */}
        <section className="wrap grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-20 lg:pb-24">
          <div>
            <h1 className="h-seite">
              <span className="block">Ihr Spediteur meldet an.</span> <span className="block">Wer prüft nach?</span>
            </h1>
            <p className="lauftext mt-7 text-[1.2rem] leading-[1.5]">
              ZollMetrics prüft Ihre Einfuhrbelege auf zu viel gezahlten Zoll: falsche Warennummern, nicht genutzte
              Präferenzen, zu hoch angesetzte Zollwerte. Für den Erstcheck genügen 3 bis 10 Belege. Er kostet nichts.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/#erstcheck" className="knopf knopf-haupt">
                Erstcheck starten
              </Link>
              <Link href="/beispielbericht" className="verweis">
                Beispielbericht ansehen
              </Link>
            </div>
            <p className="mt-6 text-[0.95rem] text-ink-soft">
              Ohne Vorgespräch und ohne Vertrag. Das Ergebnis kommt in der Regel nach zwei Werktagen.
            </p>
          </div>
          <Beleg />
        </section>

        {/* Warum */}
        <section className="bg-petrol-deep text-white">
          <div className="wrap abschnitt grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="h-abschnitt">Bezahlt, abgelegt, nie wieder angesehen</h2>
              <div className="mt-6 max-w-xl space-y-4 text-white/85">
                <p>
                  In vielen Betrieben läuft es so: Der Spediteur oder Zollagent meldet die Ware an, oft unter
                  Zeitdruck und mit den Angaben, die gerade vorliegen. Der Bescheid kommt in die Buchhaltung, wird
                  bezahlt und abgelegt.
                </p>
                <p>
                  Ob Warennummer, Zollwert und Präferenz stimmen, sieht danach niemand mehr nach. Ein Fehler
                  wiederholt sich dann bei jeder Sendung desselben Artikels, und mit jedem Monat fällt ein Teil davon
                  aus der Frist.
                </p>
              </div>
            </div>
            <Frist />
          </div>
        </section>

        {/* Was wir prüfen */}
        <section id="pruefung" className="wrap abschnitt">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="h-abschnitt">Was wir in Ihren Belegen prüfen</h2>
              <p className="lauftext mt-5">
                Wir legen Bescheid, Handelsrechnung und Spediteursabrechnung nebeneinander, Sendung für Sendung. Die
                Software findet die Abweichungen. Bevor eine davon in Ihr Ergebnis kommt, hat sie einer von uns
                angesehen.
              </p>
              <p className="lauftext mt-5">
                Sie möchten selbst anfangen?{" "}
                <Link href="/wissen/zollanmeldung-einfuhr" className="verweis">Eine Einfuhr Schritt für Schritt prüfen</Link>
              </p>
            </div>
            <div className="beleg">
              {pruefungen.map((p, i) => (
                <div
                  key={p.angabe}
                  className={`grid gap-x-8 gap-y-1 px-4 py-5 sm:grid-cols-[11rem_1fr] sm:px-6 ${
                    i > 0 ? "border-t border-petrol-line" : ""
                  }`}
                >
                  <p className="feldname pt-1 text-[0.82rem]">{p.angabe}</p>
                  <div>
                    <h3 className="h-klein">{p.frage}</h3>
                    <p className="mt-2 text-[0.98rem] text-ink-soft">{p.typisch}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ablauf und Kosten */}
        <section id="ablauf" className="border-y border-petrol-line bg-white">
          <div className="wrap abschnitt">
            <h2 className="h-abschnitt">Vom Upload zum Ergebnis</h2>
            <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {schritte.map((s, i) => (
                <li key={s.titel} className="flex flex-col border-t-[3px] border-petrol pt-4">
                  <span className="font-mono text-[0.95rem] font-medium text-petrol">{i + 1}</span>
                  <h3 className="h-klein mt-1">{s.titel}</h3>
                  <p className="mt-3 flex-1 text-[0.97rem] text-ink-soft">{s.text}</p>
                  <p className="mt-5 border-t border-petrol-line pt-3 lg:min-h-[5.2rem]">
                    <span className="feldname">Kosten</span>
                    <span className="font-semibold">{s.kosten}</span>
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div id="kosten">
                <h3 className="text-[1.6rem]">Was es kostet</h3>
                <div className="lauftext mt-4 space-y-4">
                  <p>
                    <strong>Der Erstcheck ist kostenlos</strong> und verpflichtet Sie zu nichts.
                  </p>
                  <p>
                    Für eine Vollanalyse vereinbaren wir vorher schriftlich einen Anteil an der Erstattung. Er wird
                    nur fällig, wenn Sie tatsächlich Geld vom Zoll zurückbekommen. <strong>Kommt nichts zurück,
                    zahlen Sie uns nichts.</strong>
                  </p>
                  <p>
                    Das Honorar des Beraters, der den Antrag stellt, ist davon getrennt. Sie vereinbaren es direkt
                    mit ihm.
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-[1.6rem]">Wer was macht</h3>
                <div className="mt-5 grid gap-6 sm:grid-cols-3">
                  {rollen.map((r) => (
                    <div key={r.wer} className="border-t border-petrol-line pt-3">
                      <p className="font-bold" style={{ fontStretch: "88%" }}>{r.wer}</p>
                      <ul className="mt-2 space-y-2 text-[0.97rem] text-ink-soft">
                        {r.was.map((w) => <li key={w}>{w}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-[0.95rem] text-ink-soft">
                  Berater kann Ihr Steuerberater sein, ein Rechtsanwalt oder ein dafür zugelassener Zolldienstleister.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Beispielbericht */}
        <section className="wrap abschnitt grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="h-abschnitt">So sieht ein Ergebnis aus</h2>
            <p className="lauftext mt-5">
              Sie bekommen einen Bericht, kein Verkaufsgespräch: welche Belege wir geprüft haben, was aufgefallen ist,
              worauf wir das stützen und was noch zu klären wäre. Steht nichts Auffälliges drin, steht auch das drin.
            </p>
            <Link href="/beispielbericht" className="knopf knopf-rand mt-7">
              Ganzen Beispielbericht ansehen
            </Link>
          </div>
          <div className="beleg">
            <BeispielHinweis />
            <div className="px-4 py-4 sm:px-6">
              <p className="text-[1.3rem] font-bold" style={{ fontStretch: "84%" }}>Ergebnis des Erstchecks</p>
            </div>
            <BerichtKopf />
            <BefundZeile b={befunde[0]} kurz />
            <BefundZeile b={befunde[1]} kurz />
          </div>
        </section>

        {/* Für wen */}
        <section id="passt" className="border-y border-petrol-line bg-white">
          <div className="wrap abschnitt">
            <h2 className="h-abschnitt">Für wen sich der Erstcheck lohnt</h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2 lg:gap-20">
              <div>
                <h3 className="h-klein border-b-[3px] border-petrol pb-3">Er lohnt sich, wenn</h3>
                <ul className="text-[1.02rem]">
                  {[
                    "Sie regelmäßig Ware aus Ländern außerhalb der EU einführen",
                    "Sie wiederholt bei denselben Lieferanten bestellen",
                    "ein Spediteur oder Zollagent für Sie anmeldet und im Haus niemand nachprüft",
                    "Sie an Ihre Bescheide und Rechnungen herankommen",
                  ].map((x) => (
                    <li key={x} className="border-b border-petrol-line py-3.5">{x}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.95rem] text-ink-soft">
                  Das sind zum Beispiel Onlinehändler mit eigenem Import und Händler für Ersatzteile oder
                  Elektronikzubehör.
                </p>
              </div>
              <div>
                <h3 className="h-klein border-b-[3px] border-petrol-line pb-3 text-ink-soft">Er lohnt sich nicht, wenn</h3>
                <ul className="text-[1.02rem] text-ink-soft">
                  {[
                    "Sie nur einzelne Importe ohne Wiederholung haben",
                    "Ihre Importmengen sehr klein sind",
                    "Sie keinen Zugriff auf Ihre Bescheide haben",
                    "Sie sofort Rechtsrat brauchen, etwa weil gerade eine Zollprüfung läuft. Dann gehören Sie direkt zu einem Anwalt oder Steuerberater.",
                  ].map((x) => (
                    <li key={x} className="border-b border-petrol-line py-3.5">{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Umgang mit Belegen */}
        <section id="belege" className="wrap abschnitt grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="h-abschnitt">Was mit Ihren Belegen passiert</h2>
            <p className="lauftext mt-5">
              Zollbelege zeigen Lieferanten, Preise und Mengen. Deshalb hier ohne Umschweife, wie wir damit umgehen.
              Die Einzelheiten stehen in der{" "}
              <Link href="/datenschutz" className="verweis">Datenschutzerklärung</Link>.
            </p>
          </div>
          <dl className="beleg">
            {umgang.map(([name, text], i) => (
              <div
                key={name}
                className={`grid gap-x-8 gap-y-1 px-4 py-4 sm:grid-cols-[9rem_1fr] sm:px-6 ${
                  i > 0 ? "border-t border-petrol-line" : ""
                }`}
              >
                <dt className="feldname pt-1 text-[0.82rem]">{name}</dt>
                <dd className="text-[0.98rem]">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Über uns */}
        <section id="ueber-uns" className="bg-petrol-tint">
          <div className="wrap abschnitt grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="h-abschnitt">Wer hinter ZollMetrics steht</h2>
              <ul className="mt-7 border-b border-petrol-line">
                {site.partners.map((name) => (
                  <li
                    key={name}
                    className="border-t border-petrol-line py-3 text-[1.5rem] font-bold"
                    style={{ fontStretch: "84%" }}
                  >
                    {name}
                  </li>
                ))}
              </ul>
              <p className="lauftext mt-6">
                Wir sind drei Gesellschafter. Die Software, die Ihre Belege abgleicht, haben wir selbst gebaut, und
                jedes Ergebnis geht über den Tisch von einem von uns. ZollMetrics ist in der Pilotphase. Deshalb
                arbeiten wir zurzeit mit wenigen Unternehmen gleichzeitig.
              </p>
            </div>
            <div className="lg:pt-2">
              <h3 className="text-[1.6rem]">Was wir nicht sind</h3>
              <div className="lauftext mt-4 space-y-4">
                <p>
                  Wir sind keine Steuerberater und keine Rechtsanwälte, und wir leisten keine Rechts-, Steuer- oder
                  Zollberatung. Wir stellen keine Anträge beim Zoll und vertreten Sie dort nicht.
                </p>
                <p>
                  Wir versprechen auch keine Erstattung. Ob Geld zurückkommt, entscheidet das Hauptzollamt. Was Sie
                  von uns bekommen, ist eine saubere Auswertung Ihrer Belege, mit der ein Berater arbeiten kann.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Fragen */}
        <section id="fragen" className="wrap abschnitt grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="h-abschnitt">Häufige Fragen</h2>
          <div>
            {fragen.map((x) => (
              <details key={x.f} className="frage">
                <summary>{x.f}</summary>
                <p>{x.a}</p>
              </details>
            ))}
            <p className="lauftext mt-6">
              Mehr zur <Link href="/wissen/falsche-zolltarifnummer" className="verweis">falschen Zolltarifnummer</Link>, zur{" "}
              <Link href="/wissen/zoll-erstattung-beantragen" className="verweis">Zollerstattung</Link> und zum{" "}
              <Link href="/wissen" className="verweis">Vergleich von Zollsätzen</Link>.
            </p>
          </div>
        </section>

        {/* Erstcheck */}
        <section id="erstcheck" className="scroll-mt-20 border-t border-petrol-line bg-white">
          <div className="wrap abschnitt grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="h-abschnitt">Erstcheck starten</h2>
              <p className="lauftext mt-5">
                Drei kurze Schritte, etwa zehn Minuten. Sie brauchen 3 bis 10 Belege als Datei, zum Beispiel:
              </p>
              <ul className="mt-4 max-w-md border-b border-petrol-line text-[0.98rem]">
                {["Abgabenbescheide", "Handelsrechnungen", "Packlisten", "Abrechnungen Ihres Spediteurs"].map((x) => (
                  <li key={x} className="border-t border-petrol-line py-2.5">{x}</li>
                ))}
              </ul>
              <p className="mt-6 text-[0.97rem] text-ink-soft">
                Lieber erst sprechen? Rufen Sie an:{" "}
                <a href={`tel:${site.phoneHref}`} className="verweis whitespace-nowrap">{site.phoneDisplay}</a>
                {site.email && (
                  <>
                    {" "}oder schreiben Sie an{" "}
                    <a href={`mailto:${site.email}`} className="verweis">{site.email}</a>
                  </>
                )}
                .
              </p>
            </div>
            <ErstcheckForm />
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { seite } from "@/lib/wissen"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Zoll-Audit für Speditionen: eigene Zollanmeldungen prüfen lassen",
  description:
    "Für Speditionen mit Zollabfertigung: Wir gleichen Ihre Zollanmeldungen stichprobenweise mit Rechnung und Packliste ab und zeigen wiederkehrende Fehler, bevor eine Zollprüfung sie findet. Erstcheck kostenlos.",
  alternates: { canonical: "/speditionen" },
}

const pruefungen = [
  {
    angabe: "Warennummer",
    frage: "Läuft derselbe Artikel immer unter derselben Nummer?",
    typisch:
      "Zwei Sachbearbeiter, zwei Niederlassungen, zwei Nummern für dasselbe Teil. Mindestens eine davon ist falsch.",
  },
  {
    angabe: "Ursprung und Präferenz",
    frage: "Passt die beantragte Präferenz zum Nachweis in der Akte?",
    typisch:
      "Die Präferenz ist beantragt, die Ursprungserklärung auf der Rechnung fehlt oder ist unvollständig. Bei einer Prüfung wird der volle Zollsatz nacherhoben.",
  },
  {
    angabe: "Zollwert",
    frage: "Stimmt der angemeldete Wert mit Rechnung und Lieferbedingung überein?",
    typisch:
      "Frachtkosten bis zur EU-Grenze fehlen im Zollwert, oder es wurde der Betrag einer Teilrechnung angemeldet.",
  },
  {
    angabe: "Menge und Gewicht",
    frage: "Decken sich Anmeldung, Rechnung und Packliste?",
    typisch: "Die Packliste nennt 40 Kartons, angemeldet sind 4. Ein Tippfehler, der in keiner Kontrolle auffiel.",
  },
  {
    angabe: "Abrechnung an den Kunden",
    frage: "Stehen dieselben Abgaben auf Ihrer Rechnung wie im Bescheid?",
    typisch: "Zoll oder Einfuhrumsatzsteuer wurden mit einem anderen Betrag weiterberechnet als festgesetzt.",
  },
  {
    angabe: "Muster über alle Vorgänge",
    frage: "Welcher Fehler kehrt bei welchem Kunden oder Artikel wieder?",
    typisch: "Der einzelne Fall ist klein. Wichtig ist, ob er einmal vorkommt oder in jeder Sendung.",
  },
]

const wege = [
  {
    name: "Stichprobe über Ihre eigenen Anmeldungen",
    text: "Sie geben uns Anmeldungen mit den zugehörigen Rechnungen und Packlisten. Wir gleichen sie ab und schreiben Ihnen auf, was auffällt, wie oft es vorkommt und bei welchem Kunden. Einmalig oder in festen Abständen.",
    fuer: "Für Speditionen, die wissen wollen, wo sie stehen, bevor der Zoll fragt.",
  },
  {
    name: "Erstcheck als Angebot an Ihre Kunden",
    text: "Ihre Importkunden fragen, ob sie zu viel Zoll zahlen? Sie können sie an uns verweisen. Wir prüfen deren Belege und bereiten Erstattungsfälle so auf, dass ein Berater den Antrag stellen kann.",
    fuer: "Für Speditionen, die ihren Kunden mehr bieten wollen als die Abfertigung.",
  },
]

const fragen = [
  {
    f: "Ersetzen Sie unsere Zollabteilung?",
    a: "Nein. Wir melden nichts an und greifen nicht in Ihre Abläufe ein. Wir sehen uns fertige Anmeldungen an und sagen Ihnen, was nicht zusammenpasst.",
  },
  {
    f: "Welche Belege brauchen Sie?",
    a: "Je Sendung die Zollanmeldung oder den Abgabenbescheid, die Handelsrechnung und, wenn vorhanden, die Packliste. Für den Erstcheck reichen bis zu 10 Belege, am besten zu denselben Sendungen.",
  },
  {
    f: "Die Belege enthalten Daten unserer Kunden. Dürfen wir die weitergeben?",
    a: "Das müssen Sie anhand Ihrer Verträge selbst klären. Auf Wunsch unterschreiben wir vor dem Upload eine Vertraulichkeitsvereinbarung. Namen und Anschriften, die wir für den Abgleich nicht brauchen, können Sie schwärzen.",
  },
  {
    f: "Was passiert, wenn Sie Fehler zu unseren Ungunsten finden?",
    a: "Dann stehen sie im Ergebnis, mit Beleg. Ob und wie etwas gegenüber dem Hauptzollamt zu berichtigen ist, klären Sie mit Ihrem Steuerberater oder Anwalt. Wir melden nichts an den Zoll.",
  },
  {
    f: "Was kostet das?",
    a: "Der Erstcheck kostet nichts. Was eine größere Stichprobe oder eine regelmäßige Prüfung kostet, vereinbaren wir vorher schriftlich mit Ihnen.",
  },
  {
    f: "Sind Sie Zollberater?",
    a: "Nein. Wir werten Belege aus und bereiten Auffälligkeiten auf. Rechts-, Steuer- oder Zollberatung leisten wir nicht.",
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

function Zelle({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="zelle">
      <span className="feldname">{name}</span>
      <span className="feldwert text-[0.8rem] sm:text-[0.9rem]">{children}</span>
    </div>
  )
}

function Anmeldung() {
  return (
    <figure className="beleg">
      <figcaption className="sr-only">
        Beispiel mit erfundenen Daten: Auszug aus einer Zollanmeldung. Als Anmelder ist die Spedition eingetragen,
        als Art der Vertretung „indirekt“. Beide Felder sind markiert, weil die Spedition damit selbst Zollschuldner
        ist.
      </figcaption>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-3 py-3">
        <span className="text-[1.05rem] font-bold" style={{ fontStretch: "84%" }}>Zollanmeldung, Auszug</span>
        <span className="text-[0.78rem] font-semibold text-ink-soft" style={{ fontStretch: "88%" }}>
          Beispiel, Daten erfunden
        </span>
      </div>
      <div aria-hidden="true">
        <div className="grid grid-cols-2">
          <Zelle name="Anmelder">
            <span className="marker" style={{ ["--ab" as string]: "0.6s" }}>Spedition Muster GmbH</span>
          </Zelle>
          <Zelle name="Art der Vertretung">
            <span className="marker" style={{ ["--ab" as string]: "1s" }}>indirekt</span>
          </Zelle>
        </div>
        <div className="grid grid-cols-2">
          <Zelle name="Einführer">Importkunde GmbH</Zelle>
          <Zelle name="Verfahren">4000</Zelle>
        </div>
        <div className="zelle bg-petrol-tint">
          <span className="feldname">Position 1</span>
          <span className="feldwert text-[0.8rem] sm:text-[0.9rem]">Kugellager, Außendurchmesser 32 mm</span>
        </div>
        <div className="grid grid-cols-3">
          <Zelle name="Warennummer">8482 10 90</Zelle>
          <Zelle name="Zollwert">26.300,00 €</Zelle>
          <Zelle name="Zollsatz">8 %</Zelle>
        </div>
        <div className="border-t border-petrol-line px-3 py-2.5">
          <p className="randnotiz">
            Anmelder ist die Spedition. Sie schuldet den Zoll damit selbst, gemeinsam mit dem Kunden.
          </p>
        </div>
      </div>
    </figure>
  )
}

export default function Speditionen() {
  return (
    <>
      <Header />
      <main>
        {/* Kopf */}
        <section className="wrap grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-20 lg:pb-24">
          <div>
            <p className="font-semibold text-petrol" style={{ fontStretch: "92%" }}>Zoll-Audit für Speditionen</p>
            <h1 className="h-seite mt-3">
              <span className="block">Wer indirekt anmeldet,</span> <span className="block">schuldet mit.</span>
            </h1>
            <p className="lauftext mt-7 text-[1.2rem] leading-[1.5]">
              ZollMetrics legt die Zollanmeldungen Ihrer Spedition neben Rechnung und Packliste und zeigt Ihnen,
              welche Fehler sich wiederholen. Bevor eine Zollprüfung sie findet und drei Jahre auf einmal
              nacherhebt.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/#erstcheck" className="knopf knopf-haupt">Erstcheck starten</Link>
              <a href={`tel:${site.phoneHref}`} className="verweis whitespace-nowrap">
                Anrufen: {site.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-[0.95rem] text-ink-soft">
              Bis zu 10 Belege, kostenlos und ohne Vertrag. Das Ergebnis kommt in der Regel nach zwei Werktagen.
            </p>
          </div>
          <Anmeldung />
        </section>

        {/* Warum */}
        <section className="bg-petrol-deep text-white">
          <div className="wrap abschnitt grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="h-abschnitt">Ihr Name steht auf der Anmeldung</h2>
              <div className="mt-6 max-w-xl space-y-4 text-white/85">
                <p>
                  Melden Sie in indirekter Vertretung an, sind Sie Anmelder und schulden die Abgaben gemeinsam mit
                  Ihrem Kunden. Das Hauptzollamt kann sich den ganzen Betrag bei Ihnen holen.
                </p>
                <p>
                  Auch in direkter Vertretung sind Sie nicht außen vor: Fehlt die Vollmacht, gelten Sie als
                  Anmelder in eigener Sache. Und ein Kunde, der nachzahlen muss, fragt als Erstes, wer die Anmeldung
                  geschrieben hat.
                </p>
                <p>
                  <Link href="/wissen/haftung-spediteur-zollanmeldung" className="font-semibold text-white underline underline-offset-4">
                    Haftung bei der Zollanmeldung im Einzelnen
                  </Link>
                </p>
              </div>
            </div>
            <div>
              <p className="text-[1.6rem] font-bold leading-tight sm:text-[1.9rem]" style={{ fontStretch: "86%" }}>
                Jede Anmeldung bleibt <span className="text-marker">drei Jahre</span> offen.
              </p>
              <p className="mt-6 max-w-md text-white/85">
                So lange kann der Zoll eine Zollschuld in der Regel nachträglich mitteilen (Art. 103
                Unionszollkodex). Ein Fehler, der in jeder Sendung desselben Artikels steckt, kommt dann in einem
                einzigen Bescheid zurück.
              </p>
              <p className="mt-4 max-w-md text-[0.95rem] text-white/75">
                Die Abfertigung läuft unter Zeitdruck und mit den Angaben, die der Kunde geliefert hat. Nachgesehen
                wird danach selten. Dafür fehlt im Tagesgeschäft schlicht die Zeit.
              </p>
            </div>
          </div>
        </section>

        {/* Was wir prüfen */}
        <section id="pruefung" className="wrap abschnitt">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="h-abschnitt">Was wir in Ihren Anmeldungen prüfen</h2>
              <p className="lauftext mt-5">
                Wir legen Anmeldung, Handelsrechnung und Packliste nebeneinander, Sendung für Sendung. Unsere
                Software findet die Abweichungen. Bevor eine davon in Ihr Ergebnis kommt, hat sie einer von uns
                angesehen.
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

        {/* Zwei Wege */}
        <section className="border-y border-petrol-line bg-white">
          <div className="wrap abschnitt">
            <h2 className="h-abschnitt">Zwei Wege, mit uns zu arbeiten</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-16">
              {wege.map((w) => (
                <div key={w.name} className="flex flex-col border-t-[3px] border-petrol pt-4">
                  <h3 className="h-klein">{w.name}</h3>
                  <p className="mt-3 flex-1 text-ink-soft">{w.text}</p>
                  <p className="mt-5 border-t border-petrol-line pt-3 text-[0.97rem] font-semibold">{w.fuer}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <h3 className="text-[1.6rem]">Was Sie bekommen</h3>
                <div className="lauftext mt-4 space-y-4">
                  <p>
                    Einen schriftlichen Bericht: welche Vorgänge wir geprüft haben, was aufgefallen ist, worauf wir
                    das stützen und wie oft es vorkommt. Ist nichts auffällig, steht auch das drin.
                  </p>
                  <p>
                    <Link href="/beispielbericht" className="verweis">So sieht ein Bericht aus</Link>
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-[1.6rem]">Was es kostet</h3>
                <div className="lauftext mt-4 space-y-4">
                  <p>
                    <strong>Der Erstcheck ist kostenlos</strong> und verpflichtet Sie zu nichts.
                  </p>
                  <p>
                    Für eine größere Stichprobe oder eine regelmäßige Prüfung vereinbaren wir den Preis vorher
                    schriftlich. Er richtet sich nach der Zahl der Vorgänge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Was wir nicht sind */}
        <section className="bg-petrol-tint">
          <div className="wrap abschnitt grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="h-abschnitt">Was wir nicht tun</h2>
              <div className="lauftext mt-6 space-y-4">
                <p>
                  Wir melden nicht an, wir ersetzen weder Ihre Zollabteilung noch Ihre Zollsoftware, und wir melden
                  nichts an den Zoll. Was mit einem Ergebnis geschieht, entscheiden Sie.
                </p>
                <p>
                  Wir sind keine Steuerberater und keine Rechtsanwälte und leisten keine Rechts-, Steuer- oder
                  Zollberatung. Muss etwas gegenüber dem Hauptzollamt berichtigt werden, gehört das zu einem
                  Berater, den Sie selbst beauftragen.
                </p>
              </div>
            </div>
            <div className="lg:pt-2">
              <h3 className="text-[1.6rem]">Wer hinter ZollMetrics steht</h3>
              <p className="lauftext mt-4">
                Drei Gesellschafter: {site.partners.join(", ")}. Die Software, die Ihre Belege abgleicht, haben wir
                selbst gebaut. ZollMetrics ist in der Pilotphase, deshalb arbeiten wir zurzeit mit wenigen
                Unternehmen gleichzeitig.
              </p>
              <p className="mt-4">
                <Link href="/#ueber-uns" className="verweis">Mehr über uns</Link>
              </p>
            </div>
          </div>
        </section>

        {/* Fragen */}
        <section id="fragen" className="wrap abschnitt grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="h-abschnitt">Fragen von Speditionen</h2>
          <div>
            {fragen.map((x) => (
              <details key={x.f} className="frage">
                <summary>{x.f}</summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Abschluss */}
        <section className="border-t border-petrol-line bg-white">
          <div className="wrap abschnitt grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="h-abschnitt">Mit 10 Belegen anfangen</h2>
              <p className="lauftext mt-5">
                Laden Sie Anmeldungen und Rechnungen zu einigen Sendungen hoch. Schreiben Sie im Formular dazu, dass
                Sie als Spedition anfragen. Oder rufen Sie an, dann besprechen wir, welche Vorgänge sich eignen.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href="/#erstcheck" className="knopf knopf-haupt">Erstcheck starten</Link>
                <a href={`tel:${site.phoneHref}`} className="verweis whitespace-nowrap">
                  Anrufen: {site.phoneDisplay}
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-[1.6rem]">Zum Nachlesen</h3>
              <ul className="mt-4 border-b border-petrol-line">
                {(["haftung-spediteur-zollanmeldung", "zollvollmacht", "zollanmeldung-einfuhr", "zollanmeldung-korrigieren", "zollpruefung-ablauf"] as const).map(seite).map((w) => (
                  <li key={w.href} className="border-t border-petrol-line py-4">
                    <Link href={w.href} className="verweis">{w.titel}</Link>
                    <p className="mt-1 text-[0.97rem] text-ink-soft">{w.kurz}</p>
                  </li>
                ))}
              </ul>
              <Link href="/wissen" className="verweis mt-5 inline-block">Alle Wissensartikel</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  )
}

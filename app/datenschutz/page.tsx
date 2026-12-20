import type { Metadata } from "next"
import { Rechtsseite } from "@/components/site/rechtsseite"
import { site, partnerList } from "@/lib/site"

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  alternates: { canonical: "/datenschutz" },
}

function Kontakt() {
  return (
    <>
      Telefon <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>
      {site.email && (
        <>
          {" "}oder E-Mail <a href={`mailto:${site.email}`}>{site.email}</a>
        </>
      )}
    </>
  )
}

export default function Datenschutz() {
  return (
    <Rechtsseite titel="Datenschutzerklärung">
      <h2>1. Wer verantwortlich ist</h2>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website ist ZollMetrics, eine Gesellschaft bürgerlichen
        Rechts der Gesellschafter {partnerList}
        {site.address.length > 0 && <>, {site.address.join(", ")}</>}. Sie erreichen uns per <Kontakt />.
      </p>

      <h2>2. Wenn Sie die Website aufrufen</h2>
      <p>
        Die Website wird bei <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, USA, betrieben.
        Beim Aufruf verarbeitet Vercel technisch notwendige Daten, zum Beispiel IP-Adresse, Zeitpunkt, aufgerufene
        Seite und Angaben zu Browser und Gerät. Das ist nötig, um die Seite auszuliefern und sicher zu betreiben
        (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      <p>
        Für eine einfache Reichweitenmessung nutzen wir <strong>Vercel Web Analytics</strong>. Der Dienst setzt keine
        Cookies und wertet Aufrufe nur zusammengefasst aus (Art. 6 Abs. 1 lit. f DSGVO). Die Schriften der Website
        liefern wir selbst aus, es werden dafür keine Daten an Dritte übertragen. Cookies zu Werbe- oder
        Trackingzwecken setzen wir nicht.
      </p>

      <h2>3. Wenn Sie einen Erstcheck anfragen</h2>
      <p>Über das Formular verarbeiten wir:</p>
      <ul>
        <li>
          <strong>Kontaktdaten:</strong> Name, geschäftliche E-Mail-Adresse, Unternehmen, auf Wunsch Website und
          Funktion
        </li>
        <li>
          <strong>Angaben zu Ihren Importen:</strong> Anzahl der Vorgänge, Warenwert, Herkunftsländer, Warengruppen,
          auf Wunsch Zolldienstleister und letzte Zollprüfung
        </li>
        <li>
          <strong>Belege, die Sie hochladen:</strong> zum Beispiel Abgabenbescheide, Handelsrechnungen, Packlisten und
          Spediteursabrechnungen. Sie können personenbezogene Daten enthalten, etwa Namen von Ansprechpartnern
        </li>
      </ul>
      <p>
        Wir nutzen diese Daten, um den Erstcheck durchzuführen und Ihnen das Ergebnis mitzuteilen (Art. 6 Abs. 1 lit. b
        DSGVO, vorvertragliche Maßnahmen, sowie Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO, die Sie im Formular
        erteilen und jederzeit widerrufen können). Bitte laden Sie nur Belege hoch, die Sie weitergeben dürfen, und
        für den Erstcheck nur eine Auswahl.
      </p>

      <h2>4. Wenn Sie uns schreiben</h2>
      <p>
        Wenn Sie das Kontaktformular nutzen oder uns eine E-Mail schicken, verarbeiten wir Ihre Angaben, um Ihre
        Anfrage zu beantworten: Name, E-Mail-Adresse, Ihre Nachricht und, wenn Sie sie angeben, Unternehmen und
        Telefonnummer (Art. 6 Abs. 1 lit. b DSGVO, vorvertragliche Maßnahmen, sonst Art. 6 Abs. 1 lit. f DSGVO, unser
        Interesse an der Beantwortung von Anfragen).
      </p>
      <p>
        Nach dem Absenden eines Formulars erhalten Sie eine automatische Eingangsbestätigung an die angegebene
        E-Mail-Adresse. Sie enthält keine Ihrer Angaben.
      </p>
      <p>
        <strong>Checkliste Zollprüfung:</strong> Wenn Sie die Checkliste anfordern, nutzen wir Ihre E-Mail-Adresse,
        um Ihnen die PDF zu schicken (Art. 6 Abs. 1 lit. b DSGVO). Zu anderen Zwecken schreiben wir Sie nur an, wenn
        Sie dort zusätzlich das Häkchen zur Kontaktaufnahme gesetzt haben (Art. 6 Abs. 1 lit. a DSGVO). Diese
        Einwilligung können Sie jederzeit widerrufen, eine kurze Nachricht an uns genügt.
      </p>
      <p>
        Das Fenster, das die Checkliste anbietet, merkt sich im Speicher Ihres Browsers für 30 Tage, dass Sie es
        geschlossen oder genutzt haben, damit es nicht bei jedem Seitenaufruf erneut erscheint. Gespeichert wird nur
        ein Zeitpunkt, keine Angabe zu Ihrer Person. Es findet keine Auswertung statt.
      </p>

      <h2>5. Dienstleister für Upload, Versand und Auswertung</h2>
      <ul>
        <li>
          <strong>Uploadcare Inc., USA:</strong> nimmt die hochgeladenen Dateien entgegen und speichert sie. Dabei
          fallen Dateiname, technische Angaben zur Datei, Zeitpunkt und ein Abruflink an. Der Abruflink ist nicht
          erratbar, aber nicht zusätzlich durch ein Passwort geschützt.
        </li>
        <li>
          <strong>E-Mail:</strong> Ihre Formularangaben und die Abruflinks gehen per E-Mail an uns, die
          Eingangsbestätigung geht an Sie. Unser Postfach liegt bei <strong>Zoho Mail</strong> (Zoho Corporation
          B.V., Niederlande) in Rechenzentren in der Europäischen Union.
        </li>
        <li>
          <strong>Auswertung:</strong> Die Belege werten wir mit eigener Software aus. Soweit wir dafür technische
          Dienstleister einsetzen, verarbeiten sie die Daten in unserem Auftrag.
        </li>
      </ul>
      <p>
        Vercel und Uploadcare sind Anbieter aus den USA. Daten können deshalb auch außerhalb der Europäischen Union
        verarbeitet werden. Die Übermittlung stützt sich auf den Angemessenheitsbeschluss der EU-Kommission zum
        EU-US Data Privacy Framework, soweit der Anbieter danach zertifiziert ist, sonst auf Standardvertragsklauseln.
      </p>

      <h2>6. Weitergabe</h2>
      <p>
        Wir geben Ihre Daten und Belege nicht an Dritte weiter, außer an die genannten Dienstleister, wenn Sie es
        ausdrücklich wünschen (zum Beispiel an Ihren Berater) oder wenn wir gesetzlich dazu verpflichtet sind.
      </p>

      <h2>7. Wie lange wir speichern</h2>
      <p>
        Belege löschen wir nach Abschluss des Erstchecks, bei einer anschließenden Zusammenarbeit nach deren Abschluss,
        auf Ihren Wunsch auch früher. Kontaktdaten speichern wir höchstens zwölf Monate nach dem letzten Kontakt,
        soweit keine gesetzlichen Aufbewahrungspflichten bestehen.
      </p>

      <h2>8. Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
        Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Eine Einwilligung können Sie
        jederzeit mit Wirkung für die Zukunft widerrufen. Dafür genügt eine Nachricht an uns: <Kontakt />.
      </p>
      <p>
        Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel bei der Behörde an
        Ihrem Wohnort oder Arbeitsort (Art. 77 DSGVO).
      </p>

      <h2>9. Änderungen</h2>
      <p>Wir passen diese Erklärung an, wenn sich die Website oder die Rechtslage ändert. Es gilt die Fassung auf dieser Seite.</p>

      <p>Stand: {site.legalUpdated}</p>
    </Rechtsseite>
  )
}

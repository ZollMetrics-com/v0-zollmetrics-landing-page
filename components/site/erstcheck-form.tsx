"use client"

import { useRef, useState } from "react"
import { uploadFile } from "@uploadcare/upload-client"
import { site } from "@/lib/site"

type Status = "idle" | "uploading" | "success" | "error"

interface FormData {
  vorname: string
  nachname: string
  email: string
  unternehmen: string
  website: string
  rolle: string
  importvorgaenge: string
  importvolumen: string
  herkunftslaender: string
  warengruppen: string
  zolldienstleister: string
  letzteZollpruefung: string
  nachricht: string
}

const LEER: FormData = {
  vorname: "", nachname: "", email: "", unternehmen: "", website: "", rolle: "",
  importvorgaenge: "", importvolumen: "", herkunftslaender: "", warengruppen: "",
  zolldienstleister: "", letzteZollpruefung: "", nachricht: "",
}

const schritte = ["Kontakt", "Importe", "Belege"]
const pflicht1 = ["vorname", "nachname", "email", "unternehmen"] as const
const pflicht2 = ["importvorgaenge", "importvolumen", "herkunftslaender", "warengruppen"] as const

function groesse(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace(".", ",")} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`
}

function Feld({
  id, name, pflicht, hinweis, fehler, children,
}: {
  id: string; name: string; pflicht?: boolean; hinweis?: string; fehler?: boolean; children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="eingabe-name">
        {name}
        {!pflicht && <span className="font-normal text-ink-soft"> (freiwillig)</span>}
      </label>
      {children}
      {hinweis && <p className="eingabe-hinweis">{hinweis}</p>}
      {fehler && <p className="eingabe-fehler">Bitte ausfüllen.</p>}
    </div>
  )
}

export function ErstcheckForm() {
  const [schritt, setSchritt] = useState(1)
  const [daten, setDaten] = useState<FormData>(LEER)
  const [dateien, setDateien] = useState<File[]>([])
  const [status, setStatus] = useState<Status>("idle")
  const [meldung, setMeldung] = useState("")
  const [fehler, setFehler] = useState<Record<string, boolean>>({})
  const [zustimmung, setZustimmung] = useState({ berechtigt: false, keineBeratung: false, datenschutz: false })
  const dateiFeld = useRef<HTMLInputElement>(null)
  const kopf = useRef<HTMLDivElement>(null)

  const setze = (key: keyof FormData) => (v: string) => {
    setDaten((p) => ({ ...p, [key]: v }))
    if (v) setFehler((p) => ({ ...p, [key]: false }))
  }

  const pruefe = (felder: readonly (keyof FormData)[]) => {
    const neu: Record<string, boolean> = {}
    let ok = true
    for (const key of felder) {
      if (!daten[key].trim()) { neu[key] = true; ok = false }
    }
    if (felder.includes("email") && daten.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(daten.email)) {
      neu.email = true; ok = false
    }
    setFehler((p) => ({ ...p, ...neu }))
    return ok
  }

  const gehe = (n: number) => {
    setSchritt(n)
    kopf.current?.scrollIntoView({ block: "start", behavior: "smooth" })
  }
  const weiter = () => {
    if (schritt === 1 && pruefe(pflicht1)) gehe(2)
    else if (schritt === 2 && pruefe(pflicht2)) gehe(3)
  }
  const zurueck = () => { setFehler({}); gehe(schritt - 1) }

  const dateienGewaehlt = (e: React.ChangeEvent<HTMLInputElement>) => {
    const neu = Array.from(e.target.files ?? [])
    if (neu.length === 0) return
    setDateien((alt) => {
      const namen = new Set(alt.map((f) => f.name))
      return [...alt, ...neu.filter((f) => !namen.has(f.name))]
    })
    e.target.value = ""
    if (status === "error") { setStatus("idle"); setMeldung("") }
  }

  const allesBestaetigt = zustimmung.berechtigt && zustimmung.keineBeratung && zustimmung.datenschutz
  const sendebereit = dateien.length > 0 && !!daten.unternehmen && allesBestaetigt && status !== "uploading"

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault()
    if (dateien.length === 0) {
      setMeldung("Bitte wählen Sie mindestens einen Beleg aus."); setStatus("error"); return
    }
    if (!allesBestaetigt) {
      setMeldung("Bitte setzen Sie die drei Häkchen, bevor Sie absenden."); setStatus("error"); return
    }
    setStatus("uploading")
    setMeldung("")

    try {
      // Der Upload läuft wie bisher über Uploadcare. Die Links zu den Dateien gehen danach per E-Mail an ZollMetrics.
      // Hinweis: Uploadcare-Links kann jeder öffnen, der den Link kennt. Für größere Datenmengen ist ein
      // geschützter Speicher vorgesehen. NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY muss in Vercel gesetzt sein.
      const publicKey = process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY ?? "demopublickey"

      const hochgeladen = await Promise.all(
        dateien.map(async (file) => {
          const result = await uploadFile(file, { publicKey, store: "auto" })
          return { name: file.name, cdnUrl: result.cdnUrl }
        })
      )

      const res = await fetch("/api/upload-to-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...daten, files: hochgeladen }),
      })

      if (res.status === 429) {
        setMeldung(
          `Von Ihrem Anschluss kamen gerade sehr viele Anfragen. Bitte versuchen Sie es in einer halben Stunde noch einmal oder rufen Sie uns an: ${site.phoneDisplay}.`
        )
        setStatus("error")
        return
      }
      if (!res.ok) throw new Error("senden")
      setStatus("success")
      kopf.current?.scrollIntoView({ block: "start", behavior: "smooth" })
    } catch {
      setMeldung(
        `Das Hochladen hat nicht geklappt. Ihre Angaben sind noch da, bitte versuchen Sie es noch einmal. Wenn es wieder scheitert, rufen Sie uns an: ${site.phoneDisplay}.`
      )
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div ref={kopf} className="beleg scroll-mt-28 p-6 sm:p-9">
        <h3 className="h-abschnitt">Ihre Belege sind angekommen.</h3>
        <p className="lauftext mt-4">
          Wir prüfen sie und melden uns in der Regel innerhalb von zwei Werktagen bei{" "}
          <strong>{daten.email}</strong>. Das Ergebnis bekommen Sie schriftlich. Eine Eingangsbestätigung ist per
          E-Mail an Sie unterwegs.
        </p>
        <button
          type="button"
          className="knopf knopf-rand mt-7"
          onClick={() => {
            setStatus("idle"); setSchritt(1); setDaten(LEER); setDateien([]); setFehler({})
            setZustimmung({ berechtigt: false, keineBeratung: false, datenschutz: false })
          }}
        >
          Weitere Belege schicken
        </button>
      </div>
    )
  }

  const text = (key: keyof FormData, placeholder: string, type = "text", autoComplete?: string) => (
    <input
      id={key}
      name={key}
      type={type}
      className="eingabe"
      placeholder={placeholder}
      autoComplete={autoComplete}
      value={daten[key]}
      aria-invalid={fehler[key] ? "true" : undefined}
      onChange={(e) => setze(key)(e.target.value)}
    />
  )
  const auswahl = (key: keyof FormData, optionen: string[]) => (
    <select
      id={key}
      name={key}
      className="eingabe"
      value={daten[key]}
      aria-invalid={fehler[key] ? "true" : undefined}
      onChange={(e) => setze(key)(e.target.value)}
    >
      <option value="">Bitte wählen</option>
      {optionen.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  )

  return (
    <div ref={kopf} className="beleg scroll-mt-28">
      <ol className="grid grid-cols-3" aria-label="Fortschritt">
        {schritte.map((name, i) => {
          const n = i + 1
          const aktiv = n === schritt
          return (
            <li
              key={name}
              aria-current={aktiv ? "step" : undefined}
              className={`px-3 py-3 sm:px-5 ${i > 0 ? "border-l border-petrol-line" : ""} ${
                aktiv ? "bg-petrol text-white" : n < schritt ? "bg-petrol-tint text-ink" : "text-ink-soft"
              }`}
            >
              <span className="block text-[0.72rem] font-semibold" style={{ fontStretch: "78%" }}>
                Schritt {n} von 3
              </span>
              <span className="font-bold" style={{ fontStretch: "88%" }}>{name}</span>
            </li>
          )
        })}
      </ol>

      <form onSubmit={absenden} noValidate className="border-t border-petrol-line p-5 sm:p-8">
        {schritt === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Feld id="vorname" name="Vorname" pflicht fehler={fehler.vorname}>{text("vorname", "", "text", "given-name")}</Feld>
            <Feld id="nachname" name="Nachname" pflicht fehler={fehler.nachname}>{text("nachname", "", "text", "family-name")}</Feld>
            <Feld id="email" name="Geschäftliche E-Mail" pflicht fehler={fehler.email}>{text("email", "name@firma.de", "email", "email")}</Feld>
            <Feld id="unternehmen" name="Unternehmen" pflicht fehler={fehler.unternehmen}>{text("unternehmen", "", "text", "organization")}</Feld>
            <Feld id="website" name="Website">{text("website", "www.firma.de", "text", "url")}</Feld>
            <Feld id="rolle" name="Ihre Funktion">{text("rolle", "z. B. Einkauf, Geschäftsführung", "text", "organization-title")}</Feld>
            <div className="flex justify-end pt-1 sm:col-span-2">
              <button type="button" className="knopf knopf-haupt" onClick={weiter}>Weiter zu den Importen</button>
            </div>
          </div>
        )}

        {schritt === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Feld
              id="importvorgaenge" name="Zollanmeldungen pro Jahr, geschätzt" pflicht fehler={fehler.importvorgaenge}
              hinweis="Gemeint sind Einfuhrvorgänge, nicht einzelne Artikel oder Bestellungen."
            >
              {auswahl("importvorgaenge", ["Unter 50 Vorgänge", "50 – 200 Vorgänge", "200 – 500 Vorgänge", "500 – 1.000 Vorgänge", "Über 1.000 Vorgänge"])}
            </Feld>
            <Feld
              id="importvolumen" name="Warenwert der Importe pro Jahr, geschätzt" pflicht fehler={fehler.importvolumen}
              hinweis="Eine grobe Größenordnung reicht."
            >
              {auswahl("importvolumen", ["Unter 100.000 €", "100.000 – 500.000 €", "500.000 € – 1 Mio. €", "1 – 5 Mio. €", "Über 5 Mio. €"])}
            </Feld>
            <Feld id="herkunftslaender" name="Wichtigste Herkunftsländer" pflicht fehler={fehler.herkunftslaender}>
              {text("herkunftslaender", "z. B. China, Vietnam, Südkorea")}
            </Feld>
            <Feld id="warengruppen" name="Warengruppen" pflicht fehler={fehler.warengruppen}>
              {text("warengruppen", "z. B. Elektronikzubehör, Ersatzteile")}
            </Feld>
            <Feld id="zolldienstleister" name="Wer meldet für Sie an?">
              {text("zolldienstleister", "Spediteur, Zollagent oder intern")}
            </Feld>
            <Feld id="letzteZollpruefung" name="Letzte Zollprüfung">
              {auswahl("letzteZollpruefung", ["Noch nie", "Vor mehr als 3 Jahren", "Vor 1–3 Jahren", "Innerhalb des letzten Jahres", "Weiß ich nicht"])}
            </Feld>
            <div className="flex flex-wrap justify-between gap-3 pt-1 sm:col-span-2">
              <button type="button" className="knopf knopf-rand" onClick={zurueck}>Zurück</button>
              <button type="button" className="knopf knopf-haupt" onClick={weiter}>Weiter zu den Belegen</button>
            </div>
          </div>
        )}

        {schritt === 3 && (
          <div className="grid gap-6">
            <div>
              <p className="eingabe-name">3 bis 10 Belege</p>
              <p className="eingabe-hinweis mt-0">
                Abgabenbescheide, Handelsrechnungen, Packlisten oder Spediteursabrechnungen, am besten zu denselben
                Sendungen. Bitte kein ganzes Jahresarchiv. Möglich sind PDF, ZIP, CSV und XLSX.
              </p>
              <input
                ref={dateiFeld}
                type="file"
                multiple
                accept=".pdf,.zip,.csv,.xlsx,.xls,.xml,.txt"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={dateienGewaehlt}
              />
              <button type="button" className="knopf knopf-rand mt-3" onClick={() => dateiFeld.current?.click()}>
                Dateien auswählen
              </button>

              {dateien.length > 0 && (
                <ul className="mt-4 border-b border-petrol-line">
                  {dateien.map((file) => (
                    <li key={file.name} className="flex items-center justify-between gap-3 border-t border-petrol-line py-2.5">
                      <span className="feldwert min-w-0 truncate">{file.name}</span>
                      <span className="flex shrink-0 items-center gap-4">
                        <span className="feldwert text-ink-soft">{groesse(file.size)}</span>
                        <button
                          type="button"
                          className="verweis text-[0.9rem]"
                          onClick={() => setDateien((alt) => alt.filter((f) => f.name !== file.name))}
                          aria-label={`${file.name} entfernen`}
                        >
                          Entfernen
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Feld id="nachricht" name="Worauf sollen wir besonders achten?">
              <textarea
                id="nachricht"
                name="nachricht"
                rows={3}
                className="eingabe"
                value={daten.nachricht}
                onChange={(e) => setze("nachricht")(e.target.value)}
              />
            </Feld>

            <fieldset className="grid gap-3 border-t border-petrol-line pt-5">
              <legend className="eingabe-name">Bitte bestätigen</legend>
              {(
                [
                  ["berechtigt", <>Ich darf diese Belege weitergeben.</>],
                  [
                    "keineBeratung",
                    <>
                      Mir ist klar, dass ZollMetrics die Belege datenbasiert auswertet und keine Rechts-, Steuer- oder
                      Zollberatung leistet.
                    </>,
                  ],
                  [
                    "datenschutz",
                    <>
                      Ich bin einverstanden, dass meine Angaben und Belege verarbeitet werden, um die Anfrage zu
                      bearbeiten. Näheres steht in der{" "}
                      <a href="/datenschutz" target="_blank" rel="noopener noreferrer" className="verweis">
                        Datenschutzerklärung
                      </a>
                      .
                    </>,
                  ],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex cursor-pointer items-start gap-3 text-[0.97rem]">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 shrink-0 accent-[#0e5e57]"
                    checked={zustimmung[key]}
                    onChange={(e) => {
                      setZustimmung((p) => ({ ...p, [key]: e.target.checked }))
                      if (e.target.checked && status === "error") { setStatus("idle"); setMeldung("") }
                    }}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>

            {status === "error" && (
              <p role="alert" className="border-l-[3px] border-ampel-rot bg-[#fdf3f1] px-4 py-3 text-[0.97rem] font-medium">
                {meldung}
              </p>
            )}

            <div className="flex flex-wrap justify-between gap-3">
              <button type="button" className="knopf knopf-rand" onClick={zurueck}>Zurück</button>
              <button type="submit" className="knopf knopf-haupt" disabled={!sendebereit}>
                {status === "uploading" ? "Belege werden hochgeladen …" : "Erstcheck starten"}
              </button>
            </div>
            {!sendebereit && status !== "uploading" && (
              <p className="eingabe-hinweis -mt-3 text-right">
                Zum Absenden fehlen noch: {[dateien.length === 0 && "mindestens ein Beleg", !allesBestaetigt && "die drei Häkchen"].filter(Boolean).join(" und ")}.
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  )
}

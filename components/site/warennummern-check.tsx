"use client"

import { useEffect, useRef, useState } from "react"
import {
  MAX_NUMMERN,
  alsCsv,
  gliedere,
  kuerzungHinweis,
  pruefe,
  statusName,
  zerlege,
  type Ergebnis,
  type Status,
  type Verzeichnis,
} from "@/lib/warennummern"

// Das Verzeichnis wird erst beim ersten Prüfen vom eigenen Server nachgeladen. Die eingegebenen
// Nummern bleiben dabei im Browser: Es gibt keine Anfrage, die sie enthält.
let geladen: Promise<Verzeichnis> | null = null
function verzeichnis(): Promise<Verzeichnis> {
  geladen ??= import("@/lib/warennummern-2027.json").then((m) => ({
    gueltig: new Set(m.default.gueltig),
    neu: new Set(m.default.neu),
    aenderungen: m.default.aenderungen as Record<string, string[]>,
  }))
  geladen.catch(() => (geladen = null))
  return geladen
}

const zahl = new Intl.NumberFormat("de-DE")

const kennzahlen: { schluessel: Status | "geprueft"; name: string }[] = [
  { schluessel: "geprueft", name: "geprüft" },
  { schluessel: "unveraendert", name: "unverändert" },
  { schluessel: "entfaellt", name: statusName.entfaellt },
  { schluessel: "neu", name: statusName.neu },
  { schluessel: "geaendert", name: statusName.geaendert },
  { schluessel: "ungueltig", name: "ungültiges Format" },
  { schluessel: "unbekannt", name: "nicht im Verzeichnis 2027" },
]

export function WarennummernCheck() {
  const [text, setzeText] = useState("")
  const [ergebnis, setzeErgebnis] = useState<Ergebnis | null>(null)
  const [fehler, setzeFehler] = useState("")
  const [laedt, setzeLaedt] = useState(false)
  const ueberschrift = useRef<HTMLHeadingElement>(null)
  const feld = useRef<HTMLTextAreaElement>(null)

  const erkannt = text.trim() ? zerlege(text).length : 0

  // Nach jeder Prüfung springt der Fokus auf das Ergebnis, damit auch ein Screenreader es ansagt.
  useEffect(() => {
    if (ergebnis) ueberschrift.current?.focus()
  }, [ergebnis])

  async function pruefen(e: React.FormEvent) {
    e.preventDefault()
    if (!erkannt) {
      setzeErgebnis(null)
      setzeFehler("Bitte fügen Sie mindestens eine Nummer ein.")
      feld.current?.focus()
      return
    }
    setzeFehler("")
    setzeLaedt(true)
    try {
      setzeErgebnis(pruefe(text, await verzeichnis()))
    } catch {
      setzeErgebnis(null)
      setzeFehler("Das Verzeichnis konnte nicht geladen werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.")
    } finally {
      setzeLaedt(false)
    }
  }

  function leeren() {
    setzeText("")
    setzeErgebnis(null)
    setzeFehler("")
    feld.current?.focus()
  }

  function exportieren() {
    if (!ergebnis) return
    const url = URL.createObjectURL(new Blob([alsCsv(ergebnis)], { type: "text/csv;charset=utf-8" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "warennummern-check-2027.csv"
    document.body.append(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <form onSubmit={pruefen} noValidate className="beleg p-5 sm:p-8">
        <label htmlFor="wn-eingabe" className="eingabe-name text-[1.05rem]">
          Ihre Warennummern oder Zolltarifnummern
        </label>
        <textarea
          id="wn-eingabe"
          ref={feld}
          rows={9}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          placeholder={"8544 42 90\n8413.91.00\n85076000000"}
          className="eingabe block min-h-48 w-full resize-y font-mono text-[1rem] leading-relaxed"
          value={text}
          aria-invalid={fehler !== "" && !erkannt}
          aria-describedby={`wn-hinweis wn-zaehler${fehler ? " wn-fehler" : ""}`}
          onChange={(e) => setzeText(e.target.value)}
        />
        <div className="mt-1.5 flex flex-wrap justify-between gap-x-6 gap-y-1">
          <p id="wn-hinweis" className="eingabe-hinweis mt-0">
            Eine Nummer pro Zeile, 8, 10 oder 11 Stellen. Punkte und Leerzeichen sind erlaubt. Höchstens{" "}
            {zahl.format(MAX_NUMMERN)} Nummern.
          </p>
          <p id="wn-zaehler" className="eingabe-hinweis mt-0 font-mono" aria-live="polite">
            {zahl.format(erkannt)} {erkannt === 1 ? "Eintrag" : "Einträge"} erkannt
            {erkannt > MAX_NUMMERN && `, geprüft werden die ersten ${zahl.format(MAX_NUMMERN)}`}
          </p>
        </div>
        {fehler && (
          <p id="wn-fehler" role="alert" className="eingabe-fehler">
            {fehler}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" className="knopf knopf-haupt" disabled={laedt}>
            {laedt ? "Prüfung läuft" : "Nummern prüfen"}
          </button>
          {(text || ergebnis) && (
            <button type="button" className="verweis py-2" onClick={leeren}>
              Eingabe leeren
            </button>
          )}
        </div>

        <p className="randnotiz mt-6 px-4 py-3 text-[0.95rem]">
          <strong>Die Prüfung läuft in Ihrem Browser.</strong> Keine Nummer verlässt Ihr Gerät. Es gibt keinen Upload
          und keine Anfrage an Dritte.
        </p>
      </form>

      {ergebnis && (
        <section aria-labelledby="wn-ergebnis" className="mt-12">
          <h2 id="wn-ergebnis" ref={ueberschrift} tabIndex={-1} className="h-abschnitt outline-none">
            Ergebnis
          </h2>

          {ergebnis.gekuerzt && (
            <p className="randnotiz mt-5 px-4 py-3 text-[0.95rem]">{kuerzungHinweis}</p>
          )}

          <dl className="mt-6 grid grid-cols-2 border-l border-t border-petrol-line bg-white sm:grid-cols-3 lg:grid-cols-6">
            {kennzahlen.filter((k) => k.schluessel !== "geaendert" || ergebnis.zahlen.geaendert > 0).map((k) => (
              <div key={k.schluessel} className="flex flex-col-reverse border-b border-r border-petrol-line px-4 py-3.5">
                <dt className="text-[0.92rem] font-semibold text-ink-soft" style={{ fontStretch: "88%" }}>
                  {k.name}
                </dt>
                <dd className="font-mono text-[1.7rem] font-semibold leading-tight">
                  {(k.schluessel === "entfaellt" || k.schluessel === "geaendert") && ergebnis.zahlen[k.schluessel] > 0 ? (
                    <span className="marker">{zahl.format(ergebnis.zahlen[k.schluessel])}</span>
                  ) : (
                    zahl.format(ergebnis.zahlen[k.schluessel])
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {ergebnis.abgeschnitten > 0 && (
            <p className="randnotiz mt-5 px-4 py-3 text-[0.95rem]">
              Sie haben mehr als {zahl.format(MAX_NUMMERN)} Einträge eingefügt. Die letzten{" "}
              {zahl.format(ergebnis.abgeschnitten)} wurden nicht geprüft. Prüfen Sie diese bitte in einem zweiten
              Durchgang.
            </p>
          )}

          <p className="lauftext mt-5">
            <strong>
              Eine geänderte Nummer bedeutet nicht, dass Sie zu viel Zoll gezahlt haben.
            </strong>{" "}
            Bei „Entfällt ab 2027“ prüfen Sie bitte die angegebenen Nachfolger. „Neu ab 2027“ kennzeichnet
            Nummern, die zum 1. Januar 2027 hinzukommen.
          </p>

          <div
            role="region"
            aria-labelledby="wn-tabelle"
            tabIndex={0}
            className="mt-6 overflow-x-auto border border-petrol-line bg-white focus-visible:outline-2 focus-visible:outline-petrol"
          >
            <table className="vergleich min-w-[44rem]">
              <caption id="wn-tabelle" className="sr-only">
                Ergebnis je Nummer. Entfallende Nummern stehen oben.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Warennummer</th>
                  <th scope="col">Status</th>
                  <th scope="col">Nachfolgenummer(n) 2027</th>
                  <th scope="col">Hinweis</th>
                </tr>
              </thead>
              <tbody>
                {ergebnis.zeilen.map((z) => (
                  <tr key={z.nummer || `?${z.eingabe}`}>
                    <td className="whitespace-nowrap font-mono">
                      {z.nummer ? gliedere(z.nummer) : <span className="break-all whitespace-normal">{z.eingabe}</span>}
                      {z.anzahl > 1 && (
                        <span className="block font-sans text-[0.82rem] text-ink-soft">{z.anzahl}-mal eingegeben</span>
                      )}
                    </td>
                    <td className="font-semibold">
                      {z.status === "entfaellt" || z.status === "geaendert" ? <span className="marker">{statusName[z.status]}</span> : statusName[z.status]}
                    </td>
                    <td className="font-mono">
                      {z.nachfolger.length ? (
                        <ul>
                          {z.nachfolger.map((n) => (
                            <li key={n} className="whitespace-nowrap">{gliedere(n)}</li>
                          ))}
                        </ul>
                      ) : (
                        <span aria-label="keine">–</span>
                      )}
                    </td>
                    <td className="text-[0.93rem] text-ink-soft">{z.hinweis || <span aria-label="kein Hinweis">–</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5">
            <button type="button" className="knopf knopf-rand" onClick={exportieren}>
              Ergebnis als CSV speichern
            </button>
          </div>
        </section>
      )}
    </div>
  )
}

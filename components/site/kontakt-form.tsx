"use client"

import { useRef, useState } from "react"
import { site } from "@/lib/site"

type Status = "idle" | "sending" | "success" | "error" | "zuviel"

const LEER = { name: "", unternehmen: "", email: "", telefon: "", nachricht: "", firmenseite: "" }
type Feldname = keyof typeof LEER

export function KontaktForm() {
  const [daten, setDaten] = useState(LEER)
  const [fehler, setFehler] = useState<Partial<Record<Feldname | "datenschutz", boolean>>>({})
  const [datenschutz, setDatenschutz] = useState(false)
  const [status, setStatus] = useState<Status>("idle")
  // Zeitpunkt der ersten Eingabe. Der Server verwirft Einsendungen, die schneller kommen, als ein Mensch tippt.
  const beginn = useRef(0)

  const setze = (key: Feldname) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!beginn.current) beginn.current = Date.now()
    setDaten((p) => ({ ...p, [key]: e.target.value }))
    if (e.target.value) setFehler((p) => ({ ...p, [key]: false }))
  }

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault()
    const neu = {
      name: !daten.name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(daten.email.trim()),
      nachricht: !daten.nachricht.trim(),
      datenschutz: !datenschutz,
    }
    setFehler(neu)
    if (Object.values(neu).some(Boolean)) return

    setStatus("sending")
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...daten, dauer: beginn.current ? Date.now() - beginn.current : 0 }),
      })
      if (res.status === 429) { setStatus("zuviel"); return }
      if (!res.ok) throw new Error("senden")
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="beleg p-6 sm:p-9" role="status">
        <h2 className="h-abschnitt">Ihre Nachricht ist angekommen.</h2>
        <p className="lauftext mt-4">
          Wir melden uns in Kürze bei <strong>{daten.email}</strong>, in der Regel innerhalb von zwei Werktagen. Eine
          Eingangsbestätigung ist per E-Mail an Sie unterwegs.
        </p>
        <button
          type="button"
          className="knopf knopf-rand mt-7"
          onClick={() => { setDaten(LEER); setDatenschutz(false); setFehler({}); setStatus("idle") }}
        >
          Weitere Nachricht schreiben
        </button>
      </div>
    )
  }

  const feld = (
    key: Exclude<Feldname, "nachricht" | "firmenseite">,
    name: string,
    opts: { pflicht?: boolean; type?: string; autoComplete?: string; fehlertext?: string } = {}
  ) => (
    <div>
      <label htmlFor={`k-${key}`} className="eingabe-name">
        {name}
        {!opts.pflicht && <span className="font-normal text-ink-soft"> (freiwillig)</span>}
      </label>
      <input
        id={`k-${key}`}
        name={key}
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        className="eingabe"
        value={daten[key]}
        aria-invalid={fehler[key] ? "true" : undefined}
        onChange={setze(key)}
      />
      {fehler[key] && <p className="eingabe-fehler">{opts.fehlertext ?? "Bitte ausfüllen."}</p>}
    </div>
  )

  return (
    <form onSubmit={absenden} noValidate className="beleg grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
      {feld("name", "Name", { pflicht: true, autoComplete: "name" })}
      {feld("unternehmen", "Unternehmen", { autoComplete: "organization" })}
      {feld("email", "E-Mail", {
        pflicht: true, type: "email", autoComplete: "email", fehlertext: "Bitte eine gültige E-Mail-Adresse angeben.",
      })}
      {feld("telefon", "Telefon", { type: "tel", autoComplete: "tel" })}

      {/* Honigtopf gegen automatische Einträge. Für Menschen unsichtbar und nicht per Tab erreichbar. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="k-firmenseite">Bitte leer lassen</label>
        <input id="k-firmenseite" name="firmenseite" tabIndex={-1} autoComplete="off" value={daten.firmenseite} onChange={setze("firmenseite")} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="k-nachricht" className="eingabe-name">Ihre Nachricht</label>
        <textarea
          id="k-nachricht"
          name="nachricht"
          rows={6}
          maxLength={5000}
          className="eingabe"
          value={daten.nachricht}
          aria-invalid={fehler.nachricht ? "true" : undefined}
          onChange={setze("nachricht")}
        />
        {fehler.nachricht && <p className="eingabe-fehler">Bitte schreiben Sie uns, worum es geht.</p>}
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.97rem]">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 accent-[#0e5e57]"
            checked={datenschutz}
            onChange={(e) => {
              setDatenschutz(e.target.checked)
              if (e.target.checked) setFehler((p) => ({ ...p, datenschutz: false }))
            }}
          />
          <span>
            Ich bin einverstanden, dass meine Angaben verarbeitet werden, um die Anfrage zu beantworten. Näheres steht
            in der{" "}
            <a href="/datenschutz" target="_blank" rel="noopener noreferrer" className="verweis">Datenschutzerklärung</a>.
          </span>
        </label>
        {fehler.datenschutz && <p className="eingabe-fehler">Bitte setzen Sie das Häkchen.</p>}
      </div>

      {status === "zuviel" && (
        <p role="alert" className="border-l-[3px] border-ampel-rot bg-[#fdf3f1] px-4 py-3 text-[0.97rem] font-medium sm:col-span-2">
          Von Ihrem Anschluss kamen gerade sehr viele Nachrichten. Bitte versuchen Sie es in einigen Minuten noch
          einmal oder rufen Sie uns an: {site.phoneDisplay}.
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="border-l-[3px] border-ampel-rot bg-[#fdf3f1] px-4 py-3 text-[0.97rem] font-medium sm:col-span-2">
          Das Senden hat nicht geklappt. Ihre Angaben sind noch da, bitte versuchen Sie es noch einmal. Wenn es wieder
          scheitert, rufen Sie uns an: {site.phoneDisplay}.
        </p>
      )}

      <div className="flex justify-end sm:col-span-2">
        <button type="submit" className="knopf knopf-haupt" disabled={status === "sending"}>
          {status === "sending" ? "Wird gesendet …" : "Nachricht senden"}
        </button>
      </div>
    </form>
  )
}

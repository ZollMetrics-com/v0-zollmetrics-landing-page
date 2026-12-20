"use client"

import { useRef, useState } from "react"
import { site } from "@/lib/site"

type Status = "idle" | "sending" | "success" | "error" | "zuviel"

// Formular für die Checkliste. Wird auf der Landing Page und im Fenster verwendet.
export function ChecklisteForm({ quelle, onErfolg }: { quelle: string; onErfolg?: () => void }) {
  const [email, setEmail] = useState("")
  const [kontakt, setKontakt] = useState(false)
  const [falle, setFalle] = useState("")
  const [ungueltig, setUngueltig] = useState(false)
  const [status, setStatus] = useState<Status>("idle")
  const beginn = useRef(0)
  const id = `cl-${quelle}`

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault()
    const adresse = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adresse)) { setUngueltig(true); return }

    setStatus("sending")
    try {
      const res = await fetch("/api/checkliste", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: adresse, kontakt, quelle, firmenseite: falle,
          dauer: beginn.current ? Date.now() - beginn.current : 0,
        }),
      })
      if (res.status === 429) { setStatus("zuviel"); return }
      if (!res.ok) throw new Error("senden")
      setStatus("success")
      onErfolg?.()
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div role="status">
        <p className="h-klein">Die Checkliste ist unterwegs.</p>
        <p className="mt-2 text-ink-soft">
          Sie kommt in den nächsten Minuten als PDF bei <strong className="text-ink">{email.trim()}</strong> an. Bitte
          sehen Sie auch im Spam-Ordner nach.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={absenden} noValidate className="grid gap-4">
      <div>
        <label htmlFor={`${id}-email`} className="eingabe-name">Ihre E-Mail-Adresse</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@firma.de"
          className="eingabe"
          value={email}
          aria-invalid={ungueltig ? "true" : undefined}
          onChange={(e) => {
            if (!beginn.current) beginn.current = Date.now()
            setEmail(e.target.value); setUngueltig(false)
            if (status !== "idle") setStatus("idle")
          }}
        />
        {ungueltig && <p className="eingabe-fehler">Bitte eine gültige E-Mail-Adresse angeben.</p>}
      </div>

      {/* Honigtopf gegen automatische Einträge. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-firmenseite`}>Bitte leer lassen</label>
        <input id={`${id}-firmenseite`} name="firmenseite" tabIndex={-1} autoComplete="off" value={falle} onChange={(e) => setFalle(e.target.value)} />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-[0.93rem]">
        <input
          type="checkbox"
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#0e5e57]"
          checked={kontakt}
          onChange={(e) => setKontakt(e.target.checked)}
        />
        <span>
          ZollMetrics darf mich zu diesem Thema per E-Mail kontaktieren. <span className="text-ink-soft">(freiwillig, jederzeit widerrufbar)</span>
        </span>
      </label>

      {status === "zuviel" && (
        <p role="alert" className="border-l-[3px] border-ampel-rot bg-[#fdf3f1] px-4 py-3 text-[0.95rem] font-medium">
          An diese Adresse ging die Checkliste gerade schon. Bitte sehen Sie im Postfach nach oder versuchen Sie es
          später noch einmal.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="border-l-[3px] border-ampel-rot bg-[#fdf3f1] px-4 py-3 text-[0.95rem] font-medium">
          Das Senden hat nicht geklappt. Bitte versuchen Sie es noch einmal oder rufen Sie uns an: {site.phoneDisplay}.
        </p>
      )}

      <button type="submit" className="knopf knopf-haupt justify-self-start" disabled={status === "sending"}>
        {status === "sending" ? "Wird gesendet …" : "Checkliste zusenden"}
      </button>

      <p className="text-[0.85rem] leading-snug text-ink-soft">
        Wir schicken Ihnen die PDF an diese Adresse. Ohne das Häkchen nutzen wir sie für nichts anderes. Näheres in
        der{" "}
        <a href="/datenschutz" target="_blank" rel="noopener noreferrer" className="verweis">Datenschutzerklärung</a>.
      </p>
    </form>
  )
}

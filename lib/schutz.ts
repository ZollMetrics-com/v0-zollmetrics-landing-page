import type { NextRequest } from "next/server"

// Einfacher Schutz gegen Missbrauch der Formulare.
//
// Die Zähler liegen im Arbeitsspeicher der jeweiligen Serverinstanz. Das bremst Skripte und
// versehentliche Mehrfachklicks, ist aber keine harte Grenze: Vercel startet Instanzen neu und
// kann mehrere parallel betreiben. Wer es härter braucht, legt zusätzlich eine Regel in der
// Vercel Firewall an oder nutzt einen gemeinsamen Speicher.

const zaehler = new Map<string, number[]>()

// true, wenn für diesen Schlüssel im Zeitfenster schon `max` Einträge gezählt wurden.
export function begrenzt(schluessel: string, max: number, fensterMs: number): boolean {
  const jetzt = Date.now()
  const bisher = (zaehler.get(schluessel) ?? []).filter((t) => jetzt - t < fensterMs)
  if (bisher.length >= max) {
    zaehler.set(schluessel, bisher)
    return true
  }
  bisher.push(jetzt)
  zaehler.set(schluessel, bisher)

  // Gelegentlich aufräumen, damit die Liste nicht unbegrenzt wächst.
  if (zaehler.size > 5000) {
    for (const [k, v] of zaehler) if (v.every((t) => jetzt - t > 3_600_000)) zaehler.delete(k)
  }
  return false
}

export function absenderIp(req: NextRequest): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unbekannt"
}

// Formulare dürfen nur von der eigenen Website aus abgeschickt werden.
export function eigeneSeite(req: NextRequest): boolean {
  const origin = req.headers.get("origin")
  const host = req.headers.get("host")
  if (!origin || !host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export const MINUTE = 60_000
export const STUNDE = 60 * MINUTE

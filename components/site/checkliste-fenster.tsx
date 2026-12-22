"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { ChecklisteForm } from "./checkliste-form"

// Fenster, das die Checkliste kurz nach dem Aufruf der Website anbietet.
//
// Regeln, damit es nicht stört:
// - erscheint erst nach einigen Sekunden und nie, während jemand ein Formular ausfüllt
// - erscheint nicht auf Kontakt, Rechtsseiten und der Seite der Checkliste selbst
// - wer es schließt oder die Checkliste anfordert, sieht es 30 Tage lang nicht wieder

const WARTEN_MS = 8000
const RUHE_TAGE = 30
const MERKER = "zm-checkliste-fenster"
// Auf der Seite des Warennummern-Checks arbeitet der Besucher mit einem Werkzeug. Dort stört das Fenster.
const OHNE_FENSTER = [
  "/wissen/checkliste-zollpruefung",
  "/warennummern-check-2027",
  "/kontakt",
  "/impressum",
  "/datenschutz",
  "/agb",
]

function schonGesehen(): boolean {
  try {
    const wann = Number(window.localStorage.getItem(MERKER))
    return wann > 0 && Date.now() - wann < RUHE_TAGE * 86_400_000
  } catch {
    return false
  }
}
function merken() {
  try { window.localStorage.setItem(MERKER, String(Date.now())) } catch { /* ohne Speicher erscheint es beim nächsten Besuch wieder */ }
}

export function ChecklisteFenster({ imCheck = false }: { imCheck?: boolean }) {
  const pfad = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (OHNE_FENSTER.some((p) => pfad.startsWith(p)) || schonGesehen()) return

    let timer: ReturnType<typeof setTimeout>
    const versuch = () => {
      const d = dialog.current
      if (!d || d.open || schonGesehen()) return
      // Wer gerade tippt oder das Menü offen hat, wird nicht unterbrochen. Später noch einmal versuchen.
      const aktiv = document.activeElement?.tagName
      if (aktiv === "INPUT" || aktiv === "TEXTAREA" || aktiv === "SELECT") { timer = setTimeout(versuch, WARTEN_MS); return }
      d.showModal()
    }
    timer = setTimeout(versuch, WARTEN_MS)
    return () => clearTimeout(timer)
  }, [pfad])

  const schliessen = () => dialog.current?.close()

  // Beim Checker sitzt der Reiter im Seiteninhalt, damit er mobil keine Hinweise verdeckt.
  if (imCheck !== (pfad === "/warennummern-check-2027")) return null

  // Der Reiter bleibt am Rand stehen, damit die Checkliste auch nach dem Schließen erreichbar ist.
  const reiter = !pfad.startsWith("/wissen/checkliste-zollpruefung")

  return (
    <>
    {reiter && (
      <button
        type="button"
        onClick={() => { const d = dialog.current; if (d && !d.open) d.showModal() }}
        className={`${imCheck ? "mt-6 lg:fixed lg:mt-0 lg:border-b-0" : "fixed border-b-0"} bottom-0 right-4 z-40 border border-ink/15 bg-marker px-4 py-2.5 text-[0.95rem] font-semibold text-ink shadow-lg hover:bg-marker-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:right-8 print:hidden`}
      >
        Checkliste Zollprüfung
      </button>
    )}
    <dialog
      ref={dialog}
      aria-labelledby="cl-fenster-titel"
      onClose={merken}
      onClick={(e) => { if (e.target === dialog.current) schliessen() }}
      className="m-auto mb-0 w-full max-w-[34rem] border-t-[5px] border-marker bg-white p-0 text-ink shadow-2xl backdrop:bg-[#0b192c]/55 sm:mb-auto"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="cl-fenster-titel" className="h-abschnitt" style={{ fontSize: "clamp(1.5rem, 4.6vw, 1.9rem)" }}>
            Zollprüfung angekündigt?
          </h2>
          <button type="button" onClick={schliessen} className="knopf knopf-rand -mt-1 shrink-0 px-3 py-1.5 text-[0.9rem]">
            Schließen
          </button>
        </div>
        <p className="mt-3 text-ink-soft">
          Holen Sie sich unsere Checkliste für die Zollprüfung. Zwei Seiten als PDF, kostenlos per E-Mail.
        </p>
        <div className="mt-5">
          <ChecklisteForm quelle="fenster" onErfolg={merken} />
        </div>
      </div>
    </dialog>
    </>
  )
}

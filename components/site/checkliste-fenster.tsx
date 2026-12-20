"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChecklisteForm } from "./checkliste-form"

// Fenster, das die Checkliste kurz nach dem Aufruf der Website anbietet.
//
// Regeln, damit es nicht stört:
// - erscheint erst nach einigen Sekunden und nie, während jemand ein Formular ausfüllt
// - erscheint nicht auf Kontakt, Rechtsseiten und der Seite der Checkliste selbst
// - wer es schließt oder die Checkliste anfordert, sieht es 30 Tage lang nicht wieder

const WARTEN_MS = 6000
const RUHE_TAGE = 30
const MERKER = "zm-checkliste-fenster"
const OHNE_FENSTER = ["/wissen/checkliste-zollpruefung", "/kontakt", "/impressum", "/datenschutz", "/agb"]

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

export function ChecklisteFenster() {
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

  return (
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
          Unsere Checkliste zeigt auf zwei Seiten, welche Unterlagen bereitliegen sollten und welche Fristen laufen.
          Wir schicken sie Ihnen kostenlos als PDF.
        </p>
        <div className="mt-5">
          <ChecklisteForm quelle="fenster" onErfolg={merken} />
        </div>
        <p className="mt-5 border-t border-petrol-line pt-4 text-[0.93rem]">
          <Link href="/wissen/checkliste-zollpruefung" className="verweis" onClick={schliessen}>
            Was in der Checkliste steht
          </Link>
        </p>
      </div>
    </dialog>
  )
}

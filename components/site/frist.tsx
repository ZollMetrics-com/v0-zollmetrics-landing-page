"use client"

import { useEffect, useState } from "react"

// Zeigt, welcher Monat gerade aus der Dreijahresfrist läuft. Ohne JavaScript steht ein allgemeiner Satz da.
export function Frist() {
  const [monat, setMonat] = useState<string | null>(null)

  useEffect(() => {
    const d = new Date()
    d.setFullYear(d.getFullYear() - 3)
    setMonat(d.toLocaleDateString("de-DE", { month: "long", year: "numeric" }))
  }, [])

  return (
    <div>
      <p className="text-[1.6rem] font-bold leading-tight sm:text-[1.9rem]" style={{ fontStretch: "86%" }}>
        {monat ? (
          <>
            Bescheide aus <span className="text-marker">{monat}</span> laufen in diesen Wochen aus der Frist.
          </>
        ) : (
          <>Bescheide von vor drei Jahren laufen in diesen Wochen aus der Frist.</>
        )}
      </p>

      <div className="mt-7" aria-hidden="true">
        <div className="flex h-9 items-end gap-[3px]">
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={i}
              className={i === 0 ? "bg-marker" : "bg-white/35"}
              style={{ flex: 1, height: i === 0 ? "100%" : i % 12 === 0 ? "70%" : "45%" }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-sm text-white/75">
          <span>{monat ?? "vor 3 Jahren"}</span>
          <span>heute</span>
        </div>
      </div>

      <p className="mt-6 max-w-md text-[0.95rem] text-white/75">
        Zu viel gezahlten Zoll können Sie in der Regel drei Jahre lang zurückfordern, gerechnet ab dem Bescheid
        (Art. 121 Unionszollkodex). Ob die Frist in Ihrem Fall noch läuft, beurteilt ein zugelassener Berater.
      </p>
    </div>
  )
}

"use client"

import { useMemo, useState } from "react"
import Link from "next/link"

type Eintrag = { href: string; titel: string; kurz: string }
type Gruppe = { id: string; titel: string; nr: string; eintraege: Eintrag[] }

// Umlaute und Großschreibung sollen beim Suchen keine Rolle spielen: "prufung" findet "Prüfung".
const glatt = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")

function Zeile({ w }: { w: Eintrag }) {
  return (
    <li className="border-t border-petrol-line">
      <Link className="group grid grid-cols-[1fr_auto] gap-3 py-5" href={w.href}>
        <div>
          <h3 className="h-klein group-hover:text-petrol group-hover:underline">{w.titel}</h3>
          <p className="mt-2 text-base text-ink-soft">{w.kurz}</p>
        </div>
        <span className="text-xl leading-6 text-petrol" aria-hidden="true">→</span>
      </Link>
    </li>
  )
}

export function WissenSuche({ gruppen }: { gruppen: Gruppe[] }) {
  const [frage, setFrage] = useState("")
  const woerter = glatt(frage).split(/\s+/).filter(Boolean)

  const treffer = useMemo(() => {
    if (woerter.length === 0) return []
    return gruppen.flatMap((g) =>
      g.eintraege.filter((w) => {
        const text = glatt(`${w.titel} ${w.kurz} ${g.titel}`)
        return woerter.every((wort) => text.includes(wort))
      })
    )
  }, [gruppen, woerter.join(" ")]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-w-0">
      <div role="search" className="mb-12">
        <label htmlFor="wissen-suche" className="eingabe-name">Im Zollwissen suchen</label>
        <div className="flex gap-3">
          <input
            id="wissen-suche"
            type="search"
            className="eingabe"
            placeholder="z. B. Zolltarifnummer, Erstattung, Vollmacht"
            autoComplete="off"
            value={frage}
            onChange={(e) => setFrage(e.target.value)}
          />
          {frage && (
            <button type="button" className="knopf knopf-rand shrink-0" onClick={() => setFrage("")}>
              Leeren
            </button>
          )}
        </div>
      </div>

      {woerter.length > 0 ? (
        <section aria-live="polite">
          <h2 className="h-abschnitt mb-6">
            {treffer.length === 0
              ? "Kein Artikel gefunden"
              : treffer.length === 1
                ? "1 Artikel gefunden"
                : `${treffer.length} Artikel gefunden`}
          </h2>
          {treffer.length > 0 ? (
            <ul className="border-b border-petrol-line">
              {treffer.map((w) => <Zeile key={w.href} w={w} />)}
            </ul>
          ) : (
            <p className="lauftext">
              Versuchen Sie ein anderes Wort oder nur den Wortanfang. Ihre Frage ist nicht dabei?{" "}
              <Link href="/kontakt" className="verweis">Schreiben Sie uns.</Link>
            </p>
          )}
        </section>
      ) : (
        <div className="space-y-16">
          {gruppen.map((g) => (
            <section key={g.id} id={g.id}>
              <h2 className="h-abschnitt mb-6 flex items-baseline gap-4">
                <span className="feldwert text-petrol">{g.nr}</span>
                {g.titel}
              </h2>
              <ul className="border-b border-petrol-line">
                {g.eintraege.map((w) => <Zeile key={w.href} w={w} />)}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

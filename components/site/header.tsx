"use client"

import { useState } from "react"
import Link from "next/link"
import { Logo } from "./logo"
import { site } from "@/lib/site"

const links = [
  { href: "/#pruefung", label: "Was wir prüfen" },
  { href: "/#ablauf", label: "Ablauf und Kosten" },
  { href: "/beispielbericht", label: "Beispielbericht" },
  { href: "/speditionen", label: "Für Speditionen" },
  { href: "/warennummern-check-2027", label: "Warennummern-Check" },
  { href: "/wissen", label: "Wissen" },
  { href: "/kontakt", label: "Kontakt" },
]

export function Header() {
  const [offen, setOffen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-petrol-line bg-paper/95 backdrop-blur-sm">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label="ZollMetrics, zur Startseite" onClick={() => setOffen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap text-[0.95rem] font-medium text-ink hover:text-petrol 2xl:text-[0.98rem]">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${site.phoneHref}`}
            className="hidden text-[0.95rem] font-semibold text-ink hover:text-petrol 2xl:block"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {site.phoneDisplay}
          </a>
          <Link href="/#erstcheck" className="knopf knopf-haupt hidden whitespace-nowrap sm:inline-flex" onClick={() => setOffen(false)}>
            Erstcheck starten
          </Link>
          <button
            type="button"
            className="knopf knopf-rand xl:hidden"
            aria-expanded={offen}
            aria-controls="mobilmenue"
            onClick={() => setOffen((o) => !o)}
          >
            {offen ? "Schließen" : "Menü"}
          </button>
        </div>
      </div>

      {offen && (
        <nav id="mobilmenue" aria-label="Hauptnavigation" className="border-t border-petrol-line bg-paper xl:hidden">
          <div className="wrap flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="border-b border-petrol-line py-3.5 text-lg font-semibold"
                onClick={() => setOffen(false)}
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${site.phoneHref}`} className="py-3.5 text-lg font-semibold text-petrol">
              Anrufen: {site.phoneDisplay}
            </a>
            <Link href="/#erstcheck" className="knopf knopf-haupt mt-2 mb-3 sm:hidden" onClick={() => setOffen(false)}>
              Erstcheck starten
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

"use client"

import { useState } from "react"

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" })

// Deutsche Tausenderpunkte oder ungruppierte Zahlen. Keine stillen Teilkonvertierungen.
function hundertstel(text: string, max: number) {
  const input = text.trim()
  if (!/^(?:\d{1,12}|\d{1,3}(?:\.\d{3}){1,3})(?:,\d{1,2})?$/.test(input)) return null
  const [ganz, nachkomma = ""] = input.replaceAll(".", "").split(",")
  const n = Number(ganz) * 100 + Number(nachkomma.padEnd(2, "0"))
  return n <= max * 100 ? n : null
}

// Erst nach der Multiplikation auf ganze Cent runden, auch bei großen Werten.
function zollInCent(cent: number, basispunkte: number) {
  return Number((BigInt(cent) * BigInt(basispunkte) + BigInt(5000)) / BigInt(10000))
}

const felder = [
  {
    id: "wert",
    label: "Zollwert in €",
    beispiel: "50.000",
    max: 999_999_999_999,
    fehler: "Zollwert als Betrag in Euro eingeben, z. B. 12.500,50.",
  },
  {
    id: "satz",
    label: "Zollsatz laut Bescheid in %",
    beispiel: "4,5",
    max: 100,
    fehler: "Zollsatz zwischen 0 und 100 eingeben, z. B. 4,5.",
  },
  {
    id: "vergleich",
    label: "Vergleichssatz in %",
    beispiel: "3",
    max: 100,
    fehler: "Vergleichssatz zwischen 0 und 100 eingeben, z. B. 3.",
  },
]

const JAHR_MAX = 999_999_999_999

// mitJahreswert blendet das freiwillige Feld „Zollwert pro Jahr“ ein und rechnet die Differenz hoch.
export function Zollvergleich({ mitJahreswert = false }: { mitJahreswert?: boolean }) {
  const [werte, setzen] = useState(() => felder.map((f) => f.beispiel))
  const [jahrText, setzeJahr] = useState("")
  const [wert, satz, vergleich] = felder.map((f, i) => hundertstel(werte[i], f.max))
  const differenz =
    wert === null || satz === null || vergleich === null
      ? null
      : (zollInCent(wert, satz) - zollInCent(wert, vergleich)) / 100
  const jahr = jahrText.trim() === "" ? null : hundertstel(jahrText, JAHR_MAX)
  const jahrFalsch = jahrText.trim() !== "" && jahr === null
  const proJahr =
    jahr === null || satz === null || vergleich === null
      ? null
      : (zollInCent(jahr, satz) - zollInCent(jahr, vergleich)) / 100
  const richtung = (d: number) => (d === 0 ? "kein Unterschied" : d > 0 ? "weniger" : "mehr")

  return (
    <fieldset className="beleg min-w-0">
      <legend className="sr-only">Zwei Wertzollsätze vergleichen</legend>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 bg-petrol-tint px-5 py-3">
        <span className="h-klein font-bold" style={{ fontStretch: "86%" }}>
          Zollsätze vergleichen
        </span>
        <button type="button" className="verweis py-1 text-sm" onClick={() => setzen(felder.map((f) => f.beispiel))}>
          Beispiel laden
        </button>
      </div>
      {felder.map((f, i) => {
        const falsch = hundertstel(werte[i], f.max) === null
        return (
          <div className="border-t border-petrol-line px-5 py-2.5" key={f.id}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-[0.96rem] font-semibold" htmlFor={f.id}>
                {f.label}
              </label>
              <input
                id={f.id}
                inputMode="decimal"
                autoComplete="off"
                maxLength={18}
                className="eingabe min-h-10 w-full sm:w-36 text-right font-mono"
                value={werte[i]}
                aria-invalid={falsch}
                aria-describedby={falsch ? f.id + "-fehler" : undefined}
                onChange={(e) => setzen(werte.map((alt, j) => (i === j ? e.target.value : alt)))}
              />
            </div>
            {falsch && (
              <div id={f.id + "-fehler"} className="eingabe-fehler">
                {f.fehler}
              </div>
            )}
          </div>
        )
      })}
      {mitJahreswert && (
        <div className="border-t border-petrol-line px-5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-[0.96rem] font-semibold" htmlFor="jahreswert">
              Zollwert pro Jahr in € <span className="font-normal text-ink-soft">(freiwillig)</span>
            </label>
            <input
              id="jahreswert"
              inputMode="decimal"
              autoComplete="off"
              maxLength={18}
              placeholder="z. B. 600.000"
              className="eingabe min-h-10 w-full sm:w-36 text-right font-mono"
              value={jahrText}
              aria-invalid={jahrFalsch}
              aria-describedby={jahrFalsch ? "jahreswert-fehler" : "jahreswert-hinweis"}
              onChange={(e) => setzeJahr(e.target.value)}
            />
          </div>
          {jahrFalsch ? (
            <div id="jahreswert-fehler" className="eingabe-fehler">
              Zollwert pro Jahr als Betrag in Euro eingeben, z. B. 600.000.
            </div>
          ) : (
            <div id="jahreswert-hinweis" className="eingabe-hinweis">
              Der Wert aller Einfuhren dieser Ware in einem Jahr.
            </div>
          )}
        </div>
      )}
      <div className="border-t border-petrol-line px-5 py-4">
        <output className="flex flex-wrap items-baseline justify-between gap-2" aria-live="polite">
          <span className="font-semibold">
            {differenz === null
              ? "Differenz"
              : differenz === 0
                ? "Kein Unterschied"
                : differenz > 0
                  ? "Beim Vergleichssatz weniger"
                  : "Beim Vergleichssatz mehr"}
          </span>
          <strong className="marker mr-0 font-mono text-lg">
            {differenz === null ? "–" : euro.format(Math.abs(differenz))}
          </strong>
        </output>
        {mitJahreswert && proJahr !== null && (
          <dl className="mt-3 border-t border-petrol-line pt-3" aria-live="polite">
            {[
              ["Differenz pro Jahr", proJahr],
              ["Differenz über drei Jahre", proJahr * 3],
            ].map(([name, d]) => (
              <div key={name as string} className="flex flex-wrap items-baseline justify-between gap-2 py-1">
                <dt className="font-semibold">{name}</dt>
                <dd className="ml-auto font-mono text-lg font-semibold">
                  <span className="sr-only">beim Vergleichssatz {richtung(d as number)}: </span>
                  {euro.format(Math.abs(d as number))}
                </dd>
              </div>
            ))}
            <div className="mt-2 text-sm font-semibold">
              Rechenbeispiel. Angenommen sind derselbe Zollwert und dieselben Sätze in jedem der drei Jahre.
            </div>
          </dl>
        )}
        <div className="mt-3 text-sm text-ink-soft">
          Fiktive Vorgabewerte. Nur Wertzoll bei gleichem Zollwert. Die Differenz sagt nichts über einen
          Erstattungsanspruch aus.
        </div>
      </div>
    </fieldset>
  )
}

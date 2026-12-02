// Beispielbeleg für den Seitenkopf. Alle Daten sind erfunden.

function Zelle({ name, children, className = "" }: { name: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`zelle ${className}`}>
      <span className="feldname">{name}</span>
      <span className="feldwert text-[0.8rem] sm:text-[0.9rem]">{children}</span>
    </div>
  )
}

export function Beleg() {
  return (
    <figure className="beleg">
      <figcaption className="sr-only">
        Beispiel mit erfundenen Daten: Auszug aus einem Einfuhrabgabenbescheid mit zwei Positionen. Bei Position 1
        ist die Warennummer markiert, weil derselbe Artikel früher unter einer anderen Nummer angemeldet wurde. Bei
        Position 2 ist markiert, dass trotz Ursprung Südkorea keine Zollpräferenz beantragt wurde.
      </figcaption>

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-3 py-3">
        <span className="text-[1.05rem] font-bold" style={{ fontStretch: "84%" }}>
          Einfuhrabgabenbescheid, Auszug
        </span>
        <span className="text-[0.78rem] font-semibold text-ink-soft" style={{ fontStretch: "88%" }}>
          Beispiel, Daten erfunden
        </span>
      </div>

      <div aria-hidden="true">
        <div className="zelle bg-petrol-tint">
          <span className="feldname">Position 1</span>
          <span className="feldwert text-[0.8rem] sm:text-[0.9rem]">USB-C-Kabel mit Steckern, 1 m</span>
        </div>
        <div className="grid grid-cols-3">
          <Zelle name="Warennummer">
            <span className="marker" style={{ ["--ab" as string]: "0.6s" }}>8544 42 90</span>
          </Zelle>
          <Zelle name="Ursprungsland">CN</Zelle>
          <Zelle name="Begünstigung">100</Zelle>
        </div>
        <div className="grid grid-cols-3">
          <Zelle name="Zollwert">18.420,00 €</Zelle>
          <Zelle name="Zollsatz">3,3 %</Zelle>
          <Zelle name="Zoll">607,86 €</Zelle>
        </div>
        <div className="border-t border-petrol-line px-3 py-2.5">
          <p className="randnotiz">Derselbe Artikel lief im März unter 8544 42 10. Dort ist der Zollsatz frei.</p>
        </div>

        <div className="zelle bg-petrol-tint">
          <span className="feldname">Position 2</span>
          <span className="feldwert text-[0.8rem] sm:text-[0.9rem]">Teile für Flüssigkeitspumpen</span>
        </div>
        <div className="grid grid-cols-3">
          <Zelle name="Warennummer">8413 91 00</Zelle>
          <Zelle name="Ursprungsland">KR</Zelle>
          <Zelle name="Begünstigung">
            <span className="marker" style={{ ["--ab" as string]: "1.3s" }}>100</span>
          </Zelle>
        </div>
        <div className="grid grid-cols-3">
          <Zelle name="Zollwert">31.800,00 €</Zelle>
          <Zelle name="Zollsatz">1,7 %</Zelle>
          <Zelle name="Zoll">540,60 €</Zelle>
        </div>
        <div className="border-t border-petrol-line px-3 py-2.5">
          <p className="randnotiz">
            Ursprung Südkorea, aber keine Präferenz beantragt. Mit Ursprungsnachweis wären 0 % möglich.
          </p>
        </div>
      </div>
    </figure>
  )
}

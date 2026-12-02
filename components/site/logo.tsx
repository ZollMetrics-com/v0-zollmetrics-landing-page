// Das bisherige Zeichen (drei Balken und ein Punkt), ohne Verläufe und in den Farben der Seite.
export function Logo({ hell = false }: { hell?: boolean }) {
  const tinte = hell ? "#ffffff" : "#0b192c"
  const petrol = hell ? "#8fd0c4" : "#0e5e57"
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 48 46" width="29" height="28" aria-hidden="true" className="shrink-0">
        <rect x="0" y="11" width="12" height="35" rx="2" fill={tinte} />
        <rect x="18" y="21" width="12" height="25" rx="2" fill={tinte} opacity="0.55" />
        <rect x="36" y="1" width="12" height="45" rx="2" fill={petrol} />
        <circle cx="24" cy="6" r="5" fill="#ffc53d" />
      </svg>
      <span
        className="text-[1.4rem] leading-none"
        style={{ color: tinte, fontStretch: "88%", letterSpacing: "-0.015em" }}
      >
        <span style={{ fontWeight: 750 }}>Zoll</span>
        <span style={{ fontWeight: 400 }}>Metrics</span>
      </span>
    </span>
  )
}

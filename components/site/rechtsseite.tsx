import { Header } from "./header"
import { Footer } from "./footer"

export function Rechtsseite({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="wrap pt-12 pb-20 lg:pt-16 lg:pb-28">
        <h1 className="h-abschnitt hyphens-auto [overflow-wrap:anywhere]" style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)" }}>
          {titel}
        </h1>
        <div className="recht mt-8">{children}</div>
      </main>
      <Footer />
    </>
  )
}

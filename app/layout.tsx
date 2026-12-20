import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { archivo, plexMono } from "@/lib/fonts"
import { site } from "@/lib/site"
import { ChecklisteFenster } from "@/components/site/checkliste-fenster"
import "./globals.css"

const title = "ZollMetrics – Einfuhrbelege auf zu viel gezahlten Zoll prüfen"
const description =
  "Wir prüfen Ihre Einfuhrbelege auf zu viel gezahlten Zoll: Warennummern, Präferenzen, Zollwerte. Erstcheck mit 3 bis 10 Belegen, kostenlos und ohne Vertrag."

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s – ZollMetrics" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    url: site.url,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
}

export const viewport: Viewport = { themeColor: "#083c39" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${archivo.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <ChecklisteFenster />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}

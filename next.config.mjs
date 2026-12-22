/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Alte Adressen der früheren Unterseiten führen auf die passende Stelle der neuen Startseite.
  async redirects() {
    return [
      { source: "/loesung", destination: "/#pruefung", permanent: false },
      { source: "/ablauf-kosten", destination: "/#ablauf", permanent: false },
      { source: "/zielgruppe", destination: "/#passt", permanent: false },
      { source: "/sicherheit", destination: "/#belege", permanent: false },
      { source: "/datenraum", destination: "/", permanent: false },
      // Kurzadressen aus den Briefen. Die Kennung zeigt in der Auswertung, welcher Brief gewirkt hat.
      {
        source: "/b/i",
        destination: "/warennummern-check-2027?utm_source=brief&utm_campaign=importeure",
        permanent: false,
      },
      { source: "/b/s", destination: "/speditionen?utm_source=brief&utm_campaign=speditionen", permanent: false },
    ]
  },
}

export default nextConfig

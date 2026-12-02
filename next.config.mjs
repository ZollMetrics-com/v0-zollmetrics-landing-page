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
    ]
  },
}

export default nextConfig

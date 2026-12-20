// Erzeugt lib/checkliste-pdf.ts aus der PDF in dokumente/.
// Aufruf nach jeder Änderung an der PDF:  node scripts/pdf-modul.mjs
// Die PDF liegt als Text im Code, damit die Mail-Route sie auf Vercel sicher findet.
import { readFileSync, writeFileSync } from "node:fs"

const quelle = "dokumente/ZollMetrics-Checkliste-Zollpruefung.pdf"
const base64 = readFileSync(quelle).toString("base64")
writeFileSync(
  "lib/checkliste-pdf.ts",
  `// Automatisch erzeugt aus ${quelle}. Nicht von Hand ändern, sondern: node scripts/pdf-modul.mjs\n` +
    `export const checklisteDateiname = "ZollMetrics-Checkliste-Zollpruefung.pdf"\n` +
    `export const checklisteBase64 =\n  "${base64}"\n`
)
console.log(`lib/checkliste-pdf.ts geschrieben (${Math.round(base64.length / 1024)} KB)`)

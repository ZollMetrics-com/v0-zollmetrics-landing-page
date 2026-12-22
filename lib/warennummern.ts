// Zerlegt eine eingefügte Liste von Warennummern und gleicht sie mit dem Verzeichnis 2027 ab.
// Reine Funktionen ohne Zugriff auf Netz oder Browser. Getestet in tests/warennummern.test.mjs.

export const MAX_NUMMERN = 1000

export type Verzeichnis = {
  // Alle Warennummern, die 2027 gelten, achtstellig.
  gueltig: ReadonlySet<string>
  // Blatt 3_Neu der amtlichen Gegenüberstellung.
  neu: ReadonlySet<string>
  // Nummer aus 2026 mit ihren Nachfolgern 2027, so wie die Gegenüberstellung sie nennt.
  aenderungen: Readonly<Record<string, readonly string[]>>
}

export type Status = "entfaellt" | "neu" | "geaendert" | "unbekannt" | "ungueltig" | "unveraendert"

export type Zeile = {
  // So, wie die Nummer zuerst eingegeben wurde.
  eingabe: string
  // Auf acht Stellen gekürzt. Leer bei ungültigem Format.
  nummer: string
  status: Status
  nachfolger: string[]
  hinweis: string
  // Wie oft dieselbe Nummer in der Eingabe stand.
  anzahl: number
}

export type Ergebnis = {
  zeilen: Zeile[]
  gekuerzt: boolean
  zahlen: Record<Status | "geprueft", number>
  // Einträge über der Obergrenze. Sie wurden nicht geprüft.
  abgeschnitten: number
}

export const statusName: Record<Status, string> = {
  entfaellt: "Entfällt ab 2027",
  neu: "Neu ab 2027",
  geaendert: "geändert",
  unbekannt: "nicht im Verzeichnis 2027",
  ungueltig: "ungültiges Format",
  unveraendert: "unverändert",
}

const reihenfolge: Status[] = ["entfaellt", "geaendert", "neu", "unbekannt", "ungueltig", "unveraendert"]
const ziffern = /^\d{8}(?:\d{2,3})?$/
export const kuerzungHinweis =
  "Die Prüfung erfolgt ausschließlich auf Ebene der achtstelligen Warennummer. Die Gültigkeit der vollständigen Zolltarifnummer wird nicht geprüft."

// Trennt nach Zeile, Komma, Semikolon und Tab. Punkte und Leerzeichen dürfen in einer Nummer stehen
// ("8544 42 90", "8544.42.90"). Stehen mehrere vollständige Nummern mit Leerzeichen in einer Zeile,
// zählt jede für sich.
export function zerlege(text: string): string[] {
  const eintraege: string[] = []
  for (const roh of text.split(/[\n\r,;\t]+/)) {
    const teil = roh.trim()
    if (!teil) continue
    const stuecke = teil.split(/\s+/)
    const jedesVollstaendig = stuecke.length > 1 && stuecke.every((s) => /^\d{8,}$/.test(s.replaceAll(".", "")))
    if (jedesVollstaendig) eintraege.push(...stuecke)
    else eintraege.push(teil)
  }
  return eintraege
}

// Gibt die achtstellige Warennummer zurück oder null, wenn das Format nicht passt.
export function kuerze(eintrag: string): string | null {
  const nur = eintrag.replace(/[.\s]/g, "")
  return ziffern.test(nur) ? nur.slice(0, 8) : null
}

// 85444290 wird zu "8544 42 90". So bleibt eine führende Null auch in Excel erhalten.
export function gliedere(nummer: string): string {
  return `${nummer.slice(0, 4)} ${nummer.slice(4, 6)} ${nummer.slice(6, 8)}`
}

function bewerte(nummer: string, v: Verzeichnis): Pick<Zeile, "status" | "nachfolger" | "hinweis"> {
  const nachfolger = v.aenderungen[nummer]
  if (nachfolger?.length) {
    const bleibt = v.gueltig.has(nummer)
    if (nachfolger.length > 1) {
      return {
        status: bleibt ? "geaendert" : "entfaellt",
        nachfolger: [...nachfolger],
        hinweis: bleibt
          ? "Die Nummer gilt weiter, deckt aber nicht mehr alle Waren ab. Die Ware muss neu eingereiht werden."
          : "Mehrere Nachfolger möglich. Die Ware muss neu eingereiht werden.",
      }
    }
    return {
      status: bleibt ? "geaendert" : "entfaellt",
      nachfolger: [...nachfolger],
      hinweis: bleibt
        ? "Die Nummer gilt weiter, ihr Inhalt hat sich geändert. Bitte die Einreihung prüfen."
        : "Ab 2027 gilt die Nachfolgenummer. Bitte prüfen, ob sie zur Ware passt.",
    }
  }
  if (v.neu.has(nummer)) return { status: "neu", nachfolger: [], hinweis: "" }
  if (v.gueltig.has(nummer)) return { status: "unveraendert", nachfolger: [], hinweis: "" }
  return {
    status: "unbekannt",
    nachfolger: [],
    hinweis: "Steht nicht im Verzeichnis 2027 und nicht in der Gegenüberstellung. Bitte die Nummer prüfen.",
  }
}

export function pruefe(text: string, v: Verzeichnis, max = MAX_NUMMERN): Ergebnis {
  const alle = zerlege(text)
  const eintraege = alle.slice(0, max)
  const nachSchluessel = new Map<string, Zeile>()

  let gekuerzt = false
  for (const eingabe of eintraege) {
    const nummer = kuerze(eingabe)
    // Auch ein späteres Duplikat kann zusätzliche Tarifstellen enthalten.
    if (nummer && eingabe.replace(/[.\s]/g, "").length > 8) gekuerzt = true
    const schluessel = nummer ?? `?${eingabe}`
    const schon = nachSchluessel.get(schluessel)
    if (schon) {
      schon.anzahl += 1
      continue
    }
    nachSchluessel.set(
      schluessel,
      nummer === null
        ? {
            eingabe,
            nummer: "",
            status: "ungueltig",
            nachfolger: [],
            hinweis: "Erwartet werden 8, 10 oder 11 Ziffern.",
            anzahl: 1,
          }
        : { eingabe, nummer, anzahl: 1, ...bewerte(nummer, v) }
    )
  }

  const zeilen = [...nachSchluessel.values()]
  // Stabil sortiert: was Handlung braucht, steht oben.
  zeilen.sort((a, b) => reihenfolge.indexOf(a.status) - reihenfolge.indexOf(b.status))

  const zahlen = { geprueft: zeilen.length, entfaellt: 0, neu: 0, geaendert: 0, unbekannt: 0, ungueltig: 0, unveraendert: 0 }
  for (const z of zeilen) zahlen[z.status] += 1

  return { zeilen, zahlen, gekuerzt, abgeschnitten: alle.length - eintraege.length }
}

// Excel führt Zellen aus, die mit diesen Zeichen beginnen. Ein Hochkomma davor macht sie zu Text.
function zelle(wert: string): string {
  const sicher = /^[=+\-@\t\r]/.test(wert) ? `'${wert}` : wert
  return `"${sicher.replaceAll('"', '""')}"`
}

// Semikolon als Trenner und BOM am Anfang, damit Excel mit deutschen Einstellungen die Datei richtig öffnet.
export function alsCsv(ergebnis: Ergebnis): string {
  const kopf = ["Eingabe", "Warennummer", "Status", "Nachfolgenummer(n) 2027", "Hinweis", "Anzahl in der Eingabe"]
  const zeilen = ergebnis.zeilen.map((z) => [
    z.eingabe,
    z.nummer ? gliedere(z.nummer) : "",
    statusName[z.status],
    z.nachfolger.map(gliedere).join(", "),
    z.hinweis,
    String(z.anzahl),
  ])
  return "\uFEFF" + [kopf, ...zeilen].map((z) => z.map(zelle).join(";")).join("\r\n") + "\r\n"
}

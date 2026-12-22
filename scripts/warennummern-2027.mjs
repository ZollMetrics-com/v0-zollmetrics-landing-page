// Wandelt die zwei Destatis-Dateien zum Warenverzeichnis 2027 in lib/warennummern-2027.json um.
//
// Aufruf:  node scripts/warennummern-2027.mjs
// Quellen: daten/destatis-wa2027/ (siehe LIESMICH.md dort)
//
// Das Skript rät nichts. Weicht eine Datei vom erwarteten Aufbau ab oder widersprechen sich
// die Dateien, bricht es mit einer Meldung ab und schreibt nichts.
//
// Die XLSX-Dateien werden ohne Zusatzpaket gelesen: XLSX ist ein ZIP mit XML-Dateien.

import { readFileSync, writeFileSync } from "node:fs"
import { inflateRawSync } from "node:zlib"

const ORDNER = new URL("../daten/destatis-wa2027/", import.meta.url)
const ZIEL = new URL("../lib/warennummern-2027.json", import.meta.url)

const GEGENUEBERSTELLUNG = "Gegenueberstellung_numerisch_WA2027.xlsx"
const VERZEICHNIS = "SOVA_alle_gueltigen_Warennummern_WA2027.xlsx"

// Angaben von den Destatis-Seiten, abgerufen am 22.12.2026.
const META = {
  jahr: 2027,
  gegenueberstellung: {
    titel: "Numerische Gegenüberstellung der geänderten Warennummern für das Jahr 2027 zum Jahr 2026",
    stand: "November 2026",
    url: "https://www.destatis.de/DE/Methoden/Klassifikationen/Aussenhandel/Downloads/wa-gegenueberstellung-2027-2026.html",
  },
  verzeichnis: {
    titel: "Liste der gültigen Warennummern (Sova-Leitdatei), Ausgabe 2027",
    stand: "26.11.2026",
    url: "https://www.destatis.de/DE/Methoden/Klassifikationen/Aussenhandel/sova-leitdatei.html",
  },
  abgerufen: "22.12.2026",
}

function halt(meldung) {
  console.error(`\nAbbruch: ${meldung}\nEs wurde nichts geschrieben.\n`)
  process.exit(1)
}

// ---- XLSX lesen ---------------------------------------------------------------------------

function entpacke(puffer) {
  // Ende des ZIP suchen (End of Central Directory), dann das Inhaltsverzeichnis durchgehen.
  let ende = puffer.length - 22
  while (ende >= 0 && puffer.readUInt32LE(ende) !== 0x06054b50) ende--
  if (ende < 0) throw new Error("kein ZIP")
  const anzahl = puffer.readUInt16LE(ende + 10)
  let p = puffer.readUInt32LE(ende + 16)
  const dateien = new Map()
  for (let i = 0; i < anzahl; i++) {
    if (puffer.readUInt32LE(p) !== 0x02014b50) throw new Error("ZIP-Verzeichnis beschädigt")
    const verfahren = puffer.readUInt16LE(p + 10)
    const gepackt = puffer.readUInt32LE(p + 20)
    const nameLaenge = puffer.readUInt16LE(p + 28)
    const extraLaenge = puffer.readUInt16LE(p + 30)
    const kommentarLaenge = puffer.readUInt16LE(p + 32)
    const kopf = puffer.readUInt32LE(p + 42)
    const name = puffer.toString("utf8", p + 46, p + 46 + nameLaenge)
    const start = kopf + 30 + puffer.readUInt16LE(kopf + 26) + puffer.readUInt16LE(kopf + 28)
    const roh = puffer.subarray(start, start + gepackt)
    if (verfahren !== 0 && verfahren !== 8) throw new Error(`unbekanntes Packverfahren in ${name}`)
    dateien.set(name, () => (verfahren === 8 ? inflateRawSync(roh) : roh).toString("utf8"))
    p += 46 + nameLaenge + extraLaenge + kommentarLaenge
  }
  return dateien
}

const klartext = (s) =>
  s
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&")

const texte = (xml) => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => klartext(m[1])).join("")

function spalte(bezug) {
  let n = 0
  for (const z of bezug.match(/^[A-Z]+/)[0]) n = n * 26 + z.charCodeAt(0) - 64
  return n - 1
}

// Gibt ein Blatt als Liste von Zeilen zurück. Leere Zellen sind null, leere Zeilen fehlen.
function leseBlatt(datei, blattname) {
  let zip
  try {
    zip = entpacke(readFileSync(new URL(datei, ORDNER)))
  } catch (e) {
    halt(`${datei} fehlt oder ist keine XLSX-Datei (${e.message}).`)
  }
  const hole = (name) => {
    const f = zip.get(name)
    if (!f) halt(`${datei}: Teil ${name} fehlt.`)
    return f()
  }
  const blaetter = [...hole("xl/workbook.xml").matchAll(/<sheet\b[^>]*>/g)].map((m) => ({
    name: klartext(m[0].match(/\bname="([^"]*)"/)[1]),
    rid: m[0].match(/\br:id="([^"]*)"/)[1],
  }))
  const blatt = blaetter.find((b) => b.name === blattname)
  if (!blatt) halt(`${datei}: Blatt „${blattname}“ fehlt. Vorhanden: ${blaetter.map((b) => b.name).join(", ")}.`)
  const bezug = [...hole("xl/_rels/workbook.xml.rels").matchAll(/<Relationship\b[^>]*>/g)]
    .map((m) => m[0])
    .find((r) => r.includes(`Id="${blatt.rid}"`))
  const ziel = bezug.match(/\bTarget="([^"]*)"/)[1].replace(/^\/?(xl\/)?/, "xl/")
  const geteilt = zip.has("xl/sharedStrings.xml")
    ? [...hole("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => texte(m[1]))
    : []

  const zeilen = []
  for (const z of hole(ziel).matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const zeile = []
    for (const c of z[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attribute = c[1]
      const inhalt = c[2] ?? ""
      const art = attribute.match(/\bt="([^"]*)"/)?.[1]
      const v = inhalt.match(/<v>([\s\S]*?)<\/v>/)?.[1]
      let wert = null
      if (art === "s") wert = geteilt[Number(v)]
      else if (art === "inlineStr") wert = texte(inhalt)
      else if (v !== undefined) wert = art === "str" ? klartext(v) : Number(v)
      if (typeof wert === "string" && wert.trim() === "") wert = null
      if (wert !== null) zeile[spalte(attribute.match(/\br="([^"]*)"/)[1])] = wert
    }
    if (zeile.length) zeilen.push(Array.from(zeile, (w) => w ?? null))
  }
  return zeilen
}

// ---- Prüfen und umwandeln -----------------------------------------------------------------

const kopfGleich = (zeile, erwartet) =>
  erwartet.every((e, i) => String(zeile?.[i] ?? "").replace(/\s+/g, " ").trim() === e)

function nummer(wert, wo) {
  const n = String(wert ?? "").replace(/\s/g, "")
  if (!/^\d{8}$/.test(n)) halt(`${wo}: „${wert}“ ist keine achtstellige Warennummer.`)
  return n
}

function spalteA(datei, blattname, kopf) {
  const [erste, ...rest] = leseBlatt(datei, blattname)
  if (!kopfGleich(erste, [kopf])) halt(`${datei}, Blatt ${blattname}: Kopfzeile „${kopf}“ erwartet, gefunden: ${erste}.`)
  return rest.map((z, i) => nummer(z[0], `${datei}, Blatt ${blattname}, Zeile ${i + 2}`))
}

// 1. Alle Nummern, die 2027 gelten.
const [sovaKopf, ...sovaZeilen] = leseBlatt(VERZEICHNIS, "SOVA")
if (!kopfGleich(sovaKopf, ["WA2027", "EF2", "Text248", "BM-alph", "BM-num"])) {
  halt(`${VERZEICHNIS}: Kopfzeile WA2027, EF2, Text248, BM-alph, BM-num erwartet, gefunden: ${sovaKopf}.`)
}
const gueltig = sovaZeilen.map((z, i) => nummer(z[0], `${VERZEICHNIS}, Zeile ${i + 2}`))
const gueltigMenge = new Set(gueltig)
if (gueltigMenge.size !== gueltig.length) halt(`${VERZEICHNIS}: Warennummern kommen doppelt vor.`)
if (gueltig.length < 9000 || gueltig.length > 11000) {
  halt(`${VERZEICHNIS}: ${gueltig.length} Nummern gefunden. Erwartet werden rund 9.900. Bitte die Datei prüfen.`)
}

// 2. Die Gegenüberstellung 2026 zu 2027.
const [gesamtKopf, ...gesamt] = leseBlatt(GEGENUEBERSTELLUNG, "1_Gesamt")
if (!kopfGleich(gesamtKopf, ["WA2026", "Anzahl 2026", "WA2027", "Anzahl 2027", "Umsetzungsverhältnis 2026:2027"])) {
  halt(`${GEGENUEBERSTELLUNG}, Blatt 1_Gesamt: unerwartete Kopfzeile: ${gesamtKopf}.`)
}
const aenderungen = {}
const vorgaenger = {}
const paare = gesamt.map((z, i) => {
  const wo = `${GEGENUEBERSTELLUNG}, Blatt 1_Gesamt, Zeile ${i + 2}`
  const alt = nummer(z[0], wo)
  const neu = nummer(z[2], wo)
  if (!/^(1|m):(1|n)$/.test(String(z[4]))) halt(`${wo}: unbekanntes Umsetzungsverhältnis „${z[4]}“.`)
  ;(aenderungen[alt] ??= []).push(neu)
  ;(vorgaenger[neu] ??= []).push(alt)
  return { wo, alt, neu, anzahlAlt: z[1], anzahlNeu: z[3], verhaeltnis: z[4] }
})
for (const p of paare) {
  // Die Spalten „Anzahl“ und „Umsetzungsverhältnis“ müssen zu den gelesenen Zeilen passen.
  const n = aenderungen[p.alt].length
  const m = vorgaenger[p.neu].length
  if (p.anzahlAlt !== n) halt(`${p.wo}: Anzahl 2026 ist ${p.anzahlAlt}, gelesen wurden ${n} Nachfolger.`)
  if (p.anzahlNeu !== m) halt(`${p.wo}: Anzahl 2027 ist ${p.anzahlNeu}, gelesen wurden ${m} Vorgänger.`)
  const erwartet = `${m > 1 ? "m" : "1"}:${n > 1 ? "n" : "1"}`
  if (p.verhaeltnis !== erwartet) halt(`${p.wo}: Verhältnis ${p.verhaeltnis} angegeben, aus den Zeilen ergibt sich ${erwartet}.`)
  if (!gueltigMenge.has(p.neu)) halt(`${p.wo}: Nachfolger ${p.neu} steht nicht in der Liste der gültigen Nummern 2027.`)
}
for (const alt of Object.keys(aenderungen)) {
  if (new Set(aenderungen[alt]).size !== aenderungen[alt].length) halt(`Nachfolger von ${alt} kommen doppelt vor.`)
  aenderungen[alt].sort()
}

// 3. Die drei Einzellisten müssen dasselbe sagen wie die Gesamtliste.
const gleich = (a, b) => a.length === b.length && [...a].sort().every((x, i) => x === [...b].sort()[i])
const ungueltig = spalteA(GEGENUEBERSTELLUNG, "2_Ungültig", "WA2026")
const neu = spalteA(GEGENUEBERSTELLUNG, "3_Neu", "WA2027")
const wiederverwendet = spalteA(GEGENUEBERSTELLUNG, "4_Wiederverwendet", "WA2027")

for (const n of wiederverwendet) {
  // Nummer bleibt, Inhalt ändert sich: Sie zählt als geändert und nennt sich selbst als Nachfolger.
  if (!gueltigMenge.has(n)) halt(`Wiederverwendete Nummer ${n} steht nicht in der Liste der gültigen Nummern 2027.`)
  aenderungen[n] = [...new Set([...(aenderungen[n] ?? []), n])].sort()
}
const entfallen = Object.keys(aenderungen).filter((n) => !gueltigMenge.has(n))
if (!gleich(entfallen, ungueltig)) {
  halt(`Blatt 2_Ungültig (${ungueltig.length}) passt nicht zu den Nummern aus 1_Gesamt, die 2027 nicht mehr gelten (${entfallen.length}).`)
}
for (const n of ungueltig) if (gueltigMenge.has(n)) halt(`${n} gilt laut 2_Ungültig nicht mehr, steht aber in der Liste 2027.`)
const neuAusGesamt = Object.keys(vorgaenger).filter((n) => !aenderungen[n]?.includes(n) && !wiederverwendet.includes(n))
if (!gleich(neuAusGesamt, neu)) {
  halt(`Blatt 3_Neu (${neu.length}) passt nicht zu den Nachfolgern aus 1_Gesamt (${neuAusGesamt.length}).`)
}

// ---- Schreiben ----------------------------------------------------------------------------

const sortiert = Object.fromEntries(Object.keys(aenderungen).sort().map((k) => [k, aenderungen[k]]))
const daten = {
  ...META,
  zahlen: {
    gueltig: gueltig.length,
    geaendert: Object.keys(sortiert).length,
    entfallen: ungueltig.length,
    neu: neu.length,
    wiederverwendet: wiederverwendet.length,
  },
  neu: neu.sort(),
  aenderungen: sortiert,
  gueltig: gueltig.sort(),
}
writeFileSync(ZIEL, JSON.stringify(daten) + "\n")

console.log(`Geschrieben: lib/warennummern-2027.json
  gültige Warennummern 2027:   ${daten.zahlen.gueltig}
  geänderte Nummern aus 2026:  ${daten.zahlen.geaendert} (davon entfallen: ${daten.zahlen.entfallen}, wiederverwendet: ${daten.zahlen.wiederverwendet})
  neue Nummern 2027:           ${daten.zahlen.neu}
  Zeilen der Gegenüberstellung: ${paare.length}`)

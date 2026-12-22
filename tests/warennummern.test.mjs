// Aufruf: npm test
// Die Nummern hier sind ausgedachte Testwerte und kein Auszug aus dem Verzeichnis.
import test from "node:test"
import assert from "node:assert/strict"
import { alsCsv, gliedere, kuerze, pruefe, zerlege } from "../lib/warennummern.ts"

const v = {
  gueltig: new Set(["11111111", "22222222", "33333333", "44444441", "44444442", "55555555", "66666661"]),
  aenderungen: {
    "99999999": ["11111111"], // 1:1
    "44444444": ["44444441", "44444442"], // 1:n
    "55555555": ["55555555", "66666661"], // Nummer bleibt, wird aber aufgeteilt
  },
}
const eine = (text) => pruefe(text, v).zeilen[0]

test("zerlegt nach Zeile, Komma, Semikolon und Tab", () => {
  assert.deepEqual(zerlege("11111111\n22222222\r\n33333333,44444444;55555555\t66666666"), [
    "11111111", "22222222", "33333333", "44444444", "55555555", "66666666",
  ])
})

test("Leerzeichen und Punkte in einer Nummer trennen nicht", () => {
  assert.deepEqual(zerlege("1111 11 11\n2222.22.22"), ["1111 11 11", "2222.22.22"])
  assert.equal(kuerze("1111 11 11"), "11111111")
  assert.equal(kuerze("2222.22.22"), "22222222")
  assert.equal(kuerze("2222.22.22.00 0"), "22222222")
})

test("mehrere vollständige Nummern in einer Zeile zählen einzeln", () => {
  assert.deepEqual(zerlege("11111111 22222222  3333.33.33"), ["11111111", "22222222", "3333.33.33"])
})

test("leere Zeilen und doppelte Trenner werden übersprungen", () => {
  assert.deepEqual(zerlege("\n\n11111111;;\n , \n22222222\n"), ["11111111", "22222222"])
  assert.deepEqual(zerlege("   \n\t"), [])
})

test("8 bis 11 Stellen werden angenommen und auf 8 gekürzt", () => {
  assert.equal(kuerze("11111111"), "11111111")
  assert.equal(kuerze("111111119"), "11111111")
  assert.equal(kuerze("1111111199"), "11111111")
  assert.equal(kuerze("11111111999"), "11111111")
})

test("alles andere ist ein ungültiges Format", () => {
  for (const falsch of ["1111111", "111111119999", "1111111A", "abc", "1111-11-11", "8544/42/90", "１１１１１１１１"]) {
    assert.equal(kuerze(falsch), null, falsch)
  }
  const z = eine("1111111")
  assert.equal(z.status, "ungueltig")
  assert.equal(z.nummer, "")
  assert.equal(z.eingabe, "1111111")
})

test("führende Nullen bleiben erhalten", () => {
  assert.equal(kuerze("01012100"), "01012100")
  assert.equal(gliedere("01012100"), "0101 21 00")
})

test("unveränderte Nummer", () => {
  const z = eine("22222222")
  assert.equal(z.status, "unveraendert")
  assert.deepEqual(z.nachfolger, [])
})

test("1:1-Änderung nennt den einen Nachfolger", () => {
  const z = eine("9999 99 99")
  assert.equal(z.status, "geaendert")
  assert.deepEqual(z.nachfolger, ["11111111"])
  assert.doesNotMatch(z.hinweis, /neu eingereiht/)
})

test("1:n-Änderung nennt alle Nachfolger und verlangt neue Einreihung", () => {
  const z = eine("44444444")
  assert.equal(z.status, "geaendert")
  assert.deepEqual(z.nachfolger, ["44444441", "44444442"])
  assert.match(z.hinweis, /Mehrere Nachfolger/)
  assert.match(z.hinweis, /neu eingereiht/)
})

test("Nummer, die weiter gilt, aber aufgeteilt wurde, zählt als geändert", () => {
  const z = eine("55555555")
  assert.equal(z.status, "geaendert")
  assert.deepEqual(z.nachfolger, ["55555555", "66666661"])
  assert.match(z.hinweis, /gilt weiter/)
  assert.match(z.hinweis, /neu eingereiht/)
})

test("elfstellige Nummer wird über ihre ersten acht Stellen geprüft", () => {
  assert.equal(eine("44444444000").status, "geaendert")
  assert.equal(eine("22222222990").status, "unveraendert")
})

test("Nummer, die nirgends vorkommt", () => {
  const z = eine("77777777")
  assert.equal(z.status, "unbekannt")
  assert.deepEqual(z.nachfolger, [])
})

test("Duplikate werden zusammengefasst, auch bei anderer Schreibweise und Länge", () => {
  const e = pruefe("22222222\n2222 22 22\n2222.22.22\n22222222000\nabc\nabc", v)
  assert.equal(e.zeilen.length, 2)
  const gut = e.zeilen.find((z) => z.nummer === "22222222")
  assert.equal(gut.anzahl, 4)
  assert.equal(gut.eingabe, "22222222")
  assert.equal(e.zeilen.find((z) => z.status === "ungueltig").anzahl, 2)
  assert.equal(e.zahlen.geprueft, 2)
})

test("Kennzahlen ergeben zusammen die Zahl der geprüften Nummern", () => {
  const e = pruefe("22222222\n99999999\n44444444\n77777777\nabc\n33333333", v)
  assert.deepEqual(e.zahlen, { geprueft: 6, geaendert: 2, unbekannt: 1, ungueltig: 1, unveraendert: 2 })
  const { geprueft, ...rest } = e.zahlen
  assert.equal(Object.values(rest).reduce((a, b) => a + b, 0), geprueft)
})

test("Geänderte stehen oben, die Reihenfolge der Eingabe bleibt sonst erhalten", () => {
  const e = pruefe("22222222\nabc\n77777777\n44444444\n33333333\n99999999", v)
  assert.deepEqual(
    e.zeilen.map((z) => z.eingabe),
    ["44444444", "99999999", "77777777", "abc", "22222222", "33333333"]
  )
})

test("mehr als 1.000 Einträge werden abgeschnitten und gemeldet", () => {
  const viele = Array.from({ length: 1005 }, (_, i) => String(10000000 + i)).join("\n")
  const e = pruefe(viele, v)
  assert.equal(e.zahlen.geprueft, 1000)
  assert.equal(e.abgeschnitten, 5)
  assert.equal(pruefe("22222222", v).abgeschnitten, 0)
})

test("leere Eingabe ergibt ein leeres Ergebnis", () => {
  const e = pruefe("  \n ", v)
  assert.equal(e.zeilen.length, 0)
  assert.equal(e.zahlen.geprueft, 0)
})

test("CSV: Semikolon, BOM, gegliederte Nummern und kein ausführbarer Zellinhalt", () => {
  const csv = alsCsv(pruefe('44444444\n=SUMME(A1)\n01012100\nsagt "hallo"', { ...v, gueltig: new Set(["01012100"]) }))
  assert.ok(csv.startsWith("\uFEFF"))
  const zeilen = csv.slice(1).trimEnd().split("\r\n")
  assert.equal(zeilen.length, 5)
  assert.match(zeilen[0], /^"Eingabe";"Warennummer 2026";"Status";"Nachfolgenummer\(n\) 2027";"Hinweis";/)
  assert.match(zeilen[1], /^"44444444";"4444 44 44";"geändert";"4444 44 41, 4444 44 42";/)
  assert.ok(csv.includes(`"'=SUMME(A1)"`))
  assert.ok(csv.includes('"0101 21 00";"unverändert"'))
  assert.ok(csv.includes('"sagt ""hallo"""'))
})

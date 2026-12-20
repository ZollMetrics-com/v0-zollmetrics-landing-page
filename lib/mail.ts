import nodemailer from "nodemailer"
import { site } from "@/lib/site"
import { begrenzt, STUNDE } from "@/lib/schutz"
import { checklisteBase64, checklisteDateiname } from "@/lib/checkliste-pdf"

// Gemeinsame Bausteine für alle Mails der Website (Erstcheck und Kontaktformular).
//
// Umgebungsvariablen in Vercel:
//   SMTP_HOST               z. B. smtppro.zoho.eu
//   SMTP_PORT               465 (SSL) oder 587 (STARTTLS)
//   SMTP_USER               das Postfach, über das gesendet wird, z. B. contact@zollmetrics.com
//   SMTP_PASSWORD           App-Passwort dieses Postfachs
//   COMPANY_RECEIVER_EMAIL  wohin Anfragen gehen; ohne Angabe an die Adresse aus lib/site.ts
//   MAIL_FROM               nur nötig, wenn der Absender vom SMTP_USER abweichen soll

export function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export function gueltigeMail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value)
}

// Zeilenumbrüche haben in Betreff und Namen nichts verloren.
export function einzeilig(value: unknown, max = 120): string {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max)
}

export const absender = () => process.env.MAIL_FROM || process.env.SMTP_USER || site.email
export const empfaenger = () => process.env.COMPANY_RECEIVER_EMAIL || site.email

export function transporter() {
  const port = parseInt(process.env.SMTP_PORT || "465")
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  })
}

// ---------------------------------------------------------------------------
// Automatische Eingangsbestätigung an den Absender eines Formulars.
// Bewusst ohne Bilder und ohne Formulareingaben: Bilder blockieren viele Mailprogramme,
// und fremde Eingaben gehören nicht in eine Mail, die an eine frei eingetragene Adresse geht.
// ---------------------------------------------------------------------------

type Art = "erstcheck" | "kontakt" | "checkliste"

type Inhalt = {
  betreff: string; titel: string; absatz: string; schritte: string[]; schluss: string
  liste?: string // Überschrift über den Schritten
  fuss?: string // letzte Zeile der Mail
}

const inhalt: Record<Art, Inhalt> = {
  checkliste: {
    betreff: "Ihre Checkliste zur Zollprüfung – ZollMetrics",
    titel: "Ihre Checkliste zur Zollprüfung",
    absatz: "im Anhang finden Sie die Checkliste als PDF, zwei Seiten zum Ausdrucken und Abhaken.",
    liste: "So nutzen Sie die Liste",
    schritte: [
      "Gehen Sie die Punkte durch und haken Sie ab, was vorliegt.",
      "Suchen Sie die gelb markierten Belege zu einigen Sendungen heraus.",
      "Laden Sie 3 bis 10 davon im Erstcheck hoch. Wir sehen sie für Sie durch.",
    ],
    schluss: "Der Erstcheck ist kostenlos und verpflichtet Sie zu nichts.",
    fuss:
      "Sie erhalten diese E-Mail, weil die Checkliste auf zollmetrics.com für diese Adresse angefordert wurde. Waren Sie das nicht, können Sie die Nachricht ignorieren.",
  },
  erstcheck: {
    betreff: "Ihr Erstcheck ist bei uns eingegangen – ZollMetrics",
    titel: "Ihre Belege sind angekommen",
    absatz: "vielen Dank für Ihre Anfrage. Ihre Angaben und Belege liegen uns vor und werden bearbeitet.",
    schritte: [
      "Wir gleichen Ihre Belege miteinander ab.",
      "Was auffällt, sieht sich einer von uns an, bevor es in Ihr Ergebnis kommt.",
      "Sie erhalten das Ergebnis schriftlich, in der Regel innerhalb von zwei Werktagen.",
    ],
    schluss: "Der Erstcheck ist kostenlos und verpflichtet Sie zu nichts.",
  },
  kontakt: {
    betreff: "Ihre Nachricht ist bei uns eingegangen – ZollMetrics",
    titel: "Ihre Nachricht ist angekommen",
    absatz: "vielen Dank für Ihre Nachricht. Sie liegt uns vor und wird bearbeitet.",
    schritte: [
      "Wir lesen Ihre Nachricht und klären, wer von uns Ihnen am besten antwortet.",
      "Sie erhalten in Kürze eine persönliche Antwort, in der Regel innerhalb von zwei Werktagen.",
    ],
    schluss: `Belege schicken Sie uns am besten über den Erstcheck auf ${site.url.replace("https://", "")}, nicht als Anhang per E-Mail.`,
  },
}

const HINWEIS =
  "ZollMetrics wertet Belege datenbasiert aus und leistet keine Rechts-, Steuer- oder Zollberatung."

export function bestaetigung(art: Art): { subject: string; text: string; html: string } {
  const c = inhalt[art]
  const adresse = ["ZollMetrics, Gesellschaft bürgerlichen Rechts", ...site.address].join(", ")
  const gesellschafter = `Gesellschafter: ${site.partners.join(", ")}`
  const web = site.url.replace("https://", "")

  const text = [
    "Guten Tag,",
    "",
    c.absatz,
    "",
    `${c.liste ?? "So geht es weiter"}:`,
    ...c.schritte.map((s, i) => `${i + 1}. ${s}`),
    "",
    c.schluss,
    "",
    "Wenn es eilt, erreichen Sie uns direkt:",
    `Telefon: ${site.phoneDisplay}`,
    `E-Mail:  ${site.email}`,
    "",
    "Mit freundlichen Grüßen",
    "ZollMetrics",
    "",
    adresse,
    gesellschafter,
    web,
    "",
    HINWEIS,
    c.fuss ?? "Dies ist eine automatische Eingangsbestätigung.",
  ].join("\n")

  const F = "font-family:Arial,Helvetica,sans-serif;"
  const zeile = "font-size:16px;line-height:25px;"
  const schritte = c.schritte
    .map(
      (s, i) =>
        `<tr><td valign="top" style="padding:0 10px 8px 0;${F}${zeile}color:#0e5e57;font-weight:bold;">${i + 1}.</td><td style="padding:0 0 8px 0;${F}${zeile}color:#0b192c;">${esc(s)}</td></tr>`
    )
    .join("")

  const html = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.titel)}</title>
</head>
<body style="margin:0;padding:0;background:#f2f5f2;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(c.absatz)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f2f5f2;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;">
<tr><td style="background:#083c39;padding:22px 32px;${F}font-size:23px;line-height:28px;color:#ffffff;"><strong>Zoll</strong>Metrics</td></tr>
<tr><td style="background:#ffc53d;height:5px;line-height:5px;font-size:0;">&nbsp;</td></tr>
<tr><td style="padding:32px 32px 8px 32px;${F}color:#0b192c;">
<h1 style="margin:0 0 18px 0;${F}font-size:24px;line-height:31px;font-weight:bold;color:#083c39;">${esc(c.titel)}</h1>
<p style="margin:0 0 14px 0;${zeile}">Guten Tag,</p>
<p style="margin:0 0 22px 0;${zeile}">${esc(c.absatz)}</p>
<p style="margin:0 0 8px 0;${zeile}font-weight:bold;">${esc(c.liste ?? "So geht es weiter")}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px 0;">${schritte}</table>
<p style="margin:0 0 24px 0;${zeile}">${esc(c.schluss)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 26px 0;">
<tr><td style="background:#e6efec;border-left:4px solid #0e5e57;padding:16px 18px;${F}${zeile}color:#0b192c;">
<strong>Wenn es eilt, erreichen Sie uns direkt</strong><br>
Telefon: <a href="tel:${esc(site.phoneHref)}" style="color:#0e5e57;font-weight:bold;text-decoration:none;">${esc(site.phoneDisplay)}</a><br>
E-Mail: <a href="mailto:${esc(site.email)}" style="color:#0e5e57;font-weight:bold;text-decoration:none;">${esc(site.email)}</a>
</td></tr>
</table>
<p style="margin:0 0 28px 0;${zeile}">Mit freundlichen Grüßen<br><strong>ZollMetrics</strong></p>
</td></tr>
<tr><td style="border-top:1px solid #c9d8d4;padding:18px 32px 24px 32px;${F}font-size:12px;line-height:19px;color:#4d5f66;">
${esc(adresse)}<br>
${esc(gesellschafter)}<br>
<a href="${esc(site.url)}" style="color:#0e5e57;">${esc(web)}</a><br><br>
${esc(HINWEIS)}<br>
${esc(c.fuss ?? "Dies ist eine automatische Eingangsbestätigung.")}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`

  return { subject: c.betreff, text, html }
}

// Schickt die Bestätigung. Ein Fehler hier darf die eigentliche Anfrage nicht scheitern lassen.
export async function sendeBestaetigung(an: unknown, art: Art) {
  if (!gueltigeMail(an)) return
  // Dieselbe Adresse bekommt höchstens zwei Bestätigungen pro Stunde, alle zusammen höchstens 40.
  // So lässt sich das Formular nicht benutzen, um fremde Postfächer zu fluten.
  if (begrenzt(`bestaetigung:${an.toLowerCase()}`, 2, STUNDE) || begrenzt("bestaetigung:alle", 40, STUNDE)) return
  try {
    await transporter().sendMail({
      from: { name: "ZollMetrics", address: absender() },
      to: an,
      replyTo: site.email || absender(),
      ...bestaetigung(art),
      headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" },
    })
  } catch (error) {
    console.error(`Eingangsbestätigung (${art}) fehlgeschlagen:`, error instanceof Error ? error.message : error)
  }
}

// Schickt die Checkliste als PDF. Anders als die Eingangsbestätigung ist das hier die eigentliche
// Leistung: Der Aufrufer erfährt, ob die Begrenzung gegriffen hat, und Fehler beim Versand werden weitergereicht.
export async function sendeCheckliste(an: string): Promise<"gesendet" | "begrenzt"> {
  if (begrenzt(`checkliste:${an.toLowerCase()}`, 2, STUNDE) || begrenzt("checkliste:alle", 60, STUNDE)) return "begrenzt"
  await transporter().sendMail({
    from: { name: "ZollMetrics", address: absender() },
    to: an,
    replyTo: site.email || absender(),
    ...bestaetigung("checkliste"),
    attachments: [
      { filename: checklisteDateiname, content: Buffer.from(checklisteBase64, "base64"), contentType: "application/pdf" },
    ],
    headers: { "Auto-Submitted": "auto-generated" },
  })
  return "gesendet"
}

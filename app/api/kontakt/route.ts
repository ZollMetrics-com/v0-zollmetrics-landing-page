import { NextRequest, NextResponse } from "next/server"
import { absender, einzeilig, empfaenger, esc, gueltigeMail, sendeBestaetigung, transporter } from "@/lib/mail"
import { absenderIp, begrenzt, eigeneSeite, MINUTE } from "@/lib/schutz"

// Nimmt das Kontaktformular entgegen: eine Mail an ZollMetrics, eine Eingangsbestätigung an den Absender.

export async function POST(req: NextRequest) {
  try {
    if (!eigeneSeite(req)) return NextResponse.json({ error: "Nicht erlaubt." }, { status: 403 })
    if (begrenzt(`kontakt:${absenderIp(req)}`, 5, 10 * MINUTE)) {
      return NextResponse.json({ error: "Zu viele Anfragen." }, { status: 429 })
    }

    const body = await req.json()

    // Honigtopf und Zeitfalle: Menschen sehen das Feld nicht und brauchen länger als drei Sekunden.
    // Trifft eines davon zu, tun wir so, als sei alles gut, und verschicken nichts.
    if (body?.firmenseite || !(Number(body?.dauer) >= 3000)) return NextResponse.json({ success: true })

    const name = einzeilig(body?.name)
    const unternehmen = einzeilig(body?.unternehmen)
    const telefon = einzeilig(body?.telefon, 60)
    const email = String(body?.email ?? "").trim()
    const nachricht = String(body?.nachricht ?? "").trim().slice(0, 5000)

    if (!name || !nachricht || !gueltigeMail(email)) {
      return NextResponse.json({ error: "Bitte Name, E-Mail und Nachricht angeben." }, { status: 400 })
    }

    const zeile = (label: string, value: string) =>
      value
        ? `<tr><td style="padding:6px 12px 6px 0;color:#4d5f66;font-size:14px;width:130px;vertical-align:top">${label}</td><td style="padding:6px 0;color:#0b192c;font-size:14px">${esc(value)}</td></tr>`
        : ""

    await transporter().sendMail({
      from: { name: "ZollMetrics Web-Formular", address: absender() },
      to: empfaenger(),
      replyTo: email,
      subject: `Neue Kontaktanfrage: ${unternehmen || name}`,
      text: [
        `Name: ${name}`,
        ...(unternehmen ? [`Unternehmen: ${unternehmen}`] : []),
        `E-Mail: ${email}`,
        ...(telefon ? [`Telefon: ${telefon}`] : []),
        "",
        nachricht,
      ].join("\n"),
      html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px">
<p style="margin:0 0 14px;font-size:18px;font-weight:bold;color:#083c39">Neue Kontaktanfrage über die Website</p>
<table cellpadding="0" cellspacing="0" border="0">
${zeile("Name", name)}${zeile("Unternehmen", unternehmen)}${zeile("E-Mail", email)}${zeile("Telefon", telefon)}
</table>
<p style="margin:18px 0 6px;font-size:14px;color:#4d5f66">Nachricht</p>
<div style="border-left:4px solid #0e5e57;background:#f2f5f2;padding:12px 16px;font-size:15px;line-height:23px;color:#0b192c;white-space:pre-wrap">${esc(nachricht)}</div>
<p style="margin:18px 0 0;font-size:12px;color:#4d5f66">Antworten Sie einfach auf diese Mail, sie geht an ${esc(email)}.</p>
</div>`,
    })

    await sendeBestaetigung(email, "kontakt")

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("kontakt route error:", err instanceof Error ? err.message : err)
    return NextResponse.json({ error: "Interner Fehler." }, { status: 500 })
  }
}

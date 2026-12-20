import { NextRequest, NextResponse } from "next/server"
import { absender, einzeilig, empfaenger, esc, gueltigeMail, sendeCheckliste, transporter } from "@/lib/mail"
import { absenderIp, begrenzt, eigeneSeite, MINUTE } from "@/lib/schutz"

// Schickt die Checkliste Zollprüfung als PDF an die angegebene Adresse
// und meldet die Anforderung an ZollMetrics.

export async function POST(req: NextRequest) {
  try {
    if (!eigeneSeite(req)) return NextResponse.json({ error: "Nicht erlaubt." }, { status: 403 })
    if (begrenzt(`checkliste-ip:${absenderIp(req)}`, 5, 10 * MINUTE)) {
      return NextResponse.json({ error: "Zu viele Anfragen." }, { status: 429 })
    }

    const body = await req.json()

    // Honigtopf und Zeitfalle wie beim Kontaktformular.
    if (body?.firmenseite || !(Number(body?.dauer) >= 2000)) return NextResponse.json({ success: true })

    const email = String(body?.email ?? "").trim()
    if (!gueltigeMail(email)) {
      return NextResponse.json({ error: "Bitte eine gültige E-Mail-Adresse angeben." }, { status: 400 })
    }
    const kontaktErlaubt = body?.kontakt === true
    const quelle = einzeilig(body?.quelle, 40) || "unbekannt"

    if ((await sendeCheckliste(email)) === "begrenzt") {
      return NextResponse.json({ error: "Zu viele Anfragen." }, { status: 429 })
    }

    // Die Meldung an uns ist Nebensache. Scheitert sie, hat der Besucher seine Checkliste trotzdem.
    try {
      await transporter().sendMail({
        from: { name: "ZollMetrics Web-Formular", address: absender() },
        to: empfaenger(),
        replyTo: kontaktErlaubt ? email : undefined,
        subject: `Checkliste angefordert${kontaktErlaubt ? " (Kontakt erlaubt)" : ""}`,
        text: [
          "Die Checkliste Zollprüfung wurde angefordert und verschickt.",
          "",
          `E-Mail: ${email}`,
          `Kontaktaufnahme per E-Mail erlaubt: ${kontaktErlaubt ? "JA" : "NEIN"}`,
          `Angefordert über: ${quelle}`,
          "",
          kontaktErlaubt
            ? "Die Person hat eingewilligt, dass ZollMetrics sie zu diesem Thema per E-Mail kontaktiert."
            : "Die Person hat NICHT eingewilligt. Bitte nicht zu Werbezwecken anschreiben.",
        ].join("\n"),
        html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:#0b192c;max-width:600px">
<p style="margin:0 0 12px;font-size:18px;font-weight:bold;color:#083c39">Checkliste angefordert</p>
<p style="margin:0 0 12px">E-Mail: <strong>${esc(email)}</strong><br>Angefordert über: ${esc(quelle)}</p>
<p style="margin:0;padding:12px 16px;border-left:4px solid ${kontaktErlaubt ? "#1b7347" : "#b93a26"};background:#f2f5f2">
<strong>Kontaktaufnahme per E-Mail erlaubt: ${kontaktErlaubt ? "JA" : "NEIN"}</strong><br>
${kontaktErlaubt ? "Die Person hat eingewilligt, dass ZollMetrics sie zu diesem Thema per E-Mail kontaktiert." : "Die Person hat nicht eingewilligt. Bitte nicht zu Werbezwecken anschreiben."}
</p></div>`,
      })
    } catch (error) {
      console.error("Meldung zur Checkliste fehlgeschlagen:", error instanceof Error ? error.message : error)
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("checkliste route error:", err instanceof Error ? err.message : err)
    return NextResponse.json({ error: "Interner Fehler." }, { status: 500 })
  }
}

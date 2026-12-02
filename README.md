# ZollMetrics – Website

Next.js-Seite für www.zollmetrics.com, gehostet bei Vercel.

## Inhalte ändern

- **Telefon, E-Mail, Anschrift, Gesellschafter:** `lib/site.ts`. E-Mail und Anschrift sind dort noch leer.
  Sobald sie eingetragen sind, erscheinen sie automatisch in Fußzeile, Impressum und Datenschutzerklärung.
- **Texte der Startseite:** `app/page.tsx` (Listen am Anfang der Datei).
- **Beispielbericht:** `components/site/bericht.tsx`. Alle Daten darin sind erfunden.
- **Farben und Schrift:** `app/globals.css`. Die Schriftdateien liegen in `app/fonts`.

## Formular

Das Formular lädt die Dateien über Uploadcare hoch und schickt die Angaben mit den Links per E-Mail
(`app/api/upload-to-drive/route.ts`). Dafür müssen in Vercel gesetzt sein:
`NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `COMPANY_RECEIVER_EMAIL`.

## Lokal starten

```bash
npm install
npm run dev
```

---

## Herkunft des Projekts (v0)

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_zcX7b5K22RW2DU80zsg0CkSSEiUk)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

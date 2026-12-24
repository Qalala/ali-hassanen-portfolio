# Ali Hassanen Portfolio

Interactive Matrix-themed portfolio for Ali Mohamed Hassanen, a software engineering graduate in Giza, Egypt. The site covers projects, credentials, a CRT boot sequence, a command terminal, and a contact form.

The stack is:
- **Frontend**: Next.js + React + TypeScript + Tailwind CSS
- **Motion**: GSAP + Motion + Lenis
- **Backend**: Next.js Route Handlers + Nodemailer (Gmail SMTP)
- **Media**: Canvas rain, Web Audio API, official YouTube and Spotify embeds

## Tech stack
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP
- Motion
- Lenis
- Nodemailer
- Canvas API
- Web Audio API
- YouTube IFrame API
- Spotify Embed iFrame API
- YouTube / Spotify oEmbed
- Vercel Analytics
- next/font (Share Tech Mono, Noto Sans Arabic)

## Features
- Matrix rain with Arabic and English glyphs
- Full-screen CRT boot sequence with skip
- Header vinyl music player for YouTube or Spotify links
- Command terminal (` key)
- Project archive, IEEE paper panel, and credentials
- Contact form with Gmail SMTP and QR codes
- Privacy, terms, sitemap, and custom 404

## Pages
- `/` home
- `/projects` project archive
- `/contact` contact form and QR codes
- `/thank-you` form confirmation
- `/privacy` and `/terms`
- custom 404

## Run locally

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open http://localhost:3000

## Contact form email

The form sends through Gmail SMTP with an App Password.

1. Turn on 2-Step Verification for the sending Gmail account.
2. Create an App Password at https://myaccount.google.com/apppasswords
3. Paste that 16-character password into `SMTP_PASS` in `.env.local`.
4. Restart `npm run dev`.

Keep `.env.local` private. It is gitignored.

## Deploy

The app is ready for Vercel. Set `NEXT_PUBLIC_SITE_URL` to the live domain and add the SMTP variables from `.env.example`.

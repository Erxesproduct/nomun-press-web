# NOMUN PRESS — Printing & Publishing Website

Modern, bilingual (English & Mongolian) editorial website for **NOMUN PRESS**, built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

## Customizing Company Details & Confirming Services

1. **Contact info, social links & Google Maps**: Edit `src/data/siteConfig.ts`.
   - Facebook page (`https://www.facebook.com/profile.php?id=61578391757581`) and Messenger (`https://m.me/61578391757581`) are pre-configured.
   - Replace phone, email, address, working hours, WhatsApp number, and Google Maps embed URL, and flip `isPlaceholder: false`.
2. **Services catalog**: Edit `src/data/services.ts`.
   - Unconfirmed services are marked with `confirmed: false` (`Editable Placeholder` badge). Flip `confirmed: true` once verified with NOMUN PRESS.
3. **Quote Request Backend**:
   - `POST /api/quote` accepts `multipart/form-data` (including artwork uploads up to 25 MB).
   - Submissions are stored in `data/quotes.json` and uploaded files in `uploads/`.
   - Optionally set `QUOTE_WEBHOOK_URL` in `.env.local` to forward every quote inquiry to Slack, Telegram, Email, or a CRM.

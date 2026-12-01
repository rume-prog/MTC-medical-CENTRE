# MTC Medical Centre — Website

Marketing website for MTC Medical Centre, a diagnostic laboratory in Westlands, Nairobi.
Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Project layout

```
src/
  config/site.ts        # SINGLE SOURCE OF TRUTH — all content lives here
  lib/                  # hours (Nairobi time), validation, WhatsApp, formatting
  components/           # layout + UI + booking components
  app/                  # routes: / /services /book /about /faq /contact /privacy /terms
  app/api/booking/      # POST endpoint — validates, honeypots, rate-limits, emails via Resend
_archive/               # old static site (excluded from build & lint)
CONFIRM.md              # checklist of details to confirm with the client
```

## Editing content

Almost everything lives in **`src/config/site.ts`**. Change hours, services, standards,
FAQs, phone, address or email there — every page updates automatically. Items marked
`// CONFIRM WITH CLIENT` need real details before launch (see `CONFIRM.md`).

- To remove **Pathology and Histology**, delete that one object from `site.services`.
- To swap the logo, edit `src/components/layout/Logo.tsx`.
- To add an OG image, put a 1200×630 PNG in `public/` and set `seo.ogImage` in config.

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key for booking emails |
| `BOOKING_TO_EMAIL` | Inbox that receives booking requests |
| `BOOKING_FROM_EMAIL` | Sender address (must be verified in Resend) |

`.env.local` is gitignored. Without these, the booking form still works but shows a
"please call us" message instead of emailing.

## Deploy

Works on **Netlify** or **Vercel** with zero config — push to Git and import the repo.
Set the three environment variables in the host's dashboard. `sitemap.xml` and
`robots.txt` are generated automatically at `/sitemap.xml` and `/robots.txt`.

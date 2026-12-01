# CONFIRM WITH CLIENT — items needing real details before launch

Everything below is marked `// CONFIRM WITH CLIENT` in `src/config/site.ts` or in page
comments. None of these words appear on the public pages.

## Business details
- **Email** — `site.email` is `info@example.com` (placeholder). Used in config, footer,
  contact page, privacy/terms pages.
- **Licence number** — `licenceNumber` is a placeholder; footer shows
  "[PLACEHOLDER] Practice licence no.".
- **Domain** — `seo.siteUrl` is `https://mtcmedical.co.ke` (assumed). Update if different.
- **Address** — "Euro Towers, Muthithi Road, First Floor, Westlands, Nairobi" — confirm
  exact unit/floor and that Westlands is correct. Map uses a Google Maps search query,
  not a pinned location.
- **Spelling** — "Medical Centre" vs "Medical Center": confirm official spelling.

## Opening hours
- Mon–Fri 8:00–20:00, Sat 8:00–17:00, Sun 9:00–13:00 — confirm these are the real lab
  hours. Used by the Open-now status, booking slot generation, hours tables and JSON-LD.
- **Public holidays** — contact page notes we may be closed; confirm the policy.

## Services & test menu
- **Test menus** — the "What's included" lists for all 7 services are generic
  placeholders; confirm the real tests offered per department.
- **Pathology and Histology** — confirm whether this service is actually offered; it is
  a single object in `site.services` — delete it to remove it everywhere.
- **Paediatric collection** — confirm children are accepted for blood draws.
- **Booking types** — "New patient / Follow-up test / Walk-in / Corporate / group" —
  confirm which apply.
- **Home collection** — FAQ mentions it; confirm whether it is offered.

## Preparation & turnaround
- **Fasting rules** — confirm which tests require fasting and for how long.
- **Turnaround times** — "routine results within 48 hours; complex tests on request" and
  culture/pathology timeframes need confirmation.
- **Quality control** — confirm accreditation/QC program (e.g. KEPHIS, ISO 15189) before
  claiming "strict internal and external quality control".
- **Wait times** — "sample within 20 minutes of arrival for scheduled appointments" needs
  confirmation.
- **Name badges** — confirm all staff wear name badges.
- **Result delivery** — confirm how patients receive results (pickup, WhatsApp, email).

## Policies
- **Complaints** — "acknowledged within 2 working days, full response within 7 working
  days" — confirm policy.
- **Rights and responsibilities** wording — review with client.
- **Data retention** — privacy page mentions retention "as required by regulations";
  confirm the actual period.
- **Pricing** — site says "Contact us for pricing" everywhere; confirm this is the
  desired approach (no prices published).
- **Legal review** — privacy policy and terms are plain-language drafts needing review
  by a Kenyan lawyer before launch (marked on the pages themselves).

## Booking & forms
- **Resend** — set `RESEND_API_KEY`, `BOOKING_TO_EMAIL` and `BOOKING_FROM_EMAIL` in
  `.env.local` (see `.env.example`). Until configured, the API returns a friendly
  "call us" error.
- **Sender domain** — `BOOKING_FROM_EMAIL` must be a verified domain/address in Resend.
- **Rate limit** — in-memory, per instance; fine for a brochure site, swap for
  Redis/Upstash if traffic grows.
- **WhatsApp number** — `254110535294` assumed; confirm.
- **Mission statement** — wording on the home/about pages is from the brief; confirm.

## Assets
- **Logo** — text placeholder in `src/components/layout/Logo.tsx`; swap in the real logo.
- **OG image** — add a 1200×630 `public/og-image.png` and set `seo.ogImage` in config.
- **Social links** — `site.social` is empty; add real profile URLs when available.

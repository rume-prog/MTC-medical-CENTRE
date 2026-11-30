# CONFIRM WITH CLIENT — items needing real details before launch

Everything below is marked `// CONFIRM WITH CLIENT` in `js/config.js` or `<!-- CONFIRM WITH CLIENT -->` in the HTML. None of these words appear on the public pages.

## Business details
- **Licence number** — `licenceNumber` in `js/config.js` is a placeholder; footer shows "[PLACEHOLDER licence number]".
- **Email address** — `info@mtcmedical.co.ke` is assumed; confirm it is correct (used in config, footers, contact page, JSON-LD).
- **Spelling** — "Medical Centre" vs "Medical Center": confirm official spelling (used everywhere, including JSON-LD and page titles).
- **Exact address** — "Euro Towers, Muthithi Road, First Floor, Westlands, Nairobi" — confirm street number/unit and that Westlands is correct; map embed uses a Google Maps query, not a pinned location.

## Opening hours
- Mon–Fri 8:00–20:00, Sat 8:00–17:00, Sun 9:00–13:00 — confirm these are the real lab hours. Used by `js/hours.js` (Open now status), booking slot generation, hours tables and JSON-LD `openingHoursSpecification`.

## Services & test menu
- **Test menus** — the "What's included" lists for all 7 services are generic placeholders; confirm the real tests offered per department (phlebotomy, clinical biochemistry, hematology/coagulation, microbiology, immunology, urinalysis, pathology/histology).
- **Pathology and Histology** — confirm whether this service is actually offered; it is marked for confirmation in config.
- **Paediatric collection** — confirm children are accepted for blood draws.
- **Booking types** — "New patient / Follow-up test / Walk-in / Corporate / group" — confirm which apply.

## Preparation & turnaround
- **Fasting rules** — confirm which tests require fasting and for how long.
- **Turnaround times** — "routine results within 48 hours; complex tests on request" and culture/pathology timeframes need confirmation.
- **Quality control** — confirm accreditation/QC program (e.g. KEPHIS, ISO 15189) before claiming "strict internal and external quality control".
- **Wait times** — "sample within 20 minutes of arrival for scheduled appointments" needs confirmation.
- **Name badges** — confirm all staff wear name badges.

## Policies
- **Complaints** — "acknowledged within 2 working days, full response within 7 working days" — confirm policy.
- **Rights and responsibilities** wording — review with client.
- **Pricing** — site says "Contact us for pricing" everywhere; confirm this is the desired approach (no prices published).

## Booking & forms
- **Formspree** — `booking.formspreeId` is `YOUR_FORMSPREE_ID`; create a form at formspree.io and paste the ID, then set `booking.method` to `"formspree"` or `"both"`. Submissions go to the Formspree-registered email.
- **WhatsApp number** — `254110535294` assumed; confirm.
- **Mission statement** — wording on the home page is a placeholder pending client approval.

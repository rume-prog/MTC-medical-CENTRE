# MTC Medical Centre — Website

A fast, mobile-first, accessible website for MTC Medical Centre, Nairobi.
Plain HTML + CSS + vanilla JavaScript — **no build step, no dependencies**.

## Run it locally

Any static file server works. Options:

```powershell
# Option 1: Python
python -m http.server 8000

# Option 2: VS Code "Live Server" extension (right-click index.html → Open with Live Server)

# Option 3: npx serve
npx serve .
```

Then open http://localhost:8000

## Editing the content

**Almost everything lives in one file: `js/config.js`.** Open it and search for `[PLACEHOLDER]`:

| What | Where |
|---|---|
| Lab name, phone, email, licence no. | `name`, `phoneDisplay`, `phoneTel`, `email`, `licenceNumber` |
| Address & Google Maps links | `address` |
| Opening hours | `hours` (24-hour format, `null` = closed) |
| Booking method (WhatsApp / Formspree) | `booking.method`, `booking.formspreeId`, `booking.timeSlots` |
| Services list | `services` |
| Quick links on home page | `quickLinks` |

Laboratory details (phone, address, hours) are already filled in. To change them,
edit `js/config.js` and the matching text in the `.html` files (search for
the phone number or address).

### Booking setup

- **WhatsApp (default):** set `whatsappNumber` in `config.js` to the lab's
  WhatsApp number in international format without `+` (e.g. `254712345678`).
  Submitting the form opens WhatsApp with a pre-filled message.
- **Formspree:** create a free form at https://formspree.io, put the form ID in
  `booking.formspreeId`, and set `booking.method` to `"formspree"` or `"both"`.

## Deploy

### Netlify / Vercel (recommended)

1. Push this folder to a GitHub repo.
2. On Netlify: **Add new site → Import from Git** → pick the repo. No build
   command needed — set **Publish directory** to the repo root (`.`).
3. On Vercel: **Add New → Project** → import repo. Framework preset: **Other**.
   No build command; output directory `.`.

### GitHub Pages

Settings → Pages → deploy from branch → root folder. Site will be live at
`https://<username>.github.io/<repo>/`.

## Notes

- Opening-hours status uses `Africa/Nairobi` time automatically.
- The appointment form validates Kenyan phone numbers (`07XX`, `01XX`, `+254`)
  and blocks past dates.
- All images should be compressed before adding (aim < 200 KB each).

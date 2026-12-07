# Mohamed Elbana — Editorial Portfolio Demo

A modern, multi-page static portfolio showcase built with zero external dependencies so it deploys cleanly and instantaneously on both **GitHub Pages** and **Cloudflare Pages**.

## Pages Included
- `index.html` — Home page (Editorial Bento Hero, Sample Portrait Slot, Kinetic Ribbon, Sample Metrics, Featured Projects, and Direct Send Email Postcard)
- `projects.html` — Filterable Sample Case Studies with interactive detail modal
- `about.html` — About, Sample Experience Timeline, Credentials, and Languages
- `contact.html` — Copyable Contact Cards & Direct Send Email Form
- `style.css` — Self-contained styling with 3 switchable palettes (`Warm Editorial`, `Swiss Cobalt`, `Warm Dark`)
- `main.js` — Theme persistence, animations, project filters, case study modal, photo preview swap, and email form handler

## Deploy to Cloudflare Pages (Recommended)
1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select this GitHub repository.
3. Use these settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Click **Save and Deploy**. Cloudflare automatically serves clean URLs (`/projects`, `/about`, `/contact`) over global CDN with free SSL.

## Activate Real Email Delivery (Free, Zero Backend)
1. Get a free Access Key at [web3forms.com](https://web3forms.com) using your email address.
2. Open `main.js` and paste your key into `WEB3FORMS_ACCESS_KEY`.
3. Update `FALLBACK_EMAIL` and the visible sample email (`hello@example.com`) across the HTML files whenever you are ready to go live with your real info.

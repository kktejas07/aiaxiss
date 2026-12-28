# AI AXISS website

React + TypeScript + Tailwind CSS (Vite). 23 pages, dark and light themes, and an animated light-strand hero.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in dist/
```

## Before going live

1. **`src/site.ts`** – fill in every `[PLACEHOLDER]`: email, phones, WhatsApp, addresses. Each one stays hidden from visitors until it is filled in (`src/content.ts` does this). Set `calendarUrl` for a "Book a call" link and `formEndpoint` for the contact form (without it the form opens the visitor's email app; with no email either, the Contact page points to LinkedIn).
2. **Client names** – `site.clients` is shown publicly on the Home page. Keep only names you have permission to use.
3. **Placeholders in content** – Careers roles and Insights articles (`src/data/pages.json`), case studies and testimonials (`src/data/case-studies.json`), privacy policy and terms (`src/data/legal.json`, text from your lawyer). Insights, Case studies, Privacy and Terms are hidden from the menu and show "page not found" until they have real content; they appear by themselves once filled in. Add more entries by copying the first one.
4. **Photos** – put the founder photo in `public/` and set `founderPhoto` in `src/site.ts`. For an article picture add `"img": "/file.jpg"` to the article in `pages.json`.
5. **Videos** – the hero background is drawn in code, so it needs no video. The looping videos (Key benefits orb, the three showcase cards on Home and the closing band on every page) load from MotionSites' servers (URLs in `src/site.ts`). Download them into `public/assets/` and point `site.ts` at the local copies so the site does not depend on those links. Check your MotionSites licence covers production use.
6. **Copy review** – service descriptions, healthcare, banking and public-sector statements are drafts. Remove anything you cannot back up.

## Where things are

- `src/data/home.json`, `capabilities.json`, `pages.json` – page content (edit text here)
- `src/content.ts` – decides what is ready to show
- `src/pages/` – Home, Capabilities, About, Contact, Detail (all solution/service/people pages), Misc (case studies, legal, 404)
- `src/components/` – Navbar (fixed top bar, mobile menu, theme switch, scroll progress), StrandsHero (the Home hero with animated light strands), NeuralField (animated network background), Reveal, Footer, shared UI
- `src/index.css` – theme colors for dark and light

## Hosting

The `Dockerfile` builds the site and serves it with nginx on port 80 (`nginx.conf` sends
unknown paths to `index.html`, which the client-side routes need, and answers `/healthz`).
In Dockploy the Frontend app uses Docker context `frontend` and Dockerfile `Dockerfile`.

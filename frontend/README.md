# AI AXISS website

React + TypeScript + Tailwind CSS (Vite). 23 pages, dark and light themes, and an animated light-strand hero.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in dist/
```

## Before going live

1. **`src/site.ts`** – replace every `[PLACEHOLDER]`: email, phones, WhatsApp, addresses. Set `calendarUrl` for a "Book a call" link and `formEndpoint` for the contact form (without it the form opens the visitor's email app).
2. **Client names** – `site.clients` is shown publicly on the Home page. Keep only names you have permission to use.
3. **Placeholders in content** – Careers roles, Insights articles (`src/data/pages.json`), Case studies, testimonials and legal text (`src/pages/Misc.tsx`).
4. **Photos** – the founder, team and article boxes are placeholders; swap each for an `<img>`.
5. **Videos** – the hero background is drawn in code, so it needs no video. The looping videos (Key benefits orb, the three showcase cards on Home and the closing band on every page) load from MotionSites' servers (URLs in `src/site.ts`). Download them into `public/assets/` and point `site.ts` at the local copies so the site does not depend on those links. Check your MotionSites licence covers production use.
6. **Copy review** – service descriptions, healthcare, banking and public-sector statements are drafts. Remove anything you cannot back up.

## Where things are

- `src/data/home.json`, `capabilities.json`, `pages.json` – page content (edit text here)
- `src/pages/` – Home, Capabilities, About, Contact, Detail (all solution/service/people pages), Misc (case studies, legal, 404)
- `src/components/` – Navbar (fixed top bar, mobile menu, theme switch, scroll progress), StrandsHero (the Home hero with animated light strands), NeuralField (animated network background), Reveal, Footer, shared UI
- `src/index.css` – theme colors for dark and light

## Hosting

The `Dockerfile` builds the site and serves it with nginx on port 80 (`nginx.conf` sends
unknown paths to `index.html`, which the client-side routes need, and answers `/healthz`).
In Dockploy the Frontend app uses Docker context `frontend` and Dockerfile `Dockerfile`.

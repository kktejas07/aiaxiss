# AI AXISS website

React + TypeScript + Tailwind CSS (Vite). 22 pages plus a blog, dark and light themes, and an animated light-strand hero.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in dist/
```

## Before going live

1. **Client names** – `site.clients` in `src/site.ts` is shown publicly on the Home page. Keep only names you have permission to use.
2. **Legal text** – the Privacy policy and Terms (`src/pages/Misc.tsx`) are plain-language drafts. Have legal counsel review them.
3. **Copy review** – service descriptions and the healthcare, banking and public-sector statements are drafts. Remove anything you cannot back up.
4. **Videos** – the looping videos come from MotionSites and are served from `public/assets/video/`, compressed to 720p without sound. To swap one, use `ffmpeg -i in.mp4 -an -vf scale=-2:720 -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart out.mp4` and give it a new file name, because browsers keep the old one for 30 days. Check your MotionSites licence covers production use.
5. **Book a call** – set `calendarUrl` in `src/site.ts` to show a booking link on the Contact page.

## Contact form

The form posts JSON to `${VITE_API_URL}/api/contact` (default `https://api.aiaxiss.com`), which the
backend saves in the `enquiries` table. If the backend cannot be reached, the visitor is told to
email `hr@aiaxiss.com`. To read enquiries, set `ADMIN_TOKEN` on the backend and call
`GET /api/enquiries` with `Authorization: Bearer <token>`.

## Careers

Open roles live in `src/data/jobs.ts`. Each role's `posted` date must be the real day it went live.
Add a role at the top of the list, or delete an entry to close it.

## Blog

Insights articles live in `src/data/posts.ts`. Add an entry at the top of the list to publish a new
post, and add its address to `public/sitemap.xml`.

## Where things are

- `src/data/home.json`, `capabilities.json`, `pages.json`, `posts.ts` – page and blog content (edit text here)
- `src/pages/` – Home, Capabilities, About, Contact, Detail (all solution/service/people pages), Blog (Insights list and articles), Misc (legal, 404)
- `src/components/` – Navbar (fixed top bar, mobile menu, theme switch, scroll progress), StrandsHero (the Home hero with animated light strands), NeuralField (animated network background), Reveal, Footer, shared UI
- `src/index.css` – theme colors for dark and light

## Hosting

The `Dockerfile` builds the site and serves it with nginx on port 80 (`nginx.conf` sends
unknown paths to `index.html`, which the client-side routes need, and answers `/healthz`).
In Dockploy the Frontend app uses Docker context `frontend` and Dockerfile `Dockerfile`.

## Job applications

Each role on Careers has an application form with resume upload (PDF, DOC or DOCX, up to 5 MB), plus a
general application at the bottom. It posts to `${VITE_API_URL}/api/apply`. The backend saves the
application and resume in the database and, once SMTP is set, emails it to HR with the resume attached.
If sending fails, the form tells the applicant to email hr@aiaxiss.com instead.

## Search and AI visibility (SEO, AEO, GEO)

`npm run build` writes a complete HTML file for every page (`scripts/prerender.mjs`), so search engines
and AI assistants read the real content without running JavaScript. It also writes:

- `sitemap.xml` with every page, built from the routes (hidden pages are left out)
- `llms.txt`, a plain-text guide to the company and site for AI assistants
- structured data per page: Organization, WebSite, FAQPage (Home), JobPosting (Careers), Service, Article, BreadcrumbList

Titles, descriptions and structured data live in `src/seo.ts`; the Home questions in `src/data/faq.ts`.
`public/robots.txt` allows search engines and AI crawlers. Job `posted` dates in `src/data/jobs.ts` must be
the real date each role was posted. Unknown addresses get `app.html` (see `nginx.conf`).

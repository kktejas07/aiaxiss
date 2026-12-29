// Runs after the Vite build. Writes a complete HTML file for every page (content, title, description,
// link-preview tags and structured data), plus sitemap.xml and llms.txt. Search engines, AI assistants and
// link previews read this raw HTML, so they see the real content without running JavaScript.
// nginx serves dist/<page>/index.html first (try_files $uri/index.html); the app then takes over in the browser.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';

const SITE = 'https://aiaxiss.com';
const { render, seoFor, allRoutes, llmsTxt } = await import(pathToFileURL(resolve('dist-ssr', 'entry-server.js')).href);

const base = readFileSync(join('dist', 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const swap = (html, re, value) => {
  if (!re.test(html)) throw new Error(`prerender: tag not found for ${re}`);
  return html.replace(re, () => value);
};
const today = new Date().toISOString().slice(0, 10);
const entries = [];

for (const route of allRoutes()) {
  const seo = seoFor(route);
  const url = SITE + route;
  // A 1200x630 card per article (public/insights/og/<slug>.png) when it exists; else the page's default card.
  const slug = route.startsWith('/insights/') ? route.split('/')[2] : '';
  const image = slug && existsSync(join('public', 'insights', 'og', `${slug}.png`)) ? `${SITE}/insights/og/${slug}.png` : seo.image;
  let h = base;
  h = swap(h, /<title>.*?<\/title>/, `<title>${esc(seo.title)}</title>`);
  h = swap(h, /<meta name="description" content=".*?" \/>/, `<meta name="description" content="${esc(seo.description)}" />`);
  h = swap(h, /<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`);
  h = swap(h, /<meta property="og:type" content=".*?" \/>/, `<meta property="og:type" content="${seo.type}" />`);
  h = swap(h, /<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${esc(seo.title)}" />`);
  h = swap(h, /<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${esc(seo.description)}" />`);
  h = swap(h, /<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${url}" />`);
  h = swap(h, /<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${image}" />`);
  const ld = seo.jsonld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n    ');
  h = swap(h, /<\/head>/, `  ${ld}\n  </head>`);
  h = swap(h, /<div id="root"><\/div>/, `<div id="root">${render(route)}</div>`);
  const dir = route === '/' ? 'dist' : join('dist', ...route.split('/').filter(Boolean));
  entries.push([dir, h, url, seo.lastmod ?? today]);
}
// Write after rendering everything, so the Home page file does not replace the template mid-run.
for (const [dir, html] of entries) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

// Addresses that are not a real page get this empty shell (see nginx.conf), marked so search engines skip it.
writeFileSync(join('dist', 'app.html'), swap(base, /<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex" />'));
writeFileSync(join('dist', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(([, , url, lastmod]) => `  <url><loc>${url}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join('dist', 'llms.txt'), llmsTxt());
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerender: wrote ${entries.length} pages, sitemap.xml and llms.txt`);

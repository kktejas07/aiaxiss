// After the Vite build, write one HTML file per Insights article with that article's own
// title, description and image in the head. Link previews (LinkedIn, WhatsApp, Slack) read the
// raw HTML and do not run JavaScript, so without this every article shows the homepage card.
// nginx serves dist/insights/<slug>/index.html first (try_files $uri/index.html).
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const SITE = 'https://aiaxiss.com';
const tmp = join('dist', '.posts.mjs');
await build({ entryPoints: ['src/data/posts.ts'], outfile: tmp, format: 'esm', bundle: true, logLevel: 'silent' });
const { posts } = await import(pathToFileURL(tmp).href);
rmSync(tmp);

const base = readFileSync(join('dist', 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const swap = (html, re, value) => {
  if (!re.test(html)) throw new Error(`prerender-meta: tag not found for ${re}`);
  return html.replace(re, () => value);
};

for (const p of posts) {
  const url = `${SITE}/insights/${p.slug}`;
  const title = `${p.title} | AI AXISS`;
  // A 1200x630 card per article (public/insights/og/<slug>.png) when it exists; else the homepage card.
  const image = existsSync(join('public', 'insights', 'og', `${p.slug}.png`)) ? `${SITE}/insights/og/${p.slug}.png` : `${SITE}/og-image.png`;
  let h = base;
  h = swap(h, /<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  h = swap(h, /<meta name="description" content=".*?" \/>/, `<meta name="description" content="${esc(p.excerpt)}" />`);
  h = swap(h, /<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`);
  h = swap(h, /<meta property="og:type" content=".*?" \/>/, `<meta property="og:type" content="article" />`);
  h = swap(h, /<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${esc(title)}" />`);
  h = swap(h, /<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${esc(p.excerpt)}" />`);
  h = swap(h, /<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${url}" />`);
  h = swap(h, /<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${image}" />`);
  const dir = join('dist', 'insights', p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), h);
}
console.log(`prerender-meta: wrote ${posts.length} article pages`);

import { site, allPages } from './site';
import pages from './data/pages.json';
import caseData from './data/case-studies.json';
import legalData from './data/legal.json';

// Unfinished content never reaches visitors. A value that is empty or still holds a [PLACEHOLDER IN CAPITALS]
// counts as not filled in, and whatever depends on it stays hidden until the real text is there.
const filled = (v: string) => v.trim() !== '' && !/\[[A-Z][^\]a-z]*\]/.test(v);
export const ready = (...values: string[]) => values.every(filled);

const or = (v: string) => (ready(v) ? v : '');
export const contact = {
  email: or(site.email),
  phoneUS: or(site.phoneUS),
  phoneIN: or(site.phoneIN),
  whatsapp: or(site.whatsapp),
  addressUS: or(site.addressUS),
  addressIN: or(site.addressIN),
};
export const telHref = (v: string) => `tel:${v.replace(/[^\d+]/g, '')}`;
export const whatsappHref = (v: string) => `https://wa.me/${v.replace(/\D/g, '')}`;

export const cases = caseData.cases.filter((c) => ready(...Object.values(c)));
export const quotes = caseData.quotes.filter((q) => ready(...Object.values(q)));

// A legal page is shown only when every section and the date are written, never in part.
export const legal = legalData;
export const legalReady = (kind: 'privacy' | 'terms') =>
  ready(legal[kind].updated, ...legal[kind].sections.map((s) => s.text));

const hasArticles = pages.insights.sections.some((s) => s.type === 'slots' && s.items.some((it) => ready(it.t, it.d)));
const hidden: Record<string, boolean> = {
  '/insights': !hasArticles,
  '/case-studies': cases.length === 0 && quotes.length === 0,
  '/privacy': !legalReady('privacy'),
  '/terms': !legalReady('terms'),
};
export const isHidden = (path: string) => hidden[path] ?? false;

// The "All pages" menu and the footer, without pages that have nothing to show yet.
export const sitemap = allPages
  .map((g) => ({ ...g, links: g.links.filter(([to]) => !isHidden(to)) }))
  .filter((g) => g.links.length > 0);

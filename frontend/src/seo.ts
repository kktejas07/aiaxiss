// Titles, descriptions and structured data for every page. Used when the site is built to write a
// complete HTML file per page, so search engines and AI assistants can read the content without running scripts.
import pagesData from './data/pages.json';
import { faq } from './data/faq';
import { jobs } from './data/jobs';
import { posts } from './data/posts';
import { hiddenPages, site } from './site';

const ORIGIN = 'https://aiaxiss.com';
type PageData = { title: string; eyebrow: string; intro: string };
const pages = pagesData as unknown as Record<string, PageData>;
const detailSlugs = Object.keys(pages).filter((s) => !hiddenPages.includes(s));
const detailTitle = (t: string) => t.replace(/^AI AXISS (.)(.*)$/, (_m, a: string, b: string) => `${a.toUpperCase()}${b} | AI AXISS`);

const fixed: Record<string, [string, string]> = {
  '/': ['AI AXISS | AI-powered engineering and talent', 'AI AXISS designs and builds AI systems, then puts the engineers in place to run them. AI integration, product development, application support and staffing from Princeton, NJ and Hyderabad.'],
  '/capabilities': ['Capabilities | AI AXISS', 'AI solutions and integration, product development, software engineering, IT consulting, application and IT support, staffing, cloud, data and technical assessment.'],
  '/about': ['About | AI AXISS', 'AI AXISS builds AI systems and the teams that run them, with hubs in Princeton, NJ and Hyderabad. Founded in 2015.'],
  '/contact': ['Contact AI AXISS', 'Tell AI AXISS what you are building or hiring for. Email hr@aiaxiss.com or call +1 609-434-9913.'],
  '/news': ['HR tech and immigration news | AI AXISS', 'Short summaries of what is changing in HR technology and US immigration, each linked to its original source.'],
  '/insights': ['Insights | AI AXISS', 'Practical writing from AI AXISS on running AI in production, AI integration, hiring, application support and delivery.'],
  '/privacy': ['Privacy policy | AI AXISS', 'How AI AXISS collects, uses and protects personal information on this website.'],
  '/terms': ['Terms of use | AI AXISS', 'The terms that apply when you use the AI AXISS website.'],
};

export function allRoutes(): string[] {
  return [...Object.keys(fixed), ...detailSlugs.map((s) => `/${s}`), ...posts.map((p) => `/insights/${p.slug}`)];
}

const org = { '@type': 'Organization', name: 'AI AXISS', url: ORIGIN, logo: `${ORIGIN}/icon-512.png` };
const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + path })),
});
const place = (city: string, region: string, country: string) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: city, addressRegion: region, addressCountry: country } });

export type Seo = { title: string; description: string; type: 'website' | 'article'; image: string; jsonld: object[]; lastmod?: string };

export function seoFor(path: string): Seo {
  const image = `${ORIGIN}/og-image.png`;
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'AI AXISS', url: ORIGIN };
  if (path.startsWith('/insights/')) {
    const p = posts.find((x) => `/insights/${x.slug}` === path)!;
    return {
      title: `${p.title} | AI AXISS`, description: p.excerpt, type: 'article', image, lastmod: p.date,
      jsonld: [
        { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.excerpt, datePublished: p.date, dateModified: p.date, articleSection: p.category, author: org, publisher: org, mainEntityOfPage: ORIGIN + path },
        crumbs([['Home', '/'], ['Insights', '/insights'], [p.title, path]]),
      ],
    };
  }
  const slug = path.slice(1);
  if (pages[slug]) {
    const p = pages[slug];
    const jsonld: object[] = [crumbs([['Home', '/'], [p.eyebrow, path]])];
    if (slug === 'careers') {
      for (const j of jobs) {
        jsonld.push({
          '@context': 'https://schema.org', '@type': 'JobPosting', title: j.title, datePosted: j.posted, employmentType: 'FULL_TIME',
          identifier: { '@type': 'PropertyValue', name: 'AI AXISS', value: j.id },
          description: `<p>${j.summary}</p><p><strong>What you will do</strong></p><ul>${j.duties.map((d) => `<li>${d}</li>`).join('')}</ul><p><strong>What we look for</strong></p><ul>${j.requirements.map((d) => `<li>${d}</li>`).join('')}</ul>`,
          hiringOrganization: { ...org, sameAs: ORIGIN },
          jobLocation: [place('Hyderabad', 'Telangana', 'IN'), place('Princeton', 'NJ', 'US')],
          url: `${ORIGIN}/careers#${j.id}`,
        });
      }
    } else if (!['solutions', 'consultants'].includes(slug)) {
      jsonld.push({ '@context': 'https://schema.org', '@type': 'Service', name: p.eyebrow, description: p.intro, provider: org, areaServed: ['US', 'IN'], url: ORIGIN + path });
    }
    return { title: detailTitle(p.title), description: p.intro, type: 'website', image, jsonld };
  }
  const [title, description] = fixed[path] ?? fixed['/'];
  const jsonld: object[] = path === '/'
    ? [website, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
    : [crumbs([['Home', '/'], [title.split(' | ')[0], path]])];
  if (path === '/contact') jsonld.push({ '@context': 'https://schema.org', '@type': 'ContactPage', url: ORIGIN + path, mainEntity: { ...org, email: site.email, telephone: site.phone } });
  return { title, description, type: 'website', image, jsonld };
}

// Plain-text guide for AI assistants (served as /llms.txt).
export function llmsTxt(): string {
  const line = (path: string) => { const s = seoFor(path); return `- [${s.title.split(' | ')[0]}](${ORIGIN}${path}): ${s.description}`; };
  return [
    '# AI AXISS', '',
    '> AI AXISS designs and builds AI systems and provides the engineers to run them. Services: AI solutions and integration, product development, software engineering, mobile apps, IT consulting, application support, IT support, AI and technology staffing, cloud and data, and technical assessment. Hubs in Princeton, New Jersey (US) and Hyderabad (India). Founded in 2015.', '',
    `Contact: ${site.email}, ${site.phone}, ${ORIGIN}/contact`, '',
    '## Main pages', ...['/', '/capabilities', '/about', '/contact', '/insights', '/news'].map(line), '',
    '## Services and domains', ...detailSlugs.filter((s) => !['careers', 'consultants'].includes(s)).map((s) => line(`/${s}`)), '',
    '## Careers', line('/careers'), line('/consultants'), ...jobs.map((j) => `- ${j.title} (${j.location}, ${j.type}, posted ${j.posted}): ${j.summary}`), '',
    '## Articles', ...posts.map((p) => line(`/insights/${p.slug}`)), '',
    '## Frequently asked questions', ...faq.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ].join('\n');
}

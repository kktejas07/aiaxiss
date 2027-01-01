import pagesData from '../data/pages.json';
import { contactAbout } from '../site';
import { useMeta } from '../meta';
import Jobs from '../components/Jobs';
import { Band, Cards, CtaBand, Eyebrow, H2, PageHero, Phones, Slots, Tiles, Wrap, type PhoneData, type Tile } from '../components/ui';

type Section =
  | { type: 'phones'; title: string; phones: PhoneData[] }
  | { type: 'tiles'; label: string; title: string; items: Tile[] }
  | { type: 'cards'; title: string; items: { t: string; d: string }[] }
  | { type: 'slots'; title: string; ratio: string; items: { label: string; t: string; d: string }[] };
type Page = { title: string; eyebrow: string; h1: string[]; intro: string; sections: Section[]; cta: string; ctaBtn: string };
// Where each page's main button goes: straight to the application forms, or to the contact form with the topic chosen.
const ctaTo: Record<string, string> = {
  careers: '/careers#open-roles',
  consultants: '/careers#general',
  'ai-integration': contactAbout('AI solutions and integration'),
  'product-development': contactAbout('Product development'),
  'mobile-apps': contactAbout('Mobile app development'),
  'application-support': contactAbout('Application support'),
  'it-support': contactAbout('IT support'),
};
const pages = pagesData as unknown as Record<string, Page>;

export default function Detail({ slug }: { slug: string }) {
  const p = pages[slug];
  useMeta(p.title.replace(/^AI AXISS (.)(.*)$/, (_m, a: string, b: string) => `${a.toUpperCase()}${b} | AI AXISS`), p.intro);
  return (
    <>
      <PageHero eyebrow={p.eyebrow} h1={p.h1} intro={p.intro} cta={p.ctaBtn} ctaTo={ctaTo[slug]} />
      {p.sections.map((s, i) => {
        if (s.type === 'phones') return <Band key={i}><Wrap><Eyebrow>Sample screens</Eyebrow><H2>{s.title}</H2><Phones phones={s.phones} /></Wrap></Band>;
        if (s.type === 'tiles') return <section key={i}><Wrap><Eyebrow>{s.label}</Eyebrow><H2>{s.title}</H2><Tiles items={s.items} /></Wrap></section>;
        if (s.type === 'cards') return <Band key={i}><Wrap><H2>{s.title}</H2><Cards items={s.items} /></Wrap></Band>;
        return <Band key={i}><Wrap><H2>{s.title}</H2><Slots items={s.items} ratio={s.ratio} /></Wrap></Band>;
      })}
      {slug === 'careers' && <Jobs />}
      <CtaBand title={p.cta} btn={p.ctaBtn} btnTo={ctaTo[slug]} />
    </>
  );
}

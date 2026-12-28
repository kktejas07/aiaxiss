import { useEffect } from 'react';
import pagesData from '../data/pages.json';
import { Band, Cards, CtaBand, Eyebrow, H2, PageHero, Phones, Slots, Tiles, Wrap, type PhoneData, type Tile } from '../components/ui';
import { isHidden, ready } from '../content';
import { NotFound } from './Misc';

type Section =
  | { type: 'phones'; title: string; phones: PhoneData[] }
  | { type: 'tiles'; label: string; title: string; items: Tile[] }
  | { type: 'cards'; title: string; items: { t: string; d: string }[] }
  | { type: 'slots'; title: string; ratio: string; items: { label: string; t: string; d: string; img?: string }[] };
type Page = { title: string; eyebrow: string; h1: string[]; intro: string; sections: Section[]; cta: string; ctaBtn: string };
const pages = pagesData as unknown as Record<string, Page>;

export default function Detail({ slug }: { slug: string }) {
  return isHidden(`/${slug}`) ? <NotFound /> : <DetailPage p={pages[slug]} />;
}

function DetailPage({ p }: { p: Page }) {
  useEffect(() => { document.title = p.title; }, [p]);
  return (
    <>
      <PageHero eyebrow={p.eyebrow} h1={p.h1} intro={p.intro} cta={p.ctaBtn} />
      {p.sections.map((s, i) => {
        if (s.type === 'phones') return <Band key={i}><Wrap><Eyebrow>Sample screens</Eyebrow><H2>{s.title}</H2><Phones phones={s.phones} /></Wrap></Band>;
        if (s.type === 'tiles') return <section key={i}><Wrap><Eyebrow>{s.label}</Eyebrow><H2>{s.title}</H2><Tiles items={s.items} /></Wrap></section>;
        // Cards and articles can still be placeholders (open roles, for example): show only the ones filled in.
        const items = s.items.filter((it) => ready(it.t, it.d));
        if (items.length === 0) return null;
        if (s.type === 'cards') return <Band key={i}><Wrap><H2>{s.title}</H2><Cards items={items} /></Wrap></Band>;
        return <Band key={i}><Wrap><H2>{s.title}</H2><Slots items={items} ratio={s.ratio} /></Wrap></Band>;
      })}
      <CtaBand title={p.cta} btn={p.ctaBtn} />
    </>
  );
}

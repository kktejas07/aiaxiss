import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import NeuralField from './NeuralField';
import LazyVideo from './LazyVideo';
import { isHidden, site } from '../site';

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <div className="mb-4 text-[13px] uppercase tracking-[0.18em] text-ac">{children}</div>
);
export const H2 = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <Reveal><h2 className={`mb-12 max-w-[720px] font-display text-3xl font-medium leading-[1.1] sm:text-4xl md:text-5xl ${className}`}>{children}</h2></Reveal>
);
export const Wrap = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-[1200px] px-6 py-20 md:py-24 ${className}`}>{children}</div>
);
export const Band = ({ children }: { children: ReactNode }) => (
  <section className="border-y border-line bg-alt">{children}</section>
);
export const Btn = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="inline-flex min-h-[52px] items-center rounded-full bg-btn px-7 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_6px_rgba(96,165,250,0.3)]">{children}</Link>
);
export const Pill = ({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`inline-block min-h-[48px] rounded-full border border-fg/60 px-10 py-3.5 text-center font-display text-xs uppercase tracking-[0.15em] text-fg transition-all duration-300 hover:bg-fg hover:text-bg ${className}`}>{children}</Link>
);

export type Tile = { t: string; d: string; to?: string; n?: string };
export function Tiles({ items }: { items: Tile[] }) {
  return (
    <div className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
      {items.filter((it) => !isHidden(it.to)).map((it, i) => {
        const inner = (
          <>
            <span className="font-display text-sm text-ac">{it.n ?? String(i + 1).padStart(2, '0')}</span>
            <span className="font-display text-xl">{it.t}</span>
            <span className="text-[14.5px] text-muted">{it.d}</span>
            {it.to && <span aria-hidden className="text-sm text-ac">View page →</span>}
          </>
        );
        const cls = 'flex flex-col gap-2 border-b border-r border-line p-7 transition-colors duration-300 hover:bg-card';
        return (
          <Reveal key={it.t} delay={(i % 3) * 100}>
            {it.to ? <Link to={it.to} className={`${cls} h-full`}>{inner}</Link> : <div className={`${cls} h-full`}>{inner}</div>}
          </Reveal>
        );
      })}
    </div>
  );
}
export function Cards({ items }: { items: { t: string; d: string; k?: string }[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {items.map((c, i) => (
        <Reveal key={c.t + i} delay={i * 120}>
          <div className="lift flex h-full flex-col gap-2.5 rounded-2xl border border-line bg-card px-6 py-7">
            {c.k && <span className="text-xs uppercase tracking-[0.14em] text-muted">{c.k}</span>}
            <span className="font-display text-2xl">{c.t}</span>
            <span className="text-[15px] text-muted">{c.d}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
export type PhoneData = { title: string; sub: string; rows: string[][]; btn: string };
export function Phones({ phones }: { phones: PhoneData[] }) {
  const bars = [30, 55, 40, 80, 62];
  return (
    <>
      <div className="flex flex-wrap justify-center gap-8">
        {phones.map((p, i) => (
          <Reveal key={p.title} delay={i * 140}>
            <div className="lift flex h-[540px] w-[270px] flex-col gap-3 rounded-[36px] border border-line2 bg-card2 px-[18px] py-[22px]">
              <div aria-hidden className="h-1.5 w-[72px] self-center rounded bg-line2" />
              <div className="mt-2.5 font-display text-[22px]">{p.title}</div>
              <div className="text-[12.5px] text-muted">{p.sub}</div>
              <div aria-hidden className="flex h-[92px] items-end gap-2 rounded-2xl bg-navy p-3.5">
                {bars.map((b, j) => <span key={j} className={`flex-1 rounded ${j === 3 ? 'bg-white' : 'bg-sky'}`} style={{ height: `${b}%` }} />)}
              </div>
              {p.rows.map(([a, b]) => (
                <div key={a} className="flex justify-between gap-2 rounded-xl bg-chip px-3.5 py-3 text-[12.5px]"><span className="text-sub">{a}</span><span className="text-ac">{b}</span></div>
              ))}
              <div className="mt-auto rounded-full bg-btn p-3 text-center text-[13px] font-semibold text-white">{p.btn}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-center text-[13px] text-muted">Illustrative screens with sample data.</p>
    </>
  );
}
export function Slots({ items, ratio }: { items: { label: string; t: string; d: string }[]; ratio: string }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <div key={i} className="flex flex-col gap-3">
          {/* Replace this box with an <img> when you have the picture. */}
          <div className="flex w-full items-center justify-center rounded-2xl border border-line2 bg-chip text-[13px] text-muted" style={{ aspectRatio: ratio }}>{s.label}</div>
          <span className="font-display text-xl">{s.t}</span>
          <span className="text-[14.5px] text-muted">{s.d}</span>
        </div>
      ))}
    </div>
  );
}
export function PageHero({ eyebrow, h1, intro, cta = 'Talk to our team', ctaTo = '/contact' }: { eyebrow: string; h1: string[]; intro: string; cta?: string; ctaTo?: string }) {
  return (
    <div className="relative overflow-hidden">
      <NeuralField density={0.6} className="absolute inset-0 opacity-70 [mask-image:linear-gradient(to_right,transparent_15%,black_75%)]" />
    <section className="relative mx-auto flex max-w-[1200px] flex-col items-start gap-6 px-6 pb-16 pt-20 md:pt-24">
      <Reveal><div className="text-[13px] uppercase tracking-[0.18em] text-ac">{eyebrow}</div></Reveal>
      <Reveal delay={120}>
        <h1 className="max-w-[940px] font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          {h1[0]} <span className="font-light normal-case italic text-ac">{h1[1]}</span> {h1[2]}
        </h1>
      </Reveal>
      <Reveal delay={240}><p className="max-w-[660px] text-lg text-sub">{intro}</p></Reveal>
      <Reveal delay={360}><Pill to={ctaTo}>{cta}</Pill></Reveal>
    </section>
    </div>
  );
}
export function CtaBand({ title, btn = 'Talk to our team', btnTo = '/contact' }: { title: string; btn?: string; btnTo?: string }) {
  return (
    <section className="force-dark relative isolate overflow-hidden border-t border-line bg-black text-white">
      <LazyVideo src={site.videos.ribbon} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-80" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-black/20" />
      <Wrap className="flex flex-col items-start gap-7 !py-28">
        <Reveal><h2 className="max-w-[760px] font-display text-3xl font-medium leading-[1.08] sm:text-4xl md:text-5xl">{title}</h2></Reveal>
        <div className="flex flex-wrap gap-3"><Btn to={btnTo}>{btn}</Btn><Pill to="/solutions">All solutions</Pill></div>
      </Wrap>
    </section>
  );
}

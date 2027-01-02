import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { Band, Cards, CtaBand, Eyebrow, H2, Tiles, Wrap } from '../components/ui';
import data from '../data/capabilities.json';
import { useMeta } from '../meta';
import { capSlug, contactAbout } from '../site';

const models = [
  { t: 'Project delivery', d: 'We own the outcome: a scoped build with milestones, a fixed team and a handover plan.' },
  { t: 'Dedicated team', d: 'A standing squad that works inside your process and tools, onshore, offshore or both.' },
  { t: 'Staff augmentation', d: 'Individual engineers and specialists added to your team, on contract or contract to hire.' },
];
const reasons = [
  { t: 'One partner from idea to support', d: 'Consulting, product development, engineering and support come from one team, so nothing is lost in handoffs between vendors.' },
  { t: 'People assessed on real work', d: 'Candidates and team members are assessed on practical tasks before they join your program.' },
  { t: 'Onshore, offshore or both', d: 'Teams in Princeton and Hyderabad work as one group, which gives you overlap with US hours and progress around the clock.' },
];

export default function Capabilities() {
  // The chosen capability is in the address (?show=it-support), so other pages and people can link to it.
  const [params, setParams] = useSearchParams();
  const sel = Math.max(0, data.caps.findIndex((c) => capSlug(c.t) === params.get('show')));
  const setSel = (i: number) => setParams({ show: capSlug(data.caps[i].t) }, { replace: true });
  const tabs = useRef<HTMLDivElement>(null);
  // On a phone the choices are one sideways-scrolling row: bring the chosen one into view.
  useEffect(() => {
    const row = tabs.current, tab = row?.children[sel] as HTMLElement | undefined;
    if (row && tab) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
  }, [sel]);
  function onKey(e: KeyboardEvent) {
    const n = data.caps.length;
    const to = { ArrowRight: (sel + 1) % n, ArrowLeft: (sel + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setSel(to);
    (tabs.current?.children[to] as HTMLElement).focus({ preventScroll: true });
  }
  useMeta("Capabilities | AI AXISS", "AI solutions and integration, product development, software engineering, IT consulting, application and IT support, staffing, cloud, data and technical assessment.");
  const cur = data.caps[sel];
  return (
    <>
      <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 pb-12 pt-20 md:pt-24">
        <Reveal><div className="text-[13px] uppercase tracking-[0.18em] text-ac">Capabilities</div></Reveal>
        <Reveal delay={120}><h1 className="max-w-[860px] font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">What we design, build and staff</h1></Reveal>
        <Reveal delay={240}><p className="max-w-[620px] text-lg text-sub">Take one capability or combine them. Every engagement has a named owner on our side.</p></Reveal>
        <div ref={tabs} onKeyDown={onKey} className="no-bar relative -mx-6 mt-4 flex gap-2.5 overflow-x-auto px-6 py-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" role="tablist" aria-label="Capabilities">
          {data.caps.map((c, i) => (
            <button key={c.n} type="button" role="tab" id={`tab-${c.n}`} aria-controls="capability" aria-selected={i === sel} tabIndex={i === sel ? 0 : -1} onClick={() => setSel(i)}
              className={`min-h-[44px] shrink-0 rounded-full border px-5 text-[15px] font-medium transition-colors ${i === sel ? 'border-btn bg-btn text-white' : 'border-line2 text-sub hover:text-fg'}`}>
              {c.n} · {c.t}
            </button>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="flex flex-wrap gap-12 rounded-[20px] border border-line bg-card p-8 md:p-12" role="tabpanel" id="capability" aria-labelledby={`tab-${cur.n}`}>
          <div className="flex min-w-[min(100%,280px)] flex-[1.4] flex-col gap-4">
            <span className="font-display text-sm text-ac">{cur.n}</span>
            <h2 className="font-display text-3xl font-medium leading-[1.1] md:text-[42px]">{cur.t}</h2>
            <p className="text-[17px] text-sub">{cur.long}</p>
            <Link to={contactAbout(cur.t)} className="inline-flex min-h-[44px] items-center font-medium text-ac">Discuss this capability →</Link>
          </div>
          <div className="min-w-[min(100%,220px)] flex-1">
            <div className="mb-3.5 text-[13px] uppercase tracking-[0.14em] text-muted">Focus areas</div>
            {cur.focus.map((f) => <div key={f} className="border-b border-line py-3 text-[15.5px]">{f}</div>)}
          </div>
          <div className="min-w-[min(100%,220px)] flex-1">
            <div className="mb-3.5 text-[13px] uppercase tracking-[0.14em] text-muted">Technologies</div>
            <div className="flex flex-wrap gap-2">{cur.tech.map((t) => <span key={t} className="rounded-full border border-line2 px-3.5 py-1.5 text-sm text-sub">{t}</span>)}</div>
          </div>
        </div>
      </section>
      <Band><Wrap><Eyebrow>Why this model</Eyebrow><H2>Why teams choose this model</H2><Cards items={reasons} /></Wrap></Band>
      <section><Wrap><Eyebrow>Engagement models</Eyebrow><H2>Three ways to work with us</H2><Cards items={models} /></Wrap></section>
      <Band><Wrap><Eyebrow>Technology expertise</Eyebrow><H2>The stack our engineers work in</H2><Tiles items={data.stack} /></Wrap></Band>
      <CtaBand title="Not sure which model fits? Start with a conversation." />
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { Band, Cards, CtaBand, Eyebrow, H2, Tiles, Wrap } from '../components/ui';
import data from '../data/capabilities.json';
import { useMeta } from '../meta';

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
  const [sel, setSel] = useState(0);
  useMeta("Capabilities | AI AXISS", "AI solutions and integration, product development, software engineering, IT consulting, application and IT support, staffing, cloud, data and technical assessment.");
  const cur = data.caps[sel];
  return (
    <>
      <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 pb-12 pt-20 md:pt-24">
        <Reveal><div className="text-[13px] uppercase tracking-[0.18em] text-ac">Capabilities</div></Reveal>
        <Reveal delay={120}><h1 className="max-w-[860px] font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">What we design, build and staff</h1></Reveal>
        <Reveal delay={240}><p className="max-w-[620px] text-lg text-sub">Take one capability or combine them. Every engagement has a named owner on our side.</p></Reveal>
        <div className="mt-4 flex flex-wrap gap-2.5" role="tablist" aria-label="Capabilities">
          {data.caps.map((c, i) => (
            <button key={c.n} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)}
              className={`min-h-[44px] rounded-full border px-5 text-[15px] font-medium transition-colors ${i === sel ? 'border-btn bg-btn text-white' : 'border-line2 text-sub hover:text-fg'}`}>
              {c.n} · {c.t}
            </button>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="flex flex-wrap gap-12 rounded-[20px] border border-line bg-card p-8 md:p-12" role="tabpanel">
          <div className="flex min-w-[280px] flex-[1.4] flex-col gap-4">
            <span className="font-display text-sm text-ac">{cur.n}</span>
            <h2 className="font-display text-3xl font-medium leading-[1.1] md:text-[42px]">{cur.t}</h2>
            <p className="text-[17px] text-sub">{cur.long}</p>
            <Link to="/contact" className="inline-flex min-h-[44px] items-center font-medium text-ac">Discuss this capability →</Link>
          </div>
          <div className="min-w-[220px] flex-1">
            <div className="mb-3.5 text-[13px] uppercase tracking-[0.14em] text-muted">Focus areas</div>
            {cur.focus.map((f) => <div key={f} className="border-b border-line py-3 text-[15.5px]">{f}</div>)}
          </div>
          <div className="min-w-[220px] flex-1">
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

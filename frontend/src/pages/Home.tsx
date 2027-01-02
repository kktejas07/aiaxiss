import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import StrandsHero from '../components/StrandsHero';
import LazyVideo from '../components/LazyVideo';
import { Band, CtaBand, Eyebrow, H2, Tiles, Wrap } from '../components/ui';
import home from '../data/home.json';
import { faq } from '../data/faq';
import { capSlug, isHidden, site } from '../site';
import { useMeta } from '../meta';

const stats: [string, string][] = [['2015', 'Founded'], ['20+', 'Enterprise programs served'], ['2', 'Hubs: Princeton, NJ and Hyderabad'], ['US + India', 'Onshore and offshore delivery']];

// Counts a number up from zero the first time it scrolls into view. Non-numeric values are shown as they are.
function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(m ? 0 : -1);
  useEffect(() => {
    if (!m || !ref.current) return;
    const target = Number(m[1]);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / 1400);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref}>{m ? `${n}${m[2]}` : value}</span>;
}
const solutions = [
  { to: '/mobile-apps', t: 'Mobile apps', d: 'iOS and Android apps, from first sketch to store release.' },
  { to: '/hr-tech', t: 'HR tech', d: 'Hiring and HR platforms, including our own products.' },
  { to: '/healthcare', t: 'Healthcare', d: 'Patient apps, records tools and assistive AI.' },
];
const bankingTags = ['Payments and cards', 'Digital banking apps', 'AI integration', 'Workforce management', 'Asset management platforms', 'Application support', 'Security and compliance'];

const showcase = [
  { v: 'mind' as const, k: 'Intelligence', t: 'AI in every engagement', d: 'Assistants, agents and document intelligence built into the work, not bolted on afterwards.', to: '/ai-integration' },
  { v: 'earth' as const, k: 'Reach', t: 'One team, two continents', d: 'Princeton and Hyderabad working as one group, with overlap in US hours and progress around the clock.', to: '/about' },
  { v: 'layers' as const, k: 'Platforms', t: 'Data and cloud that hold up', d: 'The foundations AI depends on: cloud architecture, data models and pipelines that stay reliable under load.', to: '/capabilities' },
];

// Three tall cards, each with a looping MotionSites video behind its text. Always dark, in both themes.
function Showcase() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4 pt-20 sm:px-6 md:px-10">
      <div className="mx-auto max-w-[1200px] px-2"><Eyebrow>AI-powered</Eyebrow><H2>What an AI-powered partner looks like</H2></div>
      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
        {showcase.map((c, i) => (
          <Reveal key={c.v} delay={i * 140}>
            <Link to={c.to} className="force-dark lift group relative isolate flex h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-line bg-black p-7 text-white sm:h-[520px]">
              <LazyVideo src={site.videos[c.v]} className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-transparent" />
              <span className="mb-3 text-xs uppercase tracking-[0.14em] text-sky">{c.k}</span>
              <span className="font-display text-[26px] leading-tight">{c.t}</span>
              <span className="mt-3 text-[15px] text-white/75">{c.d}</span>
              <span aria-hidden className="mt-4 text-sky">Learn more →</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  const card = 'relative h-[380px] sm:h-[460px] rounded-2xl bg-card2 overflow-hidden';
  const body = 'text-[13px] sm:text-[14px] leading-relaxed text-sub font-light';
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 sm:py-20 md:px-10">
      <h2 className="mb-12 text-center font-display text-3xl font-light sm:mb-24 sm:text-4xl md:text-5xl" style={{ letterSpacing: '-0.04em' }}>Key benefits</h2>
      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
        <div className={`${card} p-6 sm:p-8`}>
          <div className="absolute -left-[420px] top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-navy opacity-40 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col">
            <h3 className="font-display text-xl font-light leading-tight sm:text-2xl">AI integration<br />into what you run</h3>
            <p className={`mt-12 max-w-[280px] sm:mt-20 ${body}`}>We connect AI to the applications, data and workflows you already have, so teams get the benefit without replacing the systems they depend on.</p>
          </div>
        </div>
        <div className={`${card} flex flex-col`}>
          <div className="relative w-full overflow-hidden" style={{ height: '75%' }}>
            <LazyVideo className="block h-full w-full object-cover" src={site.orbVideo} />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[var(--card2)]" />
          </div>
          <div className="flex flex-1 items-center justify-start p-6 sm:p-8">
            <h3 className="text-left font-display text-xl font-light leading-tight sm:text-2xl">Domain depth in banking<br />and regulated industries</h3>
          </div>
        </div>
        <div className={`${card} p-6 sm:p-8`}>
          <div className="absolute -right-28 -top-28 h-56 w-56 rounded-full bg-navy opacity-40 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col">
            <h3 className="font-display text-xl font-light leading-tight sm:text-2xl">Support that stays<br />after launch</h3>
            <p className={`mt-auto max-w-[320px] ${body}`}>Product, application support and IT support teams keep what we build running, measured and improving long after the first release.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useMeta("AI AXISS | AI-powered engineering and talent", "AI AXISS designs and builds AI systems, then puts the engineers in place to run them. AI integration, product development, application support and staffing from Princeton, NJ and Hyderabad.");
  return (
    <>
      <StrandsHero />

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {stats.map(([n, l], i) => <Reveal key={l} delay={i * 120}><div className="font-display text-3xl"><CountUp value={n} /></div><div className="text-sm text-muted">{l}</div></Reveal>)}
        </div>
      </section>

      <Showcase />

      <section>
        <Wrap className="!pb-4">
          <Eyebrow>Solutions</Eyebrow>
          <H2>Built for the products and domains you run</H2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.to} delay={i * 140}>
                <Link to={s.to} className="lift flex min-h-[220px] flex-col gap-3 rounded-2xl border border-line bg-card px-7 py-8">
                  <span className="font-display text-sm text-ac">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[28px]">{s.t}</span>
                  <span className="flex-1 text-[15px] text-muted">{s.d}</span>
                  <span aria-hidden className="text-ac">View page →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      <Benefits />

      <section>
        <Wrap>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <H2>From idea to support, one accountable team</H2>
            <Link to="/capabilities" className="mb-12 font-medium text-ac">All capabilities →</Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.caps.map((c, i) => (
              <Reveal key={c.n} delay={(i % 3) * 100}>
                <Link to={`/capabilities?show=${capSlug(c.t)}`} className="lift flex h-full min-h-[220px] flex-col gap-3.5 rounded-2xl border border-line bg-card px-6 py-7">
                  <span className="font-display text-sm text-ac">{c.n}</span>
                  <span className="font-display text-[22px] leading-tight">{c.t}</span>
                  <span className="flex-1 text-[14.5px] text-muted">{c.d}</span>
                  <span aria-hidden className="text-ac">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      <Band>
        <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-6 py-14">
          <div className="text-[13px] uppercase tracking-[0.18em] text-muted">Our teams have delivered on programs at</div>
          <div className="overflow-hidden font-display text-2xl text-sub">
            <div className="marquee flex w-max">
              {[0, 1].map((k) => <div key={k} aria-hidden={k === 1} className="flex gap-14 whitespace-nowrap pr-14">{site.clients.map((c) => <span key={c}>{c}</span>)}</div>)}
            </div>
          </div>
        </div>
      </Band>

      <section>
        <Wrap>
          <Eyebrow>Why AI AXISS</Eyebrow>
          <H2>We build our own AI products, so we know what production takes</H2>
          <Tiles items={home.why} />
        </Wrap>
      </section>

      <Band>
        <Wrap className="flex flex-wrap gap-12">
          <div className="min-w-[min(100%,280px)] flex-1">
            <Eyebrow>Industries</Eyebrow>
            <H2 className="!mb-5">Where our people already work</H2>
            <p className="max-w-[420px] text-muted">Regulated, high-volume environments where security reviews, audits and uptime are part of the job.</p>
          </div>
          <div className="flex min-w-[min(100%,300px)] flex-[2] flex-col">
            {(home.inds as { t: string; d: string; page?: string }[]).filter((it) => !isHidden(it.page)).map((it) => (
              <div key={it.t} className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-b border-line py-5"><span className="font-display text-[22px]">{it.t}</span><span className="text-[15px] text-muted">{it.d}</span></div>
            ))}
            <Link to="/banking" className="lift mt-8 flex flex-col gap-3.5 rounded-2xl border border-line bg-card p-7">
              <div className="text-xs uppercase tracking-[0.14em] text-ac">Domain focus</div>
              <div className="font-display text-2xl">Banking and payments</div>
              <div className="text-[15px] text-muted">Our deepest domain. Teams on banking, card and investment programs, where audits, security reviews and uptime are part of every release.</div>
              <div className="flex flex-wrap gap-2">{bankingTags.map((t) => <span key={t} className="rounded-full border border-line2 px-3.5 py-1.5 text-sm text-sub">{t}</span>)}</div>
            </Link>
          </div>
        </Wrap>
      </Band>

      <section>
        <Wrap>
          <Eyebrow>How we work</Eyebrow>
          <H2>From first call to a team in place</H2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {home.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80} className="flex flex-col gap-2.5 border-t-2 border-line2 pt-5">
                <span className="font-display text-sm text-ac">{s.n}</span><span className="font-display text-xl">{s.t}</span><span className="text-[14.5px] text-muted">{s.d}</span>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      <Band>
        <Wrap>
          <Eyebrow>Built in-house</Eyebrow>
          <H2>AI products we build and run</H2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {home.prods.map((p, i) => (
              <Reveal key={p.t} delay={i * 100}>
                <div className="lift flex h-full flex-col gap-2.5 rounded-2xl border border-line bg-card px-6 py-7"><span className="text-xs uppercase tracking-[0.14em] text-muted">{p.k}</span><span className="font-display text-[26px]">{p.t}</span><span className="text-[15px] text-muted">{p.d}</span></div>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </Band>

      <section className="border-t border-line">
        <Wrap>
          <Eyebrow>Questions</Eyebrow>
          <H2>Common questions about AI AXISS</H2>
          <div className="flex flex-col border-t border-line">
            {faq.map((f) => (
              <details key={f.q} className="job group border-b border-line">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-xl font-normal">{f.q}</h3><span aria-hidden className="text-ac group-open:rotate-45 transition-transform duration-300">+</span>
                </summary>
                <p className="job-body max-w-[820px] pb-6 text-[17px] text-sub">{f.a}</p>
              </details>
            ))}
          </div>
        </Wrap>
      </section>

      <CtaBand title="Have an AI program that needs to move? Let's scope it." />
    </>
  );
}

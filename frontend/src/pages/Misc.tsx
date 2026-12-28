import { useEffect } from 'react';
import { Band, CtaBand, Eyebrow, H2, PageHero, Pill, Wrap } from '../components/ui';
import { cases, contact, isHidden, legal, quotes } from '../content';

// Case studies and testimonials live in data/case-studies.json. Only real, client-approved entries are shown;
// until there is one, the page is hidden.
export function CaseStudies() {
  return isHidden('/case-studies') ? <NotFound /> : <CaseStudiesPage />;
}
function CaseStudiesPage() {
  useEffect(() => { document.title = 'AI AXISS case studies'; }, []);
  return (
    <>
      <PageHero eyebrow="Case studies" h1={['Results', 'we can', 'show']} intro="Real projects with real outcomes, described with the client's permission." />
      {cases.length > 0 && (
        <Band>
          <Wrap>
            <Eyebrow>Case studies</Eyebrow><H2>Work we can talk about</H2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {cases.map((c) => (
                <div key={c.title} className="lift flex flex-col gap-3.5 rounded-2xl border border-line bg-card px-7 py-8">
                  <span className="text-xs uppercase tracking-[0.14em] text-ac">{c.industry}</span>
                  <span className="font-display text-2xl">{c.title}</span>
                  <span className="text-[15px] text-muted"><b className="font-medium text-sub">Challenge.</b> {c.challenge}</span>
                  <span className="text-[15px] text-muted"><b className="font-medium text-sub">What we did.</b> {c.work}</span>
                  <span className="font-display text-[34px]">{c.result}</span>
                  <span className="text-[13px] text-muted">{c.measured}</span>
                </div>
              ))}
            </div>
          </Wrap>
        </Band>
      )}
      {quotes.length > 0 && (
        <section>
          <Wrap>
            <Eyebrow>Testimonials</Eyebrow><H2>In our clients' words</H2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {quotes.map((q) => (
                <figure key={q.quote} className="lift flex flex-col gap-4 rounded-2xl border border-line bg-card px-7 py-8">
                  <blockquote className="font-display text-[22px] font-light leading-snug">{q.quote}</blockquote>
                  <figcaption className="text-sm text-muted">{q.by}</figcaption>
                </figure>
              ))}
            </div>
          </Wrap>
        </section>
      )}
      <CtaBand title="Want results like these? Tell us about your project." />
    </>
  );
}

// The text of the legal pages lives in data/legal.json and must come from your legal counsel.
export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  return isHidden(`/${kind}`) ? <NotFound /> : <LegalPage kind={kind} />;
}
function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const p = legal[kind];
  useEffect(() => { document.title = p.title; }, [p]);
  return (
    <>
      <PageHero eyebrow="Legal" h1={p.h1} intro={p.intro} cta="Contact us" />
      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="border-t border-line">
          {p.sections.map((s, i) => (
            <div key={s.h} className="flex flex-wrap gap-x-12 gap-y-4 border-b border-line py-8">
              <h2 className="w-[280px] shrink-0 font-display text-[22px] font-medium"><span className="mr-3 text-sm text-ac">{String(i + 1).padStart(2, '0')}</span>{s.h}</h2>
              <p className="min-w-[280px] flex-1 whitespace-pre-line text-sub">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">Last updated: {p.updated}.{contact.email && ` Questions: ${contact.email}.`}</p>
      </section>
    </>
  );
}

export function NotFound() {
  useEffect(() => { document.title = 'AI AXISS — page not found'; }, []);
  return (
    <>
      <PageHero eyebrow="Error 404" h1={['This page', 'went', 'off the grid']} intro="The page you are looking for has moved or never existed. Try one of these instead." cta="Contact us" />
      <section className="mx-auto flex max-w-[1200px] flex-wrap gap-3 px-6 pb-24">
        <Pill to="/">Home</Pill><Pill to="/solutions">Solutions</Pill><Pill to="/capabilities">Capabilities</Pill><Pill to="/careers">Careers</Pill>
      </section>
    </>
  );
}

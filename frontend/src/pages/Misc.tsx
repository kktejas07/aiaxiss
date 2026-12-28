import { useEffect } from 'react';
import { Band, CtaBand, Eyebrow, H2, PageHero, Pill, Wrap } from '../components/ui';
import { site } from '../site';

// Case studies and testimonials. Every [BRACKETED] value is a placeholder: replace with real, client-approved content before launch.
const cases = [0, 1, 2];
export function CaseStudies() {
  useEffect(() => { document.title = 'AI AXISS case studies'; }, []);
  return (
    <>
      <PageHero eyebrow="Case studies" h1={['Results', 'we can', 'show']} intro="Real projects with real outcomes, described with the client's permission." />
      <Band>
        <Wrap>
          <Eyebrow>Case studies</Eyebrow><H2>Work we can talk about</H2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {cases.map((i) => (
              <div key={i} className="lift flex flex-col gap-3.5 rounded-2xl border border-line bg-card px-7 py-8">
                <span className="text-xs uppercase tracking-[0.14em] text-ac">[INDUSTRY]</span>
                <span className="font-display text-2xl">[PROJECT TITLE]</span>
                <span className="text-[15px] text-muted"><b className="font-medium text-sub">Challenge.</b> [WHAT THE CLIENT NEEDED]</span>
                <span className="text-[15px] text-muted"><b className="font-medium text-sub">What we did.</b> [WHAT YOUR TEAM DELIVERED]</span>
                <span className="font-display text-[34px]">[RESULT]</span>
                <span className="text-[13px] text-muted">[HOW THE RESULT WAS MEASURED]</span>
              </div>
            ))}
          </div>
        </Wrap>
      </Band>
      <section>
        <Wrap>
          <Eyebrow>Testimonials</Eyebrow><H2>In our clients' words</H2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {cases.map((i) => (
              <figure key={i} className="lift flex flex-col gap-4 rounded-2xl border border-line bg-card px-7 py-8">
                <blockquote className="font-display text-[22px] font-light leading-snug">[CLIENT QUOTE]</blockquote>
                <figcaption className="text-sm text-muted">[NAME], [ROLE], [COMPANY]</figcaption>
              </figure>
            ))}
          </div>
        </Wrap>
      </section>
      <CtaBand title="Want results like these? Tell us about your project." />
    </>
  );
}

// Legal pages are layouts only. The text must come from your legal counsel.
const legal = {
  privacy: { title: 'AI AXISS privacy policy', h1: ['Privacy', 'policy', ''], intro: 'How AI AXISS collects, uses and protects personal information.', heads: ['Information we collect', 'How we use it', 'Sharing and disclosure', 'Cookies', 'Data retention', 'Your rights', 'Security', 'Contact us'] },
  terms: { title: 'AI AXISS terms of use', h1: ['Terms', 'of', 'use'], intro: 'The terms that apply when you use this website.', heads: ['Use of this site', 'Intellectual property', 'Third-party links', 'Disclaimers', 'Limitation of liability', 'Governing law', 'Changes to these terms', 'Contact us'] },
};
export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const p = legal[kind];
  useEffect(() => { document.title = p.title; }, [p]);
  return (
    <>
      <PageHero eyebrow="Legal" h1={p.h1} intro={p.intro} cta="Contact us" />
      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="border-t border-line">
          {p.heads.map((h, i) => (
            <div key={h} className="flex flex-wrap gap-x-12 gap-y-4 border-b border-line py-8">
              <h2 className="w-[280px] shrink-0 font-display text-[22px] font-medium"><span className="mr-3 text-sm text-ac">{String(i + 1).padStart(2, '0')}</span>{h}</h2>
              <p className="min-w-[280px] flex-1 text-sub">[YOUR {h.toUpperCase()} TEXT]</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">Last updated: [DATE]. Questions: {site.email}.</p>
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

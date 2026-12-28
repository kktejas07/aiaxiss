import { useEffect } from 'react';
import Reveal from '../components/Reveal';
import { Band, CtaBand, Eyebrow, H2, PageHero, Tiles, Wrap } from '../components/ui';
import { site } from '../site';

const brands = [
  { t: 'AI AXISS', d: 'AI solutions and staffing' }, { t: 'Araxis Systems', d: 'Software engineering and tech delivery' },
  { t: 'Hyra', d: 'AI-first HRMS and ATS' }, { t: 'ApplyLane', d: 'Job search and sponsorship' },
  { t: 'CodeSpectra', d: 'Technical assessment' }, { t: 'AXISS Cortex', d: 'Knowledge and AI platform' },
  { t: 'WeHive', d: 'Visa, study abroad and travel' }, { t: 'StudentAlumni.ai', d: 'Student and alumni engagement' },
];
const principles = [
  ['Ship, then talk', 'Working software is the status report.'], ['Say what is true', 'Clients hear about risks early and in plain words.'],
  ['Secure by habit', 'Security is part of the build, not a late review.'], ['Grow people', 'Students, interns and senior engineers learn on real work.'],
];

export default function About() {
  useEffect(() => { document.title = 'About AI AXISS'; }, []);
  return (
    <>
      <PageHero eyebrow="About" h1={['A group of builders,', 'working', 'across two continents']} intro="AI AXISS is the AI solutions and staffing arm of the AXISS Group. The group started in 2015 and has grown into a family of products and services that share one engineering culture." />
      <Band>
        <Wrap className="flex flex-wrap items-center gap-14">
          {/* Replace this box with the founder's photo: <img src="/founder.jpg" alt="Krishna Chintakayala" className="..." /> */}
          <div className="flex aspect-[4/5] w-full max-w-[440px] flex-1 items-center justify-center rounded-[20px] border border-line2 bg-chip text-sm text-muted" style={{ minWidth: 280 }}>Founder photo</div>
          <div className="flex min-w-[300px] flex-[2] flex-col gap-4">
            <Eyebrow>Founder</Eyebrow>
            <Reveal><h2 className="font-display text-3xl font-medium leading-[1.1] md:text-[46px]">Krishna Chintakayala</h2></Reveal>
            <p className="text-[17px] text-sub">An entrepreneur who builds companies and product verticals. Krishna spent years designing and engineering digital products inside large US enterprises before founding the group, and he still works close to the product and the people who build it.</p>
            <p className="text-[17px] text-sub">He holds a master's degree earned in the United States and is a Certified Ethical Hacker, which is why security sits inside every delivery team.</p>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center font-medium text-ac">Connect on LinkedIn →</a>
          </div>
        </Wrap>
      </Band>
      <section><Wrap><Eyebrow>The AXISS Group</Eyebrow><H2>One group, many verticals</H2><Tiles items={brands} /></Wrap></section>
      <Band>
        <Wrap>
          <Eyebrow>How we operate</Eyebrow>
          <H2>Principles we hold our teams to</H2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="border-t-2 border-line2 pt-5"><div className="mb-2 font-display text-sm text-ac">{String(i + 1).padStart(2, '0')}</div><div className="mb-2 font-display text-[21px]">{t}</div><div className="text-[15px] text-muted">{d}</div></Reveal>
            ))}
          </div>
        </Wrap>
      </Band>
      <section>
        <Wrap className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[['United States', 'Princeton, NJ', site.addressUS], ['India', 'Hyderabad', site.addressIN]].map(([k, city, addr]) => (
            <div key={k} className="rounded-[20px] border border-line bg-card px-8 py-10"><div className="mb-3 text-[13px] uppercase tracking-[0.14em] text-muted">{k}</div><div className="mb-2 font-display text-[32px]">{city}</div><div className="text-muted">{addr}</div></div>
          ))}
        </Wrap>
      </section>
      <CtaBand title="Want to work with this team?" />
    </>
  );
}

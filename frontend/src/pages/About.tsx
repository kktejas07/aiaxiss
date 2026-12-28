import { useEffect } from 'react';
import Reveal from '../components/Reveal';
import { Band, CtaBand, Eyebrow, H2, PageHero, Wrap } from '../components/ui';
import { site } from '../site';
import { contact } from '../content';

const principles = [
  ['Ship, then talk', 'Working software is the status report.'], ['Say what is true', 'Clients hear about risks early and in plain words.'],
  ['Secure by habit', 'Security is part of the build, not a late review.'], ['Grow people', 'Students, interns and senior engineers learn on real work.'],
];

export default function About() {
  useEffect(() => { document.title = 'About AI AXISS'; }, []);
  return (
    <>
      <PageHero eyebrow="About" h1={['A group of builders,', 'working', 'across two continents']} intro="AI AXISS builds AI systems and the teams that run them. We started in 2015 and have grown into a company of products and services that share one engineering culture." />
      <Band>
        <Wrap className="flex flex-wrap items-center gap-14">
          {site.founderPhoto && <img src={site.founderPhoto} alt="Krishna Chintakayala" className="aspect-[4/5] w-full min-w-[280px] max-w-[440px] flex-1 rounded-[20px] border border-line2 object-cover" />}
          <div className="flex min-w-[300px] flex-[2] flex-col gap-4">
            <Eyebrow>Founder</Eyebrow>
            <Reveal><h2 className="font-display text-3xl font-medium leading-[1.1] md:text-[46px]">Krishna Chintakayala</h2></Reveal>
            <p className="text-[17px] text-sub">An entrepreneur who builds companies and product verticals. Krishna spent years designing and engineering digital products inside large US enterprises before founding the company, and he still works close to the product and the people who build it.</p>
            <p className="text-[17px] text-sub">He holds a master's degree earned in the United States and is a Certified Ethical Hacker, which is why security sits inside every delivery team.</p>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center font-medium text-ac">Connect on LinkedIn →</a>
          </div>
        </Wrap>
      </Band>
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
          {[['United States', 'Princeton, NJ', contact.addressUS], ['India', 'Hyderabad', contact.addressIN]].map(([k, city, addr]) => (
            <div key={k} className="rounded-[20px] border border-line bg-card px-8 py-10"><div className="mb-3 text-[13px] uppercase tracking-[0.14em] text-muted">{k}</div><div className="mb-2 font-display text-[32px]">{city}</div>{addr && <div className="text-muted">{addr}</div>}</div>
          ))}
        </Wrap>
      </section>
      <CtaBand title="Want to work with this team?" />
    </>
  );
}

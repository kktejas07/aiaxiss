import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import Reveal from './Reveal';
import { Pill } from './ui';

const paths = [
  'M-40 1180 C 320 1040, 520 560, 900 500 S 1320 220, 1500 60',
  'M-40 1300 C 360 1140, 560 700, 940 600 S 1340 360, 1500 200',
  'M-40 1020 C 280 980, 500 440, 860 400 S 1300 100, 1500 -40',
  'M-40 1420 C 420 1260, 640 860, 1000 740 S 1360 540, 1500 380',
  'M-40 880 C 260 880, 460 340, 820 280 S 1260 20, 1500 -140',
  'M-40 1540 C 480 1400, 720 1040, 1060 900 S 1380 720, 1500 560',
];
const colors = ['#60A5FA', '#FFFFFF', '#2563EB', '#60A5FA', '#2563EB', '#FFFFFF'];
const speed = ['', '', 'b', 'b', 'c', 'c'];

// The Home hero from the design: glowing light strands on black, a staggered uppercase headline anchored
// to the bottom, and a second statement section. Scrolling drives the bright strands and a slow zoom.
export default function StrandsHero() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, smoothed = 0, last = -1;
    const tick = () => {
      const total = el.offsetHeight - window.innerHeight;
      const target = total > 0 ? Math.min(1, Math.max(0, (window.scrollY - el.offsetTop) / total)) : 0;
      smoothed += (target - smoothed) * 0.1;
      const v = Math.round(smoothed * 1000) / 1000;
      if (v !== last) { last = v; el.style.setProperty('--p', String(v)); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const label = 'font-display text-white';
  return (
    <div ref={ref} id="hero-track" className="force-dark relative isolate overflow-hidden bg-black text-white">
      <div aria-hidden className="sh-orb absolute -right-16 -top-28 -z-10 h-[720px] w-[720px] rounded-full" />
      <svg aria-hidden viewBox="0 0 1440 1500" preserveAspectRatio="xMidYMid slice" className="sh-bg absolute inset-0 -z-10 h-full w-full">
        <g fill="none" strokeWidth="1.2" opacity="0.55">{paths.map((d) => <path key={d} d={d} stroke="#16275A" />)}</g>
        <g fill="none" strokeWidth="2.2" strokeLinecap="round">{paths.map((d, i) => <path key={d} className={`sh-fib ${speed[i]}`} d={d} stroke={colors[i]} />)}</g>
        <g fill="none" strokeWidth="3.5" strokeLinecap="round">{paths.map((d, i) => <path key={d} className="sh-scrub" d={d} stroke={colors[i]} />)}</g>
      </svg>
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/20" />

      <section className="relative flex min-h-screen flex-col justify-end supports-[height:100svh]:min-h-[100svh]">
        <div className="relative flex flex-col gap-10 px-5 pb-16 pt-40 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-8 md:px-12 md:pb-20">
          <h1 className="max-w-3xl font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">
            <Reveal as="span" delay={100} className="block pl-6 sm:pl-12">Enterprise AI</Reveal>
            <Reveal as="span" delay={220} className="block">Built <span className="font-light normal-case italic text-sky">with</span></Reveal>
            <Reveal as="span" delay={340} className="block pl-10 sm:pl-20">// People</Reveal>
            <Reveal as="span" delay={460} className="block pl-16 sm:pl-32">Who ship</Reveal>
          </h1>
          <div className="flex w-full max-w-xs flex-col items-start">
            <Reveal delay={400} className={`mb-6 flex w-full items-center justify-between sm:mb-8 ${label}`}><span className="text-lg">( A )</span><span className="text-xs text-white/70">[ 001 /004 ]</span></Reveal>
            <Reveal delay={520}><p className="mb-6 text-sm leading-relaxed text-white/85 drop-shadow-md sm:mb-8">AI AXISS designs and builds AI systems, then puts the engineers in place to run them. One team across Princeton and Hyderabad, working with enterprise programs since 2015.</p></Reveal>
            <Reveal delay={640} className="w-full"><Pill to="/contact" className="block w-full">Talk to our team</Pill></Reveal>
          </div>
        </div>
        <Reveal delay={760} className="absolute bottom-5 left-1/2 -translate-x-1/2 sm:bottom-6">
          <a href="#next" aria-label="Scroll to next section" className="flex h-11 w-11 items-center justify-center"><ArrowDown size={18} className="animate-bounce text-white/80" aria-hidden /></a>
        </Reveal>
      </section>

      <section id="next" className="relative flex min-h-[640px] flex-col justify-center gap-14 px-5 py-24 sm:px-8 md:px-12">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="max-w-xl font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight drop-shadow-lg sm:text-5xl md:text-6xl">
            <Reveal as="span" delay={100} className="block">From <span className="font-light normal-case italic text-sky">first call</span></Reveal>
            <Reveal as="span" delay={220} className="block">To production</Reveal>
          </h2>
          <Reveal delay={340} className={`flex items-center justify-between sm:justify-start sm:gap-16 md:gap-24 ${label}`}><span className="text-lg">( B )</span><span className="text-xs text-white/70">[ 002 /004 ]</span></Reveal>
        </div>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal delay={460}><p className="max-w-xs text-sm leading-relaxed text-white/85 drop-shadow-md">We scope the work, assemble assessed engineers, and build in short cycles. You see working software at every step, with your controls in place at launch.</p></Reveal>
          <Reveal delay={580}><Pill to="/capabilities">Explore capabilities</Pill></Reveal>
        </div>
      </section>
    </div>
  );
}

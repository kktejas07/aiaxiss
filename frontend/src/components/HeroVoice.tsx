import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../site';
import LazyVideo from './LazyVideo';

const lines = [
  'Hello. We are AI AXISS.',
  'We build AI systems and the teams that run them.',
  'Tell us what you are building.',
];
const chips: [string, string][] = [['/ai-integration', 'Add AI to my product'], ['/consultants', 'Hire engineers'], ['/contact', 'Talk to a person']];

// The "voice" in the Home hero: an AI presence (MotionSites video) with moving voice bars that types out a short greeting,
// line by line, and then offers three quick paths. It is a scripted greeting, not a live chat.
export default function HeroVoice() {
  const [line, setLine] = useState(0);
  const [count, setCount] = useState(0);
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (reduced) return;
    const full = lines[line].length;
    const t = window.setTimeout(() => {
      if (count < full) setCount(count + 1);
      else { setLine((line + 1) % lines.length); setCount(0); }
    }, count < full ? 38 : 2200);
    return () => window.clearTimeout(t);
  }, [line, count, reduced]);
  const speaking = !reduced && count < lines[line].length;
  return (
    <div className="hv relative w-full overflow-hidden rounded-2xl border border-white/15 bg-black/55 backdrop-blur-md">
      <span className="hv-sweep" aria-hidden />
      {/* The AI presence: the MotionSites "Particle Mind" video. The glowing orb behind it shows if the video cannot load. */}
      <div className="relative h-40 w-full overflow-hidden bg-black">
        <svg aria-hidden viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <g fill="none" strokeLinecap="round">
            <circle cx="160" cy="80" r="44" stroke="rgba(96,165,250,.25)" /><circle cx="160" cy="80" r="62" stroke="rgba(96,165,250,.15)" />
            <circle className="hv-ring" cx="160" cy="80" r="44" stroke="#60A5FA" strokeWidth="1.6" strokeDasharray="40 236" />
            <circle className="hv-ring rev" cx="160" cy="80" r="62" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="26 364" />
          </g>
        </svg>
        <span className="hv-orb absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden />
        <LazyVideo src={site.videos.mind} className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/90 to-transparent" />
        <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
          <span className={`hv-bars ${speaking ? 'on' : ''}`} aria-hidden><i /><i /><i /><i /></span>
          <span className="text-[11px] uppercase tracking-[0.12em] text-white/80">AI AXISS · AI-powered</span>
        </div>
      </div>
      <div className="p-5 pt-4">
      <p className="min-h-[3.4em] font-display text-[19px] leading-snug text-white" aria-live="off">
        {reduced ? lines.join(' ') : lines[line].slice(0, count)}{!reduced && <span className="hv-caret" aria-hidden />}
      </p>
      <span className="sr-only">{lines.join(' ')}</span>
      <div className="mt-4 flex flex-wrap gap-2">
        {chips.map(([to, label]) => (
          <Link key={to} to={to} className="inline-flex min-h-[36px] items-center rounded-full border border-white/25 px-3.5 text-[13px] text-white/90 transition-colors hover:border-sky hover:text-white">{label}</Link>
        ))}
      </div>
      </div>
    </div>
  );
}

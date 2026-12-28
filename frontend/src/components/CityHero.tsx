import { useEffect, useRef, useState } from 'react';
import NeuralField from './NeuralField';
import logoLarge from '../assets/logo-512.png';

const steps = [
  { t: 'Understand and scope', d: 'One conversation starts it. We learn your goals, constraints and what already exists, then return a written plan with outcomes and owners.' },
  { t: 'Assess and assemble', d: 'Every engineer is assessed on real tasks before joining your program, so the team that arrives can do the work from day one.' },
  { t: 'Build in short cycles', d: 'AI, product and engineering work side by side. You see working software at the end of every cycle, not a status deck.' },
  { t: 'Launch and support', d: 'We roll out with your controls in place, then stay on with application and IT support teams to keep it running and improving.' },
];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// Scroll-driven hero adapted from the MotionSites "Norva" design, over a code-drawn AI network animation.
// Scrolling lays the headline back into the scene and walks through the four process steps.
export default function CityHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const track = trackRef.current!, copy = copyRef.current!, list = stepsRef.current!, cue = cueRef.current!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = () => clamp((window.scrollY - track.offsetTop) / (track.offsetHeight - window.innerHeight));
    let last = -1;
    const ui = (p: number) => {
      const h = ease(clamp(p / 0.38));
      copy.style.transform = `translateY(${-h * 34}vh) rotateX(${h * 62}deg) scale(${1 - h * 0.12})`;
      copy.style.opacity = String(1 - clamp((p - 0.1) / 0.14));
      const s = ease(clamp((p - 0.08) / 0.16));
      list.style.transform = `translateY(${(1 - s) * 40}px)`;
      list.style.opacity = String(s);
      const k = p < 0.4 ? 0 : p < 0.6 ? 1 : p < 0.8 ? 2 : 3;
      if (k !== last) { last = k; setActive(k); }
      cue.style.setProperty('--cue', String(1 - clamp(p / 0.1)));
      cue.style.opacity = String(1 - clamp((p - 0.04) / 0.08));
    };
    // The loader shows briefly, then reveals the animated hero.
    const failSafe = window.setTimeout(() => setLoaded(true), 900);

    if (reduced) {
      ui(progress());
      const onScroll = () => ui(progress());
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => { window.removeEventListener('scroll', onScroll); window.clearTimeout(failSafe); };
    }
    // The background animates on its own; the headline, steps and cue follow the scroll.
    let raf = 0;
    const tick = () => { ui(progress()); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(failSafe); };
  }, []);

  return (
    <div className="ch">
      <div className={`ch-loader ${loaded ? 'done' : ''}`} aria-hidden>
        <svg className="rings" viewBox="0 0 1110 600" fill="none">
          <ellipse cx="555" cy="300" rx="554" ry="296" stroke="rgba(244,246,250,.45)" strokeWidth="1" strokeDasharray="1.5 3" />
          <ellipse cx="555" cy="300" rx="296" ry="296" stroke="rgba(244,246,250,.45)" strokeWidth="1" strokeDasharray="1.5 3" />
        </svg>
        <svg className="spin" viewBox="0 0 72 72">
          <g fill="#60A5FA">
            <rect x="32" y="2" width="8" height="8" /><rect x="32" y="62" width="8" height="8" />
            <rect x="2" y="32" width="8" height="8" /><rect x="62" y="32" width="8" height="8" />
            <rect x="53" y="11" width="8" height="8" transform="rotate(45 57 15)" /><rect x="11" y="53" width="8" height="8" transform="rotate(45 15 57)" />
          </g>
          <path d="M20 22l14 14-14 14" stroke="#2563EB" strokeWidth="8" fill="none" strokeLinecap="square" />
        </svg>
      </div>
      <div className="ch-track" id="city-track" ref={trackRef}>
        <div className="ch-scene">
          {/* Code-drawn network animation with the logo emblem at its centre. */}
          <NeuralField className="absolute inset-0" />
          <div className="ch-glow" aria-hidden />
          <div className="ch-emblem" aria-hidden>
            <svg viewBox="0 0 600 600" fill="none">
              <circle cx="300" cy="300" r="150" stroke="rgba(96,165,250,.25)" /><circle cx="300" cy="300" r="215" stroke="rgba(96,165,250,.18)" /><circle cx="300" cy="300" r="285" stroke="rgba(96,165,250,.12)" />
              <circle className="ch-ring" cx="300" cy="300" r="150" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeDasharray="120 822" />
              <circle className="ch-ring rev" cx="300" cy="300" r="215" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="70 1281" />
              <circle className="ch-ring slow" cx="300" cy="300" r="285" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="220 1571" />
            </svg>
            <img src={logoLarge} alt="" />
          </div>
          <div className="ch-shade" />
          <div className="ch-stage">
            <div className="ch-copy" ref={copyRef}>
              <h1>AI-Powered Engineering<br />and <em>Talent</em></h1>
              <p>AI driven speed. Expert engineers.<br />We design, build and staff the systems enterprises depend on,<br />from first idea to long-term support.</p>
            </div>
          </div>
          <ol className="ch-steps" ref={stepsRef} aria-label="Our process" style={{ opacity: 0 }}>
            {steps.map((s, i) => (
              <li key={s.t} className={`ch-step ${i === active ? 'on' : ''}`}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span><span className="t">{s.t}</span>
                <div className="d"><div><p>{s.d}</p></div></div>
              </li>
            ))}
          </ol>
          <a className="ch-cue" ref={cueRef} href="#city-track">Scroll to discover our process</a>
        </div>
      </div>
    </div>
  );
}

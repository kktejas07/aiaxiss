import { useEffect, useRef } from 'react';

// A looping, muted background video that only loads and plays while it is on screen.
export default function LazyVideo({ src, className = '', label }: { src: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = src;
        if (!reduced) v.play().catch(() => { /* autoplay blocked: first frame stays */ });
      } else v.pause();
    }, { rootMargin: '200px' });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} className={className} loop muted playsInline preload="none" aria-label={label} aria-hidden={label ? undefined : true} />;
}

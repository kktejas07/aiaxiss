import { useEffect, useRef } from 'react';

type Props = { className?: string; density?: number };
type Node = { x: number; y: number; vx: number; vy: number; r: number };
type Pulse = { a: number; b: number; t: number; speed: number };

// Animated "neural network" background drawn in code: drifting nodes, links between near neighbours,
// light pulses travelling along the links, and a soft pull toward the pointer. No image or video needed.
export default function NeuralField({ className = '', density = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    const pointer = { x: -9999, y: -9999 };
    const LINK = 175;

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(24, Math.min(190, Math.round((w * h) / 7500 * density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: 1.4 + Math.random() * 2.2,
      }));
      pulses = [];
    };

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, w, h);
      if (move) {
        for (const n of nodes) {
          const dx = pointer.x - n.x, dy = pointer.y - n.y, d2 = dx * dx + dy * dy;
          if (d2 < 220 * 220 && d2 > 1) { n.vx += (dx / d2) * 0.6; n.vy += (dy / d2) * 0.6; }
          n.vx = Math.max(-0.7, Math.min(0.7, n.vx)) * 0.995; n.vy = Math.max(-0.7, Math.min(0.7, n.vy)) * 0.995;
          n.x += n.vx; n.y += n.vy;
          if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20;
        }
      }
      const links: [number, number, number][] = [];
      ctx.lineWidth = 1.2;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < LINK) {
            const o = 1 - d / LINK;
            links.push([i, j, o]);
            ctx.strokeStyle = `rgba(59,130,246,${0.75 * o})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      if (move && links.length && pulses.length < nodes.length / 3 && Math.random() < 0.25) {
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        pulses.push({ a, b, t: 0, speed: 0.012 + Math.random() * 0.02 });
      }
      ctx.shadowColor = 'rgba(96,165,250,0.9)';
      ctx.shadowBlur = 14;
      for (const n of nodes) {
        ctx.fillStyle = 'rgba(96,165,250,0.9)';
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }
      pulses = pulses.filter((p) => p.t <= 1 && nodes[p.a] && nodes[p.b]);
      for (const p of pulses) {
        const a = nodes[p.a], b = nodes[p.b];
        ctx.fillStyle = 'rgba(191,219,254,1)';
        ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 2.2, 0, Math.PI * 2); ctx.fill();
        if (move) p.t += p.speed;
      }
      ctx.shadowBlur = 0;
    };

    const tick = () => { if (visible) draw(true); raf = requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };
    const ro = new ResizeObserver(() => { resize(); if (reduced) draw(false); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    resize();
    if (reduced) draw(false);
    else {
      raf = requestAnimationFrame(tick);
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerleave', onLeave);
    }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerleave', onLeave); };
  }, [density]);
  return <canvas ref={ref} className={`pointer-events-none h-full w-full ${className}`} aria-hidden />;
}

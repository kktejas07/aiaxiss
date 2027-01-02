import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { nav, site, sitemap } from '../site';
import logoMark from '../assets/logo-mark.png';

// Fixed top bar: logo on the left, page links beside it, actions on the right.
// At the top of the Home hero it is transparent; over the rest of the hero it stays light-on-dark; elsewhere it gets a blurred background.
export default function Navbar({ light, onToggleTheme }: { light: boolean; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  useEffect(() => {
    const onScroll = () => {
      const track = document.getElementById('hero-track');
      setOverHero(!!track && window.scrollY < track.offsetTop + track.offsetHeight - 80);
      setAtTop(window.scrollY < 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [pathname]);
  const pill = 'inline-flex h-9 items-center whitespace-nowrap rounded-full px-3.5 text-[11px] font-semibold min-[360px]:px-4 uppercase tracking-[0.05em] transition-transform duration-200 hover:-translate-y-px sm:h-10 sm:px-[18px] sm:text-[11.5px]';
  return (
    <>
      <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} aria-hidden />
      <header className={`${overHero && !open ? `force-dark ${atTop ? 'bg-transparent' : 'bg-black/75 backdrop-blur-md'}` : 'border-b border-line bg-bg/80 backdrop-blur-md'} fixed inset-x-0 top-0 z-50 text-fg transition-colors duration-300`}>
        <div className="flex h-14 items-center gap-3 px-3 min-[360px]:gap-6 min-[360px]:px-4 sm:h-[58px] lg:gap-10">
          <Link to="/" aria-label={`${site.name} home`} className="flex items-center gap-2.5 whitespace-nowrap font-display text-[17px] font-bold tracking-[0.06em] sm:text-[19px]"><img src={logoMark} alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-lg" />{site.name}</Link>
          <nav aria-label="Primary" className="hidden gap-6 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.06em] lg:flex">
            {[...nav, { to: '/careers', label: 'Careers' }].map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `transition-opacity hover:opacity-100 ${isActive ? 'text-ac opacity-100' : 'opacity-85'}`}>{item.label}</NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={onToggleTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} className="flex h-10 w-10 items-center justify-center rounded-full text-fg/80 transition-colors hover:text-fg">
              {light ? <Moon size={16} aria-hidden /> : <Sun size={16} aria-hidden />}
            </button>
            <Link to="/contact" className={`${pill} bg-btn text-white`}>Talk to us</Link>
            <button ref={toggle} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="all-pages" className={`${pill} gap-2 border border-line2 text-fg`}>
              {open ? <X size={15} aria-hidden /> : <Menu size={15} aria-hidden />}
              <span className="hidden sm:inline">{open ? 'Close' : 'All pages'}</span>
              <span className="sr-only sm:hidden">{open ? 'Close menu' : 'All pages'}</span>
            </button>
          </div>
        </div>
        {open && (
          <nav id="all-pages" aria-label="All pages" className="max-h-[calc(100vh-58px)] overflow-y-auto border-t border-line bg-bg">
            <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-8 gap-y-8 px-6 py-8 md:grid-cols-4">
              {sitemap.map((group) => (
                <div key={group.title} className="flex flex-col gap-1">
                  <span className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{group.title}</span>
                  {group.links.map(([to, label]) => (
                    <NavLink key={to} to={to} end className={({ isActive }) => `flex min-h-[40px] items-center font-display text-[17px] transition-colors hover:text-ac ${isActive ? 'text-ac' : 'text-fg'}`}>{label}</NavLink>
                  ))}
                </div>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { nav, site } from '../site';
import logoMark from '../assets/logo-mark.png';

const more = [{ to: '/careers', label: 'Careers' }, { to: '/contact', label: 'Talk to us' }];

// Fixed top bar in the style of the MotionSites "Norva" design: links left, wordmark centre, pills right.
// Over the Home hero it is transparent and always light-on-dark; elsewhere it gets a blurred background.
export default function Navbar({ light, onToggleTheme }: { light: boolean; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => {
      const track = document.getElementById('city-track');
      setOverHero(!!track && window.scrollY < track.offsetTop + track.offsetHeight - 80);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [pathname]);
  const pill = 'inline-flex h-9 items-center rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.05em] transition-transform duration-200 hover:-translate-y-px sm:h-10 sm:px-[18px] sm:text-[11.5px]';
  return (
    <>
      <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} aria-hidden />
      <header className={`${overHero ? 'force-dark bg-transparent' : 'border-b border-line bg-bg/80 backdrop-blur-md'} fixed inset-x-0 top-0 z-50 text-fg transition-colors duration-300`}>
        <div className="grid h-14 grid-cols-[auto_1fr] items-center px-4 sm:h-[58px] md:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Primary" className="hidden gap-6 text-[11px] font-medium uppercase tracking-[0.06em] md:flex">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `transition-opacity hover:opacity-100 ${isActive ? 'text-ac opacity-100' : 'opacity-85'}`}>{item.label}</NavLink>
            ))}
          </nav>
          <Link to="/" aria-label={`${site.name} home`} className="flex items-center gap-2.5 font-display text-[17px] font-bold tracking-[0.06em] sm:text-[19px]"><img src={logoMark} alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-lg" />{site.name}</Link>
          <div className="flex items-center justify-self-end gap-2">
            <button type="button" onClick={onToggleTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} className="flex h-10 w-10 items-center justify-center rounded-full text-fg/80 transition-colors hover:text-fg">
              {light ? <Moon size={16} aria-hidden /> : <Sun size={16} aria-hidden />}
            </button>
            <Link to="/careers" className={`${pill} hidden bg-chip text-fg sm:inline-flex`}>Careers</Link>
            <Link to="/contact" className={`${pill} bg-btn text-white`}>Talk to us</Link>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="flex h-10 w-10 items-center justify-center rounded-full border border-line2 md:hidden">
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-line bg-bg px-4 pb-4 pt-2 md:hidden">
            {[...nav, ...more].map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `flex min-h-[44px] items-center font-display text-lg ${isActive ? 'text-ac' : 'text-fg'}`}>{item.label}</NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

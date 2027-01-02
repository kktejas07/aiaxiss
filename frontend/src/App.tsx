import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation, useNavigationType, type Location, type NavigationType } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Capabilities from './pages/Capabilities';
import About from './pages/About';
import Contact from './pages/Contact';
import Detail from './pages/Detail';
import News from './pages/News';
import { Legal, NotFound } from './pages/Misc';
import { BlogList, BlogPost } from './pages/Blog';
import pages from './data/pages.json';
import { hiddenPages } from './site';

function readTheme() {
  try { return localStorage.getItem('axiss-theme') === 'light'; } catch { return false; }
}

const HEADER = 72; // space kept free for the fixed top bar
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect; // no layout step when pages are prebuilt

// A new page starts at the top. A link such as /careers#open-roles goes to that part of the page, and opens it if it is
// a closed role. Back and Forward return to where the visitor was: we remember the place ourselves, because browsers
// jump to the # part instead when there is one.
// Choosing something on a page, such as a capability, only replaces the ?part of the address and doesn't move the page.
function useScroll({ pathname, search, hash, key }: Location, how: NavigationType) {
  const places = useRef(new Map<string, number>());
  const last = useRef({ pathname: '', search: '' });
  useLayout(() => {
    const goingBack = how === 'POP'; // also true for the page the visit starts on
    const choosing = how === 'REPLACE' && last.current.pathname === pathname && last.current.search !== search;
    last.current = { pathname, search };
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target instanceof HTMLDetailsElement) target.open = true;
    const place = goingBack ? places.current.get(key) : undefined;
    if (place !== undefined) window.scrollTo({ top: place, behavior: 'instant' });
    // Moves the window only. scrollIntoView also scrolled the Home hero inside its own box, so a second press stopped short.
    else if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - HEADER });
    else if (!goingBack && !choosing) window.scrollTo({ top: 0, behavior: 'instant' });
    const remember = () => places.current.set(key, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [pathname, hash, key]);
  useEffect(() => {
    const auto = () => { history.scrollRestoration = 'auto'; }; // reloading, or coming back from another site
    const manual = () => { history.scrollRestoration = 'manual'; };
    manual();
    window.addEventListener('pagehide', auto);
    window.addEventListener('pageshow', manual);
    return () => { auto(); window.removeEventListener('pagehide', auto); window.removeEventListener('pageshow', manual); };
  }, []);
}

export default function App() {
  const [light, setLight] = useState(readTheme);
  const location = useLocation();
  const { pathname } = location;
  useScroll(location, useNavigationType());
  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    try { localStorage.setItem('axiss-theme', light ? 'light' : 'dark'); } catch { /* storage unavailable */ }
  }, [light]);
  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <Navbar light={light} onToggleTheme={() => setLight((l) => !l)} />
      <main className={pathname === '/' ? '' : 'pt-14 sm:pt-[58px]'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/news" element={<News />} />
          <Route path="/insights" element={<BlogList />} />
          <Route path="/insights/:slug" element={<BlogPost />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          {Object.keys(pages).filter((slug) => !hiddenPages.includes(slug)).map((slug) => <Route key={slug} path={`/${slug}`} element={<Detail slug={slug} />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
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

export default function App() {
  const [light, setLight] = useState(readTheme);
  const { pathname, hash, key } = useLocation();
  const goingBack = useNavigationType() === 'POP';
  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    try { localStorage.setItem('axiss-theme', light ? 'light' : 'dark'); } catch { /* storage unavailable */ }
  }, [light]);
  // A new page starts at the top; Back and Forward return to where the visitor was (the browser does that).
  // A link such as /careers#open-roles goes to that part of the page, and opens it if it is a closed role.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (!target) { if (!goingBack) window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (target instanceof HTMLDetailsElement) target.open = true;
    target.scrollIntoView();
  }, [pathname, hash, hash && key]);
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

import { Link } from 'react-router-dom';
import { site, sitemap } from '../site';
import logoMark from '../assets/logo-mark.png';

const cols = sitemap.slice(0, 3);

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-10 px-6 pb-8 pt-16 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <span className="flex items-center gap-3 font-display text-xl font-semibold tracking-wide"><img src={logoMark} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />{site.name}</span>
          <span className="max-w-xs text-sm text-muted">AI solutions, engineering and talent.</span>
          <span className="text-sm text-muted">Princeton, NJ · Hyderabad, India</span>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="flex flex-col gap-1 text-sm">
            <span className="pb-1 text-muted">{c.title}</span>
            {c.links.map(([to, label]) => <Link key={to} to={to} className="py-1.5 text-sub transition-colors hover:text-fg">{label}</Link>)}
          </div>
        ))}
        <div className="flex flex-col gap-1 text-sm">
          <span className="pb-1 text-muted">Get in touch</span>
          <Link to="/contact" className="py-1.5 text-sub transition-colors hover:text-fg">Contact us</Link>
          <a href={`mailto:${site.email}`} className="py-1.5 text-sub transition-colors hover:text-fg">{site.email}</a>
          <a href={`tel:${site.phoneTel}`} className="py-1.5 text-sub transition-colors hover:text-fg">{site.phone}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="py-1.5 text-sub transition-colors hover:text-fg">LinkedIn</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 border-t border-line px-6 pb-10 pt-5 text-[13px] text-muted">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="flex gap-5"><Link to="/privacy" className="hover:text-fg">Privacy policy</Link><Link to="/terms" className="hover:text-fg">Terms</Link></span>
      </div>
    </footer>
  );
}

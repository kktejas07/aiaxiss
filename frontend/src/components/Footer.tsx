import { Link } from 'react-router-dom';
import { site } from '../site';
import { contact, isHidden, sitemap, telHref } from '../content';
import logoMark from '../assets/logo-mark.png';

const cols = sitemap.filter((g) => g.title !== 'Legal');

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-10 px-6 pb-8 pt-16">
        <div className="flex min-w-[240px] flex-[2] flex-col gap-3">
          <span className="flex items-center gap-3 font-display text-xl font-semibold tracking-wide"><img src={logoMark} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />{site.name}</span>
          <span className="max-w-xs text-sm text-muted">AI solutions, engineering and talent.</span>
          <span className="text-sm text-muted">Princeton, NJ · Hyderabad, India</span>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="flex min-w-[160px] flex-1 flex-col gap-2.5 text-sm">
            <span className="text-muted">{c.title}</span>
            {c.links.map(([to, label]) => <Link key={to} to={to} className="text-sub transition-colors hover:text-fg">{label}</Link>)}
          </div>
        ))}
        <div className="flex min-w-[180px] flex-1 flex-col gap-2.5 text-sm">
          <span className="text-muted">Get in touch</span>
          <Link to="/contact" className="text-sub transition-colors hover:text-fg">Contact us</Link>
          {contact.email && <a href={`mailto:${contact.email}`} className="text-sub transition-colors hover:text-fg">{contact.email}</a>}
          {contact.phoneUS && <a href={telHref(contact.phoneUS)} className="text-sub transition-colors hover:text-fg">{contact.phoneUS}</a>}
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-sub transition-colors hover:text-fg">LinkedIn</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 border-t border-line px-6 pb-10 pt-5 text-[13px] text-muted">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="flex gap-5">{!isHidden('/privacy') && <Link to="/privacy" className="hover:text-fg">Privacy policy</Link>}{!isHidden('/terms') && <Link to="/terms" className="hover:text-fg">Terms</Link>}</span>
      </div>
    </footer>
  );
}

import { useEffect, useState, type FormEvent } from 'react';
import Reveal from '../components/Reveal';
import caps from '../data/capabilities.json';
import { site } from '../site';
import { contact, telHref, whatsappHref } from '../content';

const canDeliver = !!(site.formEndpoint || contact.email);

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  useEffect(() => { document.title = 'Contact AI AXISS'; }, []);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!site.formEndpoint) {
      // No backend configured: hand the message to the visitor's email app.
      const body = `Name: ${fd.get('name')}\nCompany: ${fd.get('company')}\nEmail: ${fd.get('email')}\nNeed: ${fd.get('need')}\n\n${fd.get('message')}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Website enquiry: ' + fd.get('need'))}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      setStatus(res.ok ? 'sent' : 'error');
    } catch { setStatus('error'); }
  }
  const field = 'min-h-[48px] w-full rounded-[10px] border border-line2 bg-bg px-3.5 py-3 text-base text-fg outline-none focus:border-sky focus:ring-2 focus:ring-sky/40';
  const rows = ([
    ['Email', contact.email, `mailto:${contact.email}`],
    ['Phone (US)', contact.phoneUS, telHref(contact.phoneUS)],
    ['Phone (India)', contact.phoneIN, telHref(contact.phoneIN)],
    ['WhatsApp', contact.whatsapp, whatsappHref(contact.whatsapp)],
    ['LinkedIn', 'Krishna Chintakayala', site.linkedin],
    ['Offices', 'Princeton, NJ · Hyderabad', ''],
  ] as [string, string, string][]).filter(([, v]) => v);
  return (
    <section className="mx-auto flex max-w-[1200px] flex-wrap gap-16 px-6 py-20 md:py-24">
      <div className="flex min-w-[300px] flex-1 flex-col gap-6">
        <Reveal><div className="text-[13px] uppercase tracking-[0.18em] text-ac">Contact</div></Reveal>
        <Reveal delay={120}><h1 className="font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">Tell us what you are building</h1></Reveal>
        <Reveal delay={240}><p className="max-w-[460px] text-lg text-sub">Share a few details and the right person will get back to you. For hiring needs, mention the roles and the timeline.</p></Reveal>
        <div className="mt-4 flex flex-col border-t border-line">
          {site.calendarUrl && <div className="flex flex-wrap justify-between gap-2 border-b border-line py-[18px]"><span className="text-muted">Book a call</span><a href={site.calendarUrl} target="_blank" rel="noreferrer" className="text-ac">Pick a time →</a></div>}
          {rows.map(([k, v, href]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-line py-[18px]"><span className="text-muted">{k}</span>{href ? <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="text-ac">{v}</a> : <span>{v}</span>}</div>)}
        </div>
      </div>
      <div className="min-w-[300px] flex-1 rounded-[20px] border border-line bg-card p-8 md:p-10">
        {!canDeliver ? (
          <div className="flex flex-col items-start gap-5 py-6">
            <h2 className="font-display text-[34px] leading-[1.1]">Message us on LinkedIn</h2>
            <p className="text-[17px] text-sub">Tell us what you need, your timeline and how to reach you. Your message goes straight to our founder.</p>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center rounded-full bg-btn px-7 font-semibold text-white">Open LinkedIn</a>
          </div>
        ) : status === 'sent' ? (
          <div className="flex flex-col gap-4 py-12" role="status">
            <div className="font-display text-[34px] leading-[1.1]">Thanks. Your message is with our team.</div>
            <button type="button" onClick={() => setStatus('idle')} className="min-h-[44px] self-start rounded-full border border-line2 px-5 text-[15px] font-medium">Send another</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm text-sub">Full name<input name="name" className={field} type="text" autoComplete="name" required /></label>
              <label className="flex flex-col gap-1.5 text-sm text-sub">Company<input name="company" className={field} type="text" autoComplete="organization" /></label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm text-sub">Work email<input name="email" className={field} type="email" autoComplete="email" required /></label>
            <label className="flex flex-col gap-1.5 text-sm text-sub">What do you need?
              <select name="need" className={field}>{caps.caps.map((c) => <option key={c.n}>{c.t}</option>)}<option>Mobile app development</option><option>Something else</option></select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-sub">Project or role details<textarea name="message" className={field} rows={5} /></label>
            {status === 'error' && <p className="text-sm text-red-400" role="alert">Couldn't send your message. Try again{contact.email && `, or email ${contact.email}`}.</p>}
            <button type="submit" disabled={status === 'sending'} className="min-h-[52px] self-start rounded-full bg-btn px-7 font-semibold text-white transition-all hover:shadow-[0_0_0_6px_rgba(96,165,250,0.3)] disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          </form>
        )}
      </div>
    </section>
  );
}

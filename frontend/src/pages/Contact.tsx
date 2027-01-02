import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import caps from '../data/capabilities.json';
import { useMeta } from '../meta';
import { site } from '../site';

const topics = [...caps.caps.map((c) => c.t), 'Mobile app development', 'Job application', 'Consultant profile', 'Something else'];

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'limit'>('idle');
  useMeta('Contact AI AXISS', 'Tell AI AXISS what you are building or hiring for. Email hr@aiaxiss.com or call +1 609-434-9913.');
  const asked = useSearchParams()[0].get('need') ?? '';
  const topic = topics.includes(asked) ? asked : '';
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      setStatus(res.ok ? 'sent' : res.status === 429 ? 'limit' : 'error');
    } catch { setStatus('error'); }
  }
  const field = 'min-h-[48px] w-full rounded-[10px] border border-line2 bg-bg px-3.5 py-3 text-base text-fg outline-none focus:border-sky focus:ring-2 focus:ring-sky/40';
  const row = 'flex flex-wrap justify-between gap-2 border-b border-line py-[18px]';
  return (
    <section className="mx-auto flex max-w-[1200px] flex-wrap gap-16 px-6 py-20 md:py-24">
      <div className="flex min-w-[min(100%,300px)] flex-1 flex-col gap-6">
        <Reveal><div className="text-[13px] uppercase tracking-[0.18em] text-ac">Contact</div></Reveal>
        <Reveal delay={120}><h1 className="font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">Tell us what you are building</h1></Reveal>
        <Reveal delay={240}><p className="max-w-[460px] text-lg text-sub">Share a few details and the right person will get back to you. For hiring needs, mention the roles and the timeline.</p></Reveal>
        <div className="mt-4 flex flex-col border-t border-line">
          <div className={row}><span className="text-muted">Email</span><a href={`mailto:${site.email}`} className="text-ac">{site.email}</a></div>
          <div className={row}><span className="text-muted">Phone</span><a href={`tel:${site.phoneTel}`} className="text-ac">{site.phone}</a></div>
          {site.calendarUrl && <div className={row}><span className="text-muted">Book a call</span><a href={site.calendarUrl} target="_blank" rel="noreferrer" className="text-ac">Pick a time →</a></div>}
          <div className={row}><span className="text-muted">Offices</span><span>Princeton, NJ · Hyderabad</span></div>
        </div>
      </div>
      <div className="min-w-[min(100%,300px)] flex-1 rounded-[20px] border border-line bg-card p-8 md:p-10">
        {status === 'sent' ? (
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
              <select key={topic} name="need" defaultValue={topic} className={field}><option value="">Choose a topic</option>{topics.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-sub">Project or role details<textarea name="message" className={field} rows={5} /></label>
            {/* Hidden from people; bots that fill it in are ignored by the server. */}
            <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            {status === 'error' && <p className="text-sm text-red-400" role="alert">Couldn't send your message. Email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> instead.</p>}
            {status === 'limit' && <p className="text-sm text-red-400" role="alert">Too many messages from your network. Please wait 10 minutes and try again, or email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>}
            <button type="submit" disabled={status === 'sending'} className="min-h-[52px] self-start rounded-full bg-btn px-7 font-semibold text-white transition-all hover:shadow-[0_0_0_6px_rgba(96,165,250,0.3)] disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          </form>
        )}
      </div>
    </section>
  );
}

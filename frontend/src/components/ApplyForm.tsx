import { useState, type FormEvent } from 'react';
import { site } from '../site';

const MAX = 5 * 1024 * 1024;
const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(',')[1] ?? '');
  r.onerror = () => reject(r.error);
  r.readAsDataURL(file);
});

// Application form with resume upload. Posts to the backend, which saves it and emails it to HR.
export default function ApplyForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [problem, setProblem] = useState('');
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const file = fd.get('resume');
    setProblem('');
    if (!(file instanceof File) || file.size === 0) { setProblem('Attach your resume first.'); return; }
    if (!/\.(pdf|docx?|PDF|DOCX?)$/.test(file.name)) { setProblem('Your resume must be a PDF, DOC or DOCX file.'); return; }
    if (file.size > MAX) { setProblem('Your resume must be 5 MB or smaller.'); return; }
    setStatus('sending');
    try {
      const body = { jobId, jobTitle, name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'), linkedin: fd.get('linkedin'), note: fd.get('note'), website: fd.get('website'), resumeName: file.name, resume: await toBase64(file) };
      const res = await fetch(site.applyEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (res.ok) setStatus('sent');
      else { setProblem((await res.json().catch(() => ({})))?.error ?? ''); setStatus('error'); }
    } catch { setStatus('error'); }
  }
  const field = 'min-h-[48px] w-full rounded-[10px] border border-line2 bg-bg px-3.5 py-3 text-base text-fg outline-none focus:border-sky focus:ring-2 focus:ring-sky/40';
  const id = (n: string) => `${jobId}-${n}`;
  if (status === 'sent') return <p className="rounded-xl border border-line2 bg-chip px-5 py-4 text-[15px]" role="status">Thanks. Your application for {jobTitle} has been received. We will reply to the email you gave.</p>;
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl border border-line bg-bg p-5 sm:p-6">
      <div className="font-display text-xl">{jobId === 'general' ? 'Send your resume' : 'Apply for this role'}</div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label htmlFor={id('name')} className="flex flex-col gap-1.5 text-sm text-sub">Full name<input id={id('name')} name="name" className={field} type="text" autoComplete="name" required /></label>
        <label htmlFor={id('email')} className="flex flex-col gap-1.5 text-sm text-sub">Email<input id={id('email')} name="email" className={field} type="email" autoComplete="email" required /></label>
        <label htmlFor={id('phone')} className="flex flex-col gap-1.5 text-sm text-sub">Phone<input id={id('phone')} name="phone" className={field} type="tel" autoComplete="tel" /></label>
        <label htmlFor={id('linkedin')} className="flex flex-col gap-1.5 text-sm text-sub">LinkedIn profile (optional)<input id={id('linkedin')} name="linkedin" className={field} type="url" placeholder="https://www.linkedin.com/in/your-name" /></label>
      </div>
      <label htmlFor={id('resume')} className="flex flex-col gap-1.5 text-sm text-sub">Resume (PDF, DOC or DOCX, up to 5 MB)
        <input id={id('resume')} name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required
          onChange={() => { setProblem(''); setStatus((s) => (s === 'error' ? 'idle' : s)); }} className="text-sm text-sub file:mr-4 file:min-h-[44px] file:cursor-pointer file:rounded-full file:border file:border-solid file:border-line2 file:bg-chip file:px-5 file:text-sm file:font-medium file:text-fg" />
      </label>
      <label htmlFor={id('note')} className="flex flex-col gap-1.5 text-sm text-sub">Anything you want us to know (optional)<textarea id={id('note')} name="note" className={field} rows={3} /></label>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {problem && <p className="text-sm text-red-400" role="alert">{problem}</p>}
      {status === 'error' && !problem && <p className="text-sm text-red-400" role="alert">Couldn't send your application. Email your resume to <a className="underline" href={`mailto:${site.email}?subject=${encodeURIComponent('Application: ' + jobTitle)}`}>{site.email}</a> instead.</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="min-h-[48px] rounded-full bg-btn px-6 font-semibold text-white transition-all hover:shadow-[0_0_0_6px_rgba(96,165,250,0.3)] disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Submit application'}</button>
        <span className="text-sm text-muted">Or email your resume to <a className="text-ac" href={`mailto:${site.email}?subject=${encodeURIComponent('Application: ' + jobTitle)}`}>{site.email}</a>.</span>
      </div>
    </form>
  );
}

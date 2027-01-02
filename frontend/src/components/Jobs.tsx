import { jobs } from '../data/jobs';
import ApplyForm from './ApplyForm';
import Reveal from './Reveal';
import { Eyebrow, H2, Wrap } from './ui';

const fmt = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

// Open roles on the Careers page. Each role expands to show duties, requirements and how to apply.
export default function Jobs() {
  return (
    <section id="open-roles" className="border-t border-line">
      <Wrap>
        <Eyebrow>Open roles</Eyebrow>
        <H2>{jobs.length} roles open now</H2>
        <div className="flex flex-col gap-3">
          {jobs.map((j, i) => (
            <Reveal key={j.id} delay={i * 90}>
            <details id={j.id} className="job group rounded-2xl border border-line bg-card transition-colors duration-300 hover:border-sky open:border-line2">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-6 sm:px-8 [&::-webkit-details-marker]:hidden">
                <span className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-[0.14em] text-ac">{j.team}</span>
                  <span className="font-display text-2xl leading-tight">{j.title}</span>
                  <span className="text-sm text-muted">{j.location} · {j.type} · Posted {fmt(j.posted)}</span>
                </span>
                <span className="text-sm font-medium text-ac group-open:hidden">View role +</span>
                <span className="hidden text-sm font-medium text-ac group-open:inline">Close −</span>
              </summary>
              <div className="job-body flex flex-col gap-6 border-t border-line px-6 py-7 sm:px-8">
                <p className="max-w-[760px] text-[17px] text-sub">{j.summary}</p>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div><h3 className="mb-3 text-[13px] uppercase tracking-[0.14em] text-muted">What you will do</h3><ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] text-sub">{j.duties.map((d) => <li key={d}>{d}</li>)}</ul></div>
                  <div><h3 className="mb-3 text-[13px] uppercase tracking-[0.14em] text-muted">What we look for</h3><ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] text-sub">{j.requirements.map((d) => <li key={d}>{d}</li>)}</ul></div>
                </div>
                <ApplyForm jobId={j.id} jobTitle={j.title} />
              </div>
            </details>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <details id="general" className="job group rounded-2xl border border-line bg-card open:border-line2">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-6 sm:px-8 [&::-webkit-details-marker]:hidden">
              <span className="flex flex-col gap-1.5"><span className="font-display text-2xl leading-tight">Don't see your role?</span><span className="text-sm text-muted">Send a general application and we will keep your resume on file.</span></span>
              <span className="text-sm font-medium text-ac group-open:hidden">Send resume +</span><span className="hidden text-sm font-medium text-ac group-open:inline">Close −</span>
            </summary>
            <div className="job-body border-t border-line px-6 py-7 sm:px-8"><ApplyForm jobId="general" jobTitle="General application" /></div>
          </details>
        </Reveal>
        <p className="mt-6 text-sm text-muted">AI AXISS is an equal opportunity employer.</p>
      </Wrap>
    </section>
  );
}

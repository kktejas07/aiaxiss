import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { CtaBand, PageHero, Wrap } from '../components/ui';
import { posts } from '../data/posts';
import { useMeta } from '../meta';
import { NotFound } from './Misc';

const fmt = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export function BlogList() {
  useMeta('Insights | AI AXISS', 'Practical writing from AI AXISS on running AI in production, AI integration, hiring, application support and delivery.');
  return (
    <>
      <PageHero eyebrow="Insights" h1={['Notes', 'from the', 'build']} intro="Practical writing from our engineers and product teams on AI, delivery and hiring." cta="Talk to our team" />
      <section className="border-t border-line">
        <Wrap className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}>
              <Link to={`/insights/${p.slug}`} className="lift flex h-full flex-col gap-3 rounded-2xl border border-line bg-card px-7 py-8">
                <span className="text-xs uppercase tracking-[0.14em] text-ac">{p.category}</span>
                <span className="font-display text-2xl leading-tight">{p.title}</span>
                <span className="flex-1 text-[15px] text-muted">{p.excerpt}</span>
                <span className="text-[13px] text-muted">{fmt(p.date)} · {p.minutes} min read</span>
              </Link>
            </Reveal>
          ))}
        </Wrap>
      </section>
      <CtaBand title="Working on something like this? Let's talk it through." />
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  useMeta(post ? `${post.title} | AI AXISS` : 'AI AXISS', post ? post.excerpt : '');
  if (!post) return <NotFound />;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  return (
    <>
      <article className="mx-auto max-w-[760px] px-6 pb-20 pt-20 md:pt-24">
        <Link to="/insights" className="text-sm text-ac">← All insights</Link>
        <div className="mt-8 text-[13px] uppercase tracking-[0.18em] text-ac">{post.category}</div>
        <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">{post.title}</h1>
        <p className="mt-5 text-sm text-muted">{fmt(post.date)} · {post.minutes} min read · AI AXISS team</p>
        <p className="mt-8 text-xl leading-relaxed text-sub">{post.excerpt}</p>
        {post.image && <img src={post.image.src} alt={post.image.alt} loading="lazy" className="mt-8 w-full rounded-2xl border border-line" />}
        <div className="mt-8 flex flex-col gap-5 text-[17px] leading-[1.75] text-sub">
          {post.body.map((b, i) => (
            <section key={i} className="flex flex-col gap-4">
              {b.h && <h2 className="mt-4 font-display text-2xl font-medium text-fg">{b.h}</h2>}
              {b.p.map((t, j) => <p key={j}>{t}</p>)}
            </section>
          ))}
        </div>
      </article>
      <section className="border-t border-line bg-alt">
        <Wrap className="!py-16">
          <div className="mb-6 text-[13px] uppercase tracking-[0.18em] text-muted">Keep reading</div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {more.map((p) => (
              <Link key={p.slug} to={`/insights/${p.slug}`} className="lift flex flex-col gap-2 rounded-2xl border border-line bg-card px-7 py-7">
                <span className="text-xs uppercase tracking-[0.14em] text-ac">{p.category}</span>
                <span className="font-display text-xl leading-tight">{p.title}</span>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>
      <CtaBand title="Working on something like this? Let's talk it through." />
    </>
  );
}

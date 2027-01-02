import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMeta } from '../meta';
import { Band, CtaBand, Eyebrow, H2, PageHero, Wrap } from '../components/ui';

// The posts API lives on the backend (api.aiaxiss.com). Override with VITE_API_URL when building.
const API_URL = ((import.meta.env.VITE_API_URL as string | undefined) ?? 'https://api.aiaxiss.com').replace(/\/$/, '');

type Post = {
  slug: string;
  title: string;
  category?: string;
  summary?: string;
  source_name?: string;
  source_url?: string;
  published_at: string;
};

// Kept while the site is open, so that Back shows the list at once and at the same place. It still reloads behind it.
let lastPosts: Post[] | null = null;

export default function News() {
  const [posts, setPosts] = useState<Post[] | null>(lastPosts);
  useMeta('HR tech and immigration news | AI AXISS', 'Short summaries of what is changing in HR technology and US immigration, each linked to its original source.');
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const stop = new AbortController();
    const timer = window.setTimeout(() => stop.abort(), 15000); // a server that never answers counts as a failure
    let gone = false;
    setFailed(false);
    fetch(`${API_URL}/api/posts?limit=50`, { signal: stop.signal })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((d) => { if (!Array.isArray(d.posts)) throw new Error('unexpected answer'); lastPosts = d.posts; if (!gone) setPosts(d.posts); })
      .catch(() => { if (!gone && !lastPosts) setFailed(true); })
      .finally(() => window.clearTimeout(timer));
    return () => { gone = true; window.clearTimeout(timer); stop.abort(); };
  }, [attempt]);
  return (
    <>
      <PageHero eyebrow="News" h1={['HR tech', 'and', 'immigration']} intro="Short summaries of what is changing in HR technology and US immigration, each linked to its original source." />
      <Band>
        <Wrap>
          <Eyebrow>Latest</Eyebrow><H2>HR tech and immigration updates</H2>
          {failed && (
            <div role="alert" className="flex flex-col items-start gap-4">
              <p className="text-muted">We couldn't load the news just now. Please try again, or read our <Link to="/insights" className="font-medium text-ac">insights</Link>.</p>
              <button type="button" onClick={() => setAttempt((n) => n + 1)} className="min-h-[44px] rounded-full border border-line2 px-5 text-[15px] font-medium">Try again</button>
            </div>
          )}
          {posts === null && !failed && <p className="text-muted">Loading…</p>}
          {posts !== null && posts.length === 0 && <p className="text-muted">The first updates are on their way. Until then, read our <Link to="/insights" className="font-medium text-ac">insights</Link>.</p>}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {(posts ?? []).map((p) => (
              <article key={p.slug} className="lift flex flex-col gap-3 rounded-2xl border border-line bg-card px-7 py-8">
                <span className="text-xs uppercase tracking-[0.14em] text-ac">
                  {[p.category, new Date(p.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })].filter(Boolean).join(' · ')}
                </span>
                <h3 className="font-display text-2xl">{p.title}</h3>
                {p.summary && <p className="text-[15px] text-muted">{p.summary}</p>}
                {p.source_url && (
                  <a href={p.source_url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-ac">
                    Read at {p.source_name || 'the source'}
                  </a>
                )}
              </article>
            ))}
          </div>
          {!!posts?.length && <p className="mt-8 text-sm text-muted">This is general information, not legal advice. Check the source before you act on it.</p>}
        </Wrap>
      </Band>
      <CtaBand title="Need help with HR tech or immigration compliance?" />
    </>
  );
}

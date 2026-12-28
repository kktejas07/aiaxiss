import { useEffect } from 'react';

const ORIGIN = 'https://aiaxiss.com';
function set(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Sets the browser title, the search description and the link-preview tags for the current page.
export function useMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', ORIGIN + window.location.pathname);
    set('link[rel="canonical"]', 'href', ORIGIN + window.location.pathname);
  }, [title, description]);
}

// Server-side entry used only at build time (scripts/prerender.mjs) to write a full HTML file for each page.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';

export { allRoutes, llmsTxt, seoFor } from './seo';

export function render(url: string): string {
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>);
}

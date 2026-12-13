import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/**
 * The page's HTML for one address, as the build writes it to dist. CSS (including the self-hosted font faces) is
 * not collected here: the client build links its one CSS bundle in dist/index.html, which scripts/prerender.mjs uses
 * as the template for every page.
 */
export function render(path: string) {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>
  );
}

export { pages, notFoundPage, headTags, robotsTxt, sitemapXml, llmsTxt, rssXml } from './seo';

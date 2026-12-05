import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/** The page's HTML, as the build writes it to dist/index.html. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

export { page, headTags, robotsTxt, sitemapXml, llmsTxt } from './seo';

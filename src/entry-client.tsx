import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// Self-hosted variable fonts (latin subset downloads only, via unicode-range). Imported here so Vite bundles their
// @font-face rules into the one CSS file that dist/index.html links, which every prerendered page reuses as its
// template (scripts/prerender.mjs). The latin woff2 files are also preloaded from headTags() in src/seo.ts.
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/inter/wght.css';
import './index.css';
import App from './App';
import { installSmoothAnchors } from './components/ui/smoothAnchors';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Built pages arrive with their HTML already in place (see scripts/prerender.mjs), so React takes it over rather
// than drawing it again. The dev server sends an empty root and React draws the page as before.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// window.__hydrated is set by an effect in App once hydration has committed (see the reveal fail-safe in index.html).
installSmoothAnchors();

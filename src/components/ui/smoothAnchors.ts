/**
 * In-page anchor links scroll smoothly, without `html { scroll-behavior: smooth }` (which made every scroll, including
 * the browser's own, animate). One delegated click listener: a plain click on <a href="#id"> whose target exists on
 * this page scrolls it into view (smoothly unless the visitor prefers reduced motion) and updates the hash. Links
 * whose hash has no matching element (such as #use-case-<id>, which opens an overlay) are left alone.
 * Installed once from src/entry-client.tsx.
 */
export function installSmoothAnchors() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
    const id = decodeURIComponent(url.hash.slice(1));
    const el = id === 'top' ? document.body : document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (id === 'top') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.pushState(null, '', url.hash);
  });
}

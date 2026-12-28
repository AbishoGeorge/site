import { createContext, useContext } from 'react';
import { USE_CASE_PATH } from './components/usecases/links';
import { CONTACT_PATH } from './content/contact';
import { ENGINE_PATH } from './content/engine';
import { BLOG_PATH, BLOG_VISIBLE, postBySlug } from './content/blog';
import { CAREERS_PATH } from './content/careers';
import { GLOSSARY_PATH } from './content/glossary';
import { SERVICES_PATH, type ServiceId } from './content/services';
import { serviceIdFromPath } from './components/services/links';

/** Every question in content/faqs.ts, on one page. */
export const FAQ_PATH = '/faq/';

/** The use cases index at /use-cases/. Each use case's own page is /use-cases/<id>/ (components/usecases/links.ts). */
export const USE_CASES_PATH = '/use-cases/';

/**
 * What the address shows. The home page; the use cases index at /use-cases/; a use case's page (the use cases index
 * with that use case open over it); the
 * services overview at /services/; one service at /services/<id>/; the engine at /how-it-works/; the contact
 * page at /contact/; careers at /careers/; the blog at /blog/ and each article at /blog/<slug>/; the FAQ at /faq/ and the glossary at /glossary/. Any other address is
 * 'not-found': the build writes that page to dist/404.html, and Cloudflare serves it for unknown paths.
 */
export type View =
  | { kind: 'home' }
  | { kind: 'use-cases' }
  | { kind: 'use-case'; id: string }
  | { kind: 'services' }
  | { kind: 'service'; id: ServiceId }
  | { kind: 'engine' }
  | { kind: 'contact' }
  | { kind: 'careers' }
  | { kind: 'blog' }
  | { kind: 'post'; slug: string }
  | { kind: 'faq' }
  | { kind: 'glossary' }
  | { kind: 'not-found' };

const POST_PATH = /^\/blog\/([^/]+)\/?$/;

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

export function viewFor(path: string): View {
  const useCase = USE_CASE_PATH.exec(path)?.[1];
  if (useCase) return { kind: 'use-case', id: useCase };
  if (withSlash(path) === USE_CASES_PATH) return { kind: 'use-cases' };
  if (withSlash(path) === SERVICES_PATH) return { kind: 'services' };
  if (withSlash(path) === ENGINE_PATH) return { kind: 'engine' };
  if (withSlash(path) === CONTACT_PATH) return { kind: 'contact' };
  if (withSlash(path) === CAREERS_PATH) return { kind: 'careers' };
  if (BLOG_VISIBLE && withSlash(path) === BLOG_PATH) return { kind: 'blog' };
  if (withSlash(path) === FAQ_PATH) return { kind: 'faq' };
  if (withSlash(path) === GLOSSARY_PATH) return { kind: 'glossary' };
  const slug = POST_PATH.exec(path)?.[1];
  if (slug && postBySlug(slug)) return { kind: 'post', slug };
  const service = serviceIdFromPath(path);
  if (service) return { kind: 'service', id: service };
  if (path === '/' || path === '' || path === '/index.html') return { kind: 'home' };
  return { kind: 'not-found' };
}

export interface Route {
  path: string;
  view: View;
  /** The use case whose own page this is, if any. */
  useCase?: string;
  /** Moves to another page without a reload, replacing the current history entry. */
  go: (path: string) => void;
}

export function storyIdFromPath(path: string) {
  return USE_CASE_PATH.exec(path)?.[1];
}

const RouteContext = createContext<Route>({ path: '/', view: { kind: 'home' }, go: () => {} });
export const RouteProvider = RouteContext.Provider;
export const useRoute = () => useContext(RouteContext);

/**
 * A link to a section of the home page. On the home page itself it stays a plain anchor, so it scrolls; anywhere
 * else it loads the home page at that section.
 */
export function useHomeLink() {
  const { view } = useRoute();
  const onHome = view.kind === 'home';
  return (section: string) => (onHome ? `#${section}` : `/#${section}`);
}

import { createContext, useContext } from 'react';
import { USE_CASE_PATH } from './components/usecases/links';
import { CONTACT_PATH } from './content/contact';
import { ENGINE_PATH } from './content/engine';
import { SERVICES_PATH, services, type ServiceId } from './content/services';

/**
 * What the address shows. The home page; a use case's page (the home page with that use case open over it); the
 * services overview at /services/; one service at /services/<id>/; the engine at /how-it-works/; or the contact
 * page at /contact/.
 */
export type View =
  | { kind: 'home' }
  | { kind: 'use-case'; id: string }
  | { kind: 'services' }
  | { kind: 'service'; id: ServiceId }
  | { kind: 'engine' }
  | { kind: 'contact' };

const SERVICE_PATH = /^\/services\/([^/]+)\/?$/;
const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

export function viewFor(path: string): View {
  const useCase = USE_CASE_PATH.exec(path)?.[1];
  if (useCase) return { kind: 'use-case', id: useCase };
  if (withSlash(path) === SERVICES_PATH) return { kind: 'services' };
  if (withSlash(path) === ENGINE_PATH) return { kind: 'engine' };
  if (withSlash(path) === CONTACT_PATH) return { kind: 'contact' };
  const service = services.find((s) => s.id === SERVICE_PATH.exec(path)?.[1]);
  if (service) return { kind: 'service', id: service.id };
  return { kind: 'home' };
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

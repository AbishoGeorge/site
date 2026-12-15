import { createContext, useContext } from 'react';
import { USE_CASE_PATH } from './components/usecases/links';

/** The website and search optimisation service has its own page, rather than a panel over the home page. */
export const WEBSITE_SERVICE_PATH = '/services/website-and-search-optimisation/';
const WEBSITE_SERVICE = /^\/services\/website-and-search-optimisation\/?$/;
export const isWebsiteServicePath = (path: string) => WEBSITE_SERVICE.test(path);

/** Which page the address names: the home page, a use case's own page at /use-cases/<id>/, or a service page. */
export interface Route {
  path: string;
  useCase?: string;
  /** True on the website and search optimisation page. */
  websiteService?: boolean;
  /** Moves to another page without a reload, replacing the current history entry. */
  go: (path: string) => void;
}

export function storyIdFromPath(path: string) {
  return USE_CASE_PATH.exec(path)?.[1];
}

const RouteContext = createContext<Route>({ path: '/', go: () => {} });
export const RouteProvider = RouteContext.Provider;
export const useRoute = () => useContext(RouteContext);

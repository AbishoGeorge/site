import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/home/HomePage';
import UseCasesIndex from './components/usecases/UseCasesIndex';
import UseCasePage from './components/usecases/UseCasePage';
import ServicesPage from './components/services/ServicesPage';
import ServicePage from './components/services/ServicePage';
import EnginePage from './components/services/EnginePage';
import ContactPage from './components/contact/ContactPage';
import CareersPage from './components/careers/CareersPage';
import NotFoundPage from './components/NotFoundPage';
import FaqPage from './components/resources/FaqPage';
import GlossaryPage from './components/resources/GlossaryPage';
import { BlogPage, PostPage } from './components/blog/BlogPages';
import { useOldBookingLinks } from './components/contact/legacyLinks';
import { RouteProvider, storyIdFromPath, viewFor, type View } from './route';

declare global {
  interface Window {
    /** Set once React has hydrated; the inline head script in index.html checks it for the reveal fail-safe. */
    __hydrated?: boolean;
  }
}

/**
 * The whole site. `path` is given when the page is rendered to HTML at build time; in the browser it comes from
 * the address bar, so both render the same page and React can take over the prerendered HTML.
 *
 * Layout: the fixed 72 px Navbar, then <main> (which already offsets the navbar with pt-[72px], so page heroes
 * add their own spacing below it), then the Footer. The use case overlay sits on top of everything. It is position:
 * fixed, so where it sits in the HTML does not change what people see; it comes first inside <main> so that on a use
 * case's own page the use case is the page's main content in the HTML too (search engines and AI tools that extract
 * the main text get the example, not the index behind it).
 */
export default function App({ path }: { path?: string }) {
  const [current, setCurrent] = useState(() => path ?? window.location.pathname);
  useOldBookingLinks();
  useEffect(() => {
    window.__hydrated = true;
  }, []);
  const route = useMemo(
    () => ({
      path: current,
      view: viewFor(current),
      useCase: storyIdFromPath(current),
      go: (to: string) => {
        window.history.replaceState(null, '', to);
        setCurrent(to);
      },
    }),
    [current]
  );
  return (
    <RouteProvider value={route}>
      <Navbar />
      <main id="top" className="pt-[72px]">
        <UseCasePage />
        <Page view={route.view} />
      </main>
      <Footer />
    </RouteProvider>
  );
}

function Page({ view }: { view: View }) {
  switch (view.kind) {
    case 'services':
      return <ServicesPage />;
    case 'service':
      return <ServicePage key={view.id} id={view.id} />;
    case 'engine':
      return <EnginePage />;
    case 'contact':
      return <ContactPage />;
    case 'careers':
      return <CareersPage />;
    case 'blog':
      return <BlogPage />;
    case 'post':
      return <PostPage key={view.slug} slug={view.slug} />;
    case 'use-cases':
      return <UseCasesIndex />;
    case 'faq':
      return <FaqPage />;
    case 'glossary':
      return <GlossaryPage />;
    case 'not-found':
      return <NotFoundPage />;
    case 'use-case':
      // A use case's own page: the index behind it, with the use case open over it (UseCasePage). The overlay
      // carries the page's h1, so the index heading drops to h2.
      return <UseCasesIndex behindOverlay />;
    default:
      return <HomePage />;
  }
}

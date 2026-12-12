import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import CapabilityBand from './components/CapabilityBand';
import Statement from './components/Statement';
import Industries from './components/Industries';
import LiveAccounts from './components/LiveAccounts';
import WhatYouGet from './components/WhatYouGet';
import UseCases from './components/usecases/UseCases';
import About from './components/About';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import UseCasePage from './components/usecases/UseCasePage';
import ServicesPage from './components/services/ServicesPage';
import ServicePage from './components/services/ServicePage';
import EnginePage from './components/services/EnginePage';
import ContactPage from './components/contact/ContactPage';
import CareersPage from './components/careers/CareersPage';
import { BlogPage, PostPage } from './components/blog/BlogPages';
import { useOldBookingLinks } from './components/contact/legacyLinks';
import { RouteProvider, storyIdFromPath, viewFor, type View } from './route';

/**
 * The whole site. `path` is given when the page is rendered to HTML at build time; in the browser it comes from
 * the address bar, so both render the same page and React can take over the prerendered HTML.
 */
export default function App({ path }: { path?: string }) {
  const [current, setCurrent] = useState(() => path ?? window.location.pathname);
  useOldBookingLinks();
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
      <MotionConfig reducedMotion="user">
        <Navbar />
        <main className="pt-20">
          <Page view={route.view} />
        </main>
        <Footer />
        <UseCasePage />
      </MotionConfig>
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
    default:
      // The home page; a use case's own page shows it too, with the use case open over it.
      return (
        <>
          <Hero />
          <CapabilityBand />
          <Services />
          <Statement />
          <Industries />
          <LiveAccounts />
          <WhatYouGet />
          <UseCases />
          <About />
          <FAQ />
          <FinalCTA />
        </>
      );
  }
}

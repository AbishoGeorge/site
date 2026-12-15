import type { ComponentType } from 'react';
import { faqsForService } from '../../content/faqs';
import { serviceById, serviceDetails, type ServiceId } from '../../content/services';
import FAQ from '../FAQ';
import FinalCTA from '../FinalCTA';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { FactsStrip, ServiceHero, WorksWellWith } from './ServiceParts';
import AccountMapPage from './pages/AccountMapPage';
import MarketEntryPage from './pages/MarketEntryPage';
import ExecutiveContentPage from './pages/ExecutiveContentPage';
import BrandSocialPage from './pages/BrandSocialPage';
import CustomEngagementPage from './pages/CustomEngagementPage';
import WebsiteSearchPage from './pages/WebsiteSearchPage';

/** Each service's deck content, between the facts strip and "Works well with". */
const bodies: Record<ServiceId, ComponentType> = {
  'account-map': AccountMapPage,
  'market-entry-program': MarketEntryPage,
  'executive-company-content': ExecutiveContentPage,
  'brand-social-presence': BrandSocialPage,
  'website-search-optimisation': WebsiteSearchPage,
  'custom-engagement': CustomEngagementPage,
};

/**
 * A service's own page at /services/<id>/ (spec section 9, service page template): hero (paper halo), the ink facts
 * strip, the service's deck content, "Works well with" (sand) and the FinalCTA (paper).
 */
export default function ServicePage({ id }: { id: string }) {
  const service = serviceById(id);
  if (!service) return null;
  const Body = bodies[service.id];
  return (
    <>
      <ServiceHero service={service} />
      <FactsStrip service={service} />
      <Body />
      <ServiceFAQ id={service.id} />
      <WorksWellWith ids={serviceDetails[service.id].related} />
      <FinalCTA />
    </>
  );
}

/**
 * The surface each service body ends on. The FAQ band follows it and must not repeat it (no two identical surfaces
 * side by side), and "Pairs well with" after the FAQ is sand.
 */
const bodyEnds: Record<ServiceId, 'paper' | 'sand' | 'ink-glow'> = {
  'account-map': 'sand',
  'market-entry-program': 'paper',
  'executive-company-content': 'paper',
  'brand-social-presence': 'paper',
  'website-search-optimisation': 'ink-glow',
  'custom-engagement': 'ink-glow',
};

/** The questions about one service (content/faqs.ts, `service`), when it has any. Also its FAQPage data in seo.ts. */
function ServiceFAQ({ id }: { id: ServiceId }) {
  const items = faqsForService(id);
  if (!items.length) return null;
  return (
    <Section id="faq" surface={bodyEnds[id] === 'ink-glow' ? 'paper' : 'white'} size="compact" labelledBy="service-faq-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <SectionHeading
          id="service-faq-title"
          title="Questions about"
          emphasis="this service."
          className="lg:col-span-4 lg:!block"
        />
        <Reveal index={1} className="lg:col-span-8">
          <FAQ items={items} />
        </Reveal>
      </div>
    </Section>
  );
}

import type { ComponentType } from 'react';
import { serviceById, serviceDetails, type ServiceId } from '../../content/services';
import FinalCTA from '../FinalCTA';
import { FactsStrip, ServiceHero, WorksWellWith } from './ServiceParts';
import AccountMapPage from './pages/AccountMapPage';
import MarketEntryPage from './pages/MarketEntryPage';
import ExecutiveContentPage from './pages/ExecutiveContentPage';
import BrandSocialPage from './pages/BrandSocialPage';
import CustomEngagementPage from './pages/CustomEngagementPage';

/** Each service's deck content, between the facts strip and "Works well with". */
const bodies: Record<ServiceId, ComponentType> = {
  'account-map': AccountMapPage,
  'market-entry-program': MarketEntryPage,
  'executive-company-content': ExecutiveContentPage,
  'brand-social-presence': BrandSocialPage,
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
      <WorksWellWith ids={serviceDetails[service.id].related} />
      <FinalCTA />
    </>
  );
}

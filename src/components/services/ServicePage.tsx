import type { ComponentType } from 'react';
import { serviceById, type ServiceId, type ServiceLine } from '../../content/services';
import { OtherServices, ServiceCTA } from './ServiceParts';
import AccountMapPage from './pages/AccountMapPage';
import MarketEntryPage from './pages/MarketEntryPage';
import ExecutiveContentPage from './pages/ExecutiveContentPage';
import BrandSocialPage from './pages/BrandSocialPage';
import CustomEngagementPage from './pages/CustomEngagementPage';

const pages: Record<ServiceId, ComponentType<{ service: ServiceLine }>> = {
  'account-map': AccountMapPage,
  'market-entry-program': MarketEntryPage,
  'executive-company-content': ExecutiveContentPage,
  'brand-social-presence': BrandSocialPage,
  'custom-engagement': CustomEngagementPage,
};

// Closing words for services where the default would read oddly.
const closing: Partial<Record<ServiceId, { title: string; text: string }>> = {
  'custom-engagement': {
    title: 'Tell us what you need.',
    text: 'Book a free 30-minute discovery call. If it is within our expertise, you will have a written scope and a fixed quote within 3 working days.',
  },
  'market-entry-program': {
    title: 'Planning your next market?',
    text: 'Tell us where you want to go. We will show you what the program covers for that region or segment, and when you could have it.',
  },
};

/** A service's own page at /services/<id>/: its bespoke sections, the other services and a closing call to action. */
export default function ServicePage({ id }: { id: string }) {
  const service = serviceById(id);
  if (!service) return null;
  const Page = pages[service.id];
  return (
    <>
      <Page service={service} />
      <OtherServices current={service.id} />
      <ServiceCTA service={service} {...closing[service.id]} />
    </>
  );
}

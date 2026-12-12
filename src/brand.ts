import { CONTACT_PATH, contactPathFor } from './content/contact';

// Placeholder brand details. Replace these before launch; every page reads from here.
export const brand = {
  name: 'Databery',
  /** The name with its trademark sign, for every place a person reads it. Structured data keeps the plain name. */
  tm: 'Databery™',
  /** The live address, no trailing slash. Canonical links, the sitemap and llms.txt are built from it. */
  siteUrl: 'https://databery.com',
  tagline: 'Insights · Intelligence · Impact',
  email: 'abisho@databery.com',
  linkedin: 'https://www.linkedin.com/company/databery/',
  /**
   * Calendar or booking link for every "Book a demo" button, e.g. a Calendly URL.
   * Leave empty to use the contact page at /contact/ instead.
   */
  demoUrl: '',
  year: 2026,
};

/** Where every "Book a demo" button points: the booking link if set, otherwise the contact page. */
export const demoHref = brand.demoUrl || CONTACT_PATH;

/**
 * "Book a call" for one service: the booking link if set, otherwise the contact page with that service already
 * selected in the form.
 */
export const bookServiceHref = (serviceId: string) => brand.demoUrl || contactPathFor(serviceId);

/** External booking links open in a new tab. */
export const demoLinkProps = /^https?:\/\//.test(brand.demoUrl) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

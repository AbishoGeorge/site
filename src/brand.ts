import { CONTACT_PATH, contactPathFor } from './content/contact';

// Brand details. Every page reads from here.
export const brand = {
  name: 'Databery',
  /** The name with its trademark sign, for every place a person reads it. Structured data keeps the plain name. */
  tm: 'Databery™',
  /** The live address, no trailing slash. Canonical links, the sitemap and llms.txt are built from it. */
  siteUrl: 'https://databery.com',
  /** The deck descriptor (slide 1). */
  tagline: 'Market intelligence and brand content',
  /** The deck positioning line (slide 1). */
  positioning: 'Know who to reach. Know what to say.',
  location: 'Bengaluru, India',
  email: 'abisho@databery.com',
  linkedin: 'https://www.linkedin.com/company/databery/',
  /**
   * Calendar or booking link for every booking button, e.g. a Calendly URL.
   * Leave empty to use the contact page at /contact/ instead.
   */
  demoUrl: '',
  year: 2026,
};

/**
 * The only call-to-action labels on the site (spec section 0). The older demo and discovery call labels are retired.
 * Use `cta.long` wherever there is room and `cta.short` in the navbar and other tight spots.
 */
export const cta = {
  long: 'Book a free 30-minute call',
  short: 'Book a free call',
} as const;

/** Where every booking button points: the booking link if set, otherwise the contact page. */
export const demoHref = brand.demoUrl || CONTACT_PATH;

/**
 * "Book a call" for one service: the booking link if set, otherwise the contact page with that service already
 * selected in the form.
 */
export const bookServiceHref = (serviceId: string) => brand.demoUrl || contactPathFor(serviceId);

/** External booking links open in a new tab. */
export const demoLinkProps = /^https?:\/\//.test(brand.demoUrl) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

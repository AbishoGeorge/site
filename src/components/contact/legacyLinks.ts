import { useEffect } from 'react';
import { CONTACT_PATH, contactPathFor } from '../../content/contact';

/** The booking form used to open over the page at #book-demo, or #book-demo-<service id>. */
const OLD_BOOKING_HASH = /^#book-demo(?:-([a-z-]+))?$/;

/**
 * Old links to the booking form, shared before the contact page existed, now land on the contact page, with the
 * service selected if the link named one.
 */
export function useOldBookingLinks() {
  useEffect(() => {
    const check = () => {
      const m = OLD_BOOKING_HASH.exec(window.location.hash);
      if (m) window.location.replace(m[1] ? contactPathFor(m[1]) : CONTACT_PATH);
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);
}

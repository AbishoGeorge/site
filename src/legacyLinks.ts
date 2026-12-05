import { useEffect } from 'react';

/**
 * Links shared before the site became one page, for the booking form (#book-demo, #book-demo-<service>) and the
 * top accounts preview (#top-accounts). Both are now the contact section. Old page addresses such as /contact/ and
 * /services/<id>/ are redirected to this page by public/_redirects.
 */
const OLD_CONTACT_HASH = /^#(?:book-demo(?:-[a-z-]+)?|top-accounts)$/;

export function useOldLinks() {
  useEffect(() => {
    const check = () => {
      if (OLD_CONTACT_HASH.test(window.location.hash)) window.location.replace('#contact');
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);
}

import { ArrowRight } from 'lucide-react';
import { BLOG_PATH, BLOG_VISIBLE } from '../content/blog';
import { CONTACT_PATH } from '../content/contact';
import { ENGINE_PATH } from '../content/engine';
import { SERVICES_PATH } from '../content/services';
import { USE_CASES_PATH } from '../route';
import { Container, SectionHeading } from './ui';

/** Where someone who followed a dead link most likely wanted to go. */
const destinations = [
  { href: '/', label: 'Home page' },
  { href: SERVICES_PATH, label: 'Our services' },
  { href: ENGINE_PATH, label: 'How each service works' },
  { href: USE_CASES_PATH, label: 'Example buying signals by industry' },
  ...(BLOG_VISIBLE ? [{ href: BLOG_PATH, label: 'Blog' }] : []),
  { href: CONTACT_PATH, label: 'Contact us' },
];

/**
 * The page for any address the site does not have. The build writes it to dist/404.html, and Cloudflare serves it
 * with a 404 status (wrangler.jsonc not_found_handling "404-page"), so a mistyped or retired link still lands
 * somewhere useful instead of on a blank error.
 */
export default function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-title" className="bg-paper-halo pb-20 pt-12 md:pb-24 lg:pb-28 lg:pt-20">
      <Container>
        <SectionHeading
          id="not-found-title"
          as="h1"
          reveal={false}
          title="We couldn’t find"
          emphasis="that page."
          support="The link may be old, or the address may have a typo. These pages are a good place to start."
        />
        <ul className="grid max-w-2xl gap-3 sm:grid-cols-2">
          {destinations.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4 font-semibold text-ink transition-colors hover:border-berry-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                {d.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-berry-700 transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

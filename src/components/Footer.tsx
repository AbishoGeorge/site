import { Linkedin, Mail } from 'lucide-react';
import { brand, cta, demoHref, demoLinkProps } from '../brand';
import { CONTACT_PATH } from '../content/contact';
import { ENGINE_PATH } from '../content/engine';
import { BLOG_PATH, BLOG_VISIBLE } from '../content/blog';
import { CAREERS_PATH } from '../content/careers';
import { servicePath, servicesInGroup } from '../content/services';
import { GLOSSARY_PATH } from '../content/glossary';
import { FAQ_PATH, USE_CASES_PATH } from '../route';
import Logo from './Logo';
import { Button } from './ui/Button';
import Container from './ui/Container';

// Links are 44 px tall on touch screens (below lg), with no gap between them, so every tap target is big enough;
// from lg up they return to text height with a 12 px gap.
const linkClass =
  'inline-flex min-h-11 items-center rounded-sm text-mist transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-300 lg:min-h-0';
const listClass = 'mt-2 text-small lg:mt-4 lg:space-y-3';

type LinkGroup = { title: string; links: { href: string; label: string }[] };

const groupLinks = (group: Parameters<typeof servicesInGroup>[0]): LinkGroup => ({
  title: group,
  links: servicesInGroup(group).map((s) => ({ href: servicePath(s.id), label: s.name })),
});

/**
 * The site footer (spec section 9): ink-950, light logo, the deck positioning line and four link columns. The
 * deck's three service groups all appear: "Plan a custom project" sits under "Find buyers" in the first column.
 * Column titles are labels, not headings: they would otherwise add the same five headings to every page's outline.
 * Each link column is a <nav> named after its title, so screen readers can still jump between them.
 */
export default function Footer() {
  const columns: LinkGroup[][] = [
    [groupLinks('Find buyers'), groupLinks('Plan a custom project')],
    [groupLinks('Build your brand')],
    [
      {
        title: 'Company',
        links: [
          { href: ENGINE_PATH, label: 'How it works' },
          { href: CAREERS_PATH, label: 'Careers' },
          ...(BLOG_VISIBLE ? [{ href: BLOG_PATH, label: 'Blog' }] : []),
          { href: USE_CASES_PATH, label: 'Use cases' },
          { href: FAQ_PATH, label: 'FAQ' },
          { href: GLOSSARY_PATH, label: 'Glossary' },
          { href: CONTACT_PATH, label: 'Contact' },
        ],
      },
    ],
  ];

  return (
    <footer className="bg-ink-950 text-mist">
      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Logo variant="light" />
          <p className="mt-6 max-w-[18ch] font-display text-2xl font-bold leading-tight text-white">{brand.positioning}</p>
          <p className="mt-4 max-w-[36ch] text-small text-mist">
            Market intelligence and brand content for B2B companies in India. Based in Bengaluru.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
          {columns.map((groups) => (
            <div key={groups[0].title} className="space-y-8">
              {groups.map((c) => (
                <nav key={c.title} aria-label={c.title}>
                  <p className="text-balance font-sans text-small font-semibold text-white">{c.title}</p>
                  <ul className={listClass}>
                    {c.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className={linkClass}>
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          ))}
          <div>
            <p className="text-balance font-sans text-small font-semibold text-white">Get in touch</p>
            <ul className={listClass}>
              <li>
                <a href={`mailto:${brand.email}`} className={`gap-2 ${linkClass}`}>
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  {brand.email}
                </a>
              </li>
              <li>
                <a
                  href={brand.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`gap-2 ${linkClass}`}
                >
                  <Linkedin aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  LinkedIn
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Button href={demoHref} {...demoLinkProps} size="sm" tone="dark">
                {cta.short}
              </Button>
            </div>
          </div>
        </div>
      </Container>
      <div className="border-t border-line-ink">
        <Container className="py-6 text-[13px] text-mist-dim">
          © {brand.year} {brand.tm} · {brand.location}
        </Container>
      </div>
    </footer>
  );
}

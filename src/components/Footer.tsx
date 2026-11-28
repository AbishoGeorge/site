import { ArrowUp, ArrowUpRight, Linkedin } from 'lucide-react';
import { brand, demoHref, demoLinkProps } from '../brand';
import { CONTACT_PATH } from '../content/contact';
import { ENGINE_PATH } from '../content/engine';
import { SERVICES_PATH, servicePath, services } from '../content/services';
import { useHomeLink, useRoute } from '../route';
import { TOP_ACCOUNTS_HASH } from './accounts/AccountsFlow';
import Logo from './Logo';

export default function Footer() {
  const home = useHomeLink();
  const onHome = useRoute().view.kind === 'home';
  const columns = [
    {
      title: 'Services',
      links: [
        ...services.map((s) => ({ href: servicePath(s.id), label: s.shortName })),
        { href: SERVICES_PATH, label: 'Compare services' },
      ],
    },
    {
      title: 'Explore',
      links: [
        { href: onHome ? '#top' : '/', label: 'Home' },
        { href: ENGINE_PATH, label: 'How it works' },
        { href: home('use-cases'), label: 'Use cases' },
        { href: home('about'), label: 'About' },
        { href: home('faq'), label: 'FAQ' },
        { href: CONTACT_PATH, label: 'Contact' },
        { href: `#${TOP_ACCOUNTS_HASH}`, label: 'See my top accounts' },
      ],
    },
  ];
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:px-8">
        <div className="text-white">
          <Logo tone="dark" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-300">{brand.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Account intelligence for B2B teams worldwide: the accounts that are ready to buy, the evidence behind them
            and the right people to contact.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold text-white">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-sm font-semibold text-white">Get in touch</h3>
          <a href={`mailto:${brand.email}`} className="mt-4 block text-sm transition-colors hover:text-white">
            {brand.email}
          </a>
          <a
            href={brand.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-fit items-center gap-2 text-sm transition-colors hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[#0a66c2]">
              <Linkedin className="h-4 w-4" />
            </span>
            Follow us on LinkedIn
          </a>
          <a
            href={demoHref}
            {...demoLinkProps}
            className="group mt-5 flex w-fit items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 text-sm font-semibold text-slate-900 transition-transform hover:-translate-y-0.5"
          >
            Book a demo
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>
            © {brand.year} {brand.tm}. All rights reserved.
          </span>
          <a href="#" className="group flex items-center gap-1.5 transition-colors hover:text-white">
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

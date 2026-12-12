import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { brand, demoHref, demoLinkProps } from '../brand';
import { ENGINE_PATH } from '../content/engine';
import { SERVICES_PATH, servicePath, services } from '../content/services';
import { useHomeLink, useRoute, type View } from '../route';
import { TOP_ACCOUNTS_HASH } from './accounts/AccountsFlow';
import { serviceStyle } from './services/serviceStyle';
import Logo from './Logo';

type LinkId = 'home' | 'services' | 'engine' | 'use-cases' | 'faq';

// On the home page, which link each section belongs to. The sections that explain the services count as Services;
// About and the closing call to action highlight nothing.
const sectionLink: Record<string, LinkId> = {
  top: 'home',
  services: 'services',
  industries: 'services',
  'live-accounts': 'services',
  'what-you-get': 'services',
  'use-cases': 'use-cases',
  faq: 'faq',
};

/** On every other page, the link for the page itself. */
const pageLink = (view: View): LinkId | undefined =>
  view.kind === 'services' || view.kind === 'service' ? 'services' : view.kind === 'engine' ? 'engine' : undefined;

export default function Navbar() {
  const { view } = useRoute();
  const home = useHomeLink();
  const onHome = view.kind === 'home';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<LinkId | undefined>('home');
  const current = onHome ? section : pageLink(view);

  const links: { id: LinkId; href: string; label: string }[] = [
    { id: 'home', href: onHome ? '#top' : '/', label: 'Home' },
    { id: 'services', href: SERVICES_PATH, label: 'Services' },
    { id: 'engine', href: ENGINE_PATH, label: 'How it works' },
    { id: 'use-cases', href: home('use-cases'), label: 'Use cases' },
    { id: 'faq', href: home('faq'), label: 'FAQ' },
  ];

  // On the home page, highlight the link for the section in the middle of the screen.
  useEffect(() => {
    if (!onHome) return;
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(sectionLink[e.target.id]);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = (id: LinkId) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-indigo-50 hover:text-slate-900 ${
      current === id ? 'bg-indigo-50 text-slate-900' : 'text-slate-600'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Main"
        className={`relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full pl-4 pr-2 ring-1 transition-all duration-300 sm:pl-5 ${
          scrolled || open
            ? 'bg-white/80 shadow-lg shadow-indigo-900/5 ring-indigo-100 backdrop-blur-xl'
            : 'bg-white/60 ring-white/80 backdrop-blur-md'
        }`}
      >
        <a href={onHome ? '#top' : '/'} className="text-slate-900" aria-label={`${brand.name} home`}>
          <Logo animated />
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) =>
            l.id === 'services' ? (
              <ServicesMenu key={l.id} className={linkClass(l.id)} />
            ) : (
              <a
                key={l.id}
                href={l.href}
                aria-current={current === l.id ? (onHome ? 'location' : 'page') : undefined}
                className={linkClass(l.id)}
              >
                {l.label}
              </a>
            )
          )}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={`#${TOP_ACCOUNTS_HASH}`}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-indigo-200 transition-colors hover:bg-indigo-50 hover:ring-indigo-300"
          >
            <Search className="h-4 w-4 text-indigo-600" />
            See my top accounts
          </a>
          <a
            href={demoHref}
            {...demoLinkProps}
            className="group inline-flex items-center gap-2 rounded-full bg-slate-900 py-2 pl-4 pr-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Book a demo
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-full p-2.5 hover:bg-indigo-50 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-h-[calc(100svh-90px)] max-w-6xl overflow-y-auto overscroll-contain rounded-3xl bg-white/95 p-3 shadow-xl shadow-indigo-900/10 ring-1 ring-indigo-100 backdrop-blur-xl lg:hidden"
          >
            {links.map((l) => (
              <div key={l.id}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={current === l.id ? (onHome ? 'location' : 'page') : undefined}
                  className={`block rounded-2xl px-4 py-2.5 text-sm font-medium hover:bg-indigo-50 ${
                    current === l.id ? 'text-slate-900' : 'text-slate-700'
                  }`}
                >
                  {l.id === 'services' ? 'All services' : l.label}
                </a>
                {/* Phones: every service is listed under Services, so it's one tap away. */}
                {l.id === 'services' && (
                  <ul className="mb-1 ml-4 border-l border-indigo-100 pl-2">
                    {services.map((s) => (
                      <li key={s.id}>
                        <a
                          href={servicePath(s.id)}
                          onClick={() => setOpen(false)}
                          className="block rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-indigo-50 hover:text-slate-900"
                        >
                          {s.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <a
                href={`#${TOP_ACCOUNTS_HASH}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-800 ring-1 ring-indigo-200"
              >
                <Search className="h-4 w-4 text-indigo-600" />
                See my top accounts
              </a>
              <a
                href={demoHref}
                {...demoLinkProps}
                onClick={() => setOpen(false)}
                className="block rounded-full bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Book a demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * Services in the desktop navbar: a button that opens a panel listing every service with one line each. Opens on
 * hover or click, and closes on Escape, a click elsewhere, or moving away.
 */
function ServicesMenu({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('button')?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // A short delay, so moving the pointer from the button down to the panel doesn't close it.
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      ref={ref}
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen(!open)}
        className={`${className} flex items-center gap-1`}
      >
        Services
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          // Centered under the navbar. The outer box does the positioning, since the animation sets its own transform.
          <div className="absolute left-1/2 top-full w-[min(720px,calc(100vw-2rem))] -translate-x-1/2 pt-3">
            <motion.div
              id="services-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-1 rounded-3xl bg-white p-2 shadow-2xl shadow-indigo-900/15 ring-1 ring-indigo-100"
            >
              <ul className="grid grid-cols-2 gap-1">
                {services.map((s) => {
                  const st = serviceStyle[s.id];
                  const Icon = st.icon;
                  // Custom Engagement spans the panel, set apart from the four services with a fixed scope.
                  const program = s.id === 'custom-engagement';
                  return (
                    <li key={s.id} className={program ? 'col-span-2' : ''}>
                      <a
                        href={servicePath(s.id)}
                        onClick={() => setOpen(false)}
                        className={`flex items-start gap-3 rounded-2xl p-3 transition-colors ${
                          program ? 'bg-[#0c0a24] text-white hover:bg-[#16133a]' : 'hover:bg-indigo-50/70'
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${st.tile}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-x-2 font-semibold">
                            {s.name}
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                program ? 'bg-white/10 text-violet-200' : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {s.group}
                            </span>
                          </span>
                          <span className={`mt-0.5 block text-sm leading-snug ${program ? 'text-slate-300' : 'text-slate-500'}`}>
                            {s.tagline}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm">
                <a href={SERVICES_PATH} onClick={() => setOpen(false)} className="group flex items-center gap-1.5 font-semibold text-slate-900">
                  All services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a href={ENGINE_PATH} onClick={() => setOpen(false)} className="text-slate-600 hover:text-slate-900">
                  How we find buying signals
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

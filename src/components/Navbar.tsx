import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { brand, demoHref, demoLinkProps } from '../brand';
import { serviceGroups, services } from '../content/services';
import { useRoute } from '../route';
import { TOP_ACCOUNTS_HASH } from './accounts/AccountsFlow';
import { pathToService } from './services/links';
import { serviceStyle } from './services/serviceStyle';
import Logo from './Logo';

// Links point at the home page's sections with "/#...", so they work from a service page too. On the home page the
// browser just scrolls.
const links = [
  { href: '/#top', label: 'Home' },
  { href: '/#services', label: 'Services', menu: true },
  { href: '/#use-cases', label: 'Use cases' },
  { href: '/#about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
];

// Which link each section of the home page belongs to. The sections that show an Account Map in action count as
// Services; the closing call to action highlights nothing.
const sectionLink: Record<string, string> = {
  top: '/#top',
  services: '/#services',
  industries: '/#services',
  'live-accounts': '/#services',
  'what-you-get': '/#services',
  'use-cases': '/#use-cases',
  about: '/#about',
  faq: '/#faq',
};
const linkFor = (sectionId: string) => sectionLink[sectionId] ?? '';

export default function Navbar() {
  const route = useRoute();
  const onServicePage = !!route.service;
  const [open, setOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(onServicePage);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState(onServicePage ? '/#services' : '/#top');

  // Highlight the link for the section in the middle of the screen (home page only).
  useEffect(() => {
    if (onServicePage) {
      setCurrent('/#services');
      return;
    }
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(linkFor(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onServicePage]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full pl-4 pr-2 ring-1 transition-all duration-300 sm:pl-5 ${
          scrolled || open
            ? 'bg-white/80 shadow-lg shadow-indigo-900/5 ring-indigo-100 backdrop-blur-xl'
            : 'bg-white/60 ring-white/80 backdrop-blur-md'
        }`}
      >
        <a href="/#top" className="text-slate-900" aria-label={`${brand.name} home`}>
          <Logo animated />
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) =>
            l.menu ? (
              <ServicesMenu key={l.href} active={current === l.href} currentService={route.service} />
            ) : (
              <a
                key={l.href}
                href={l.href}
                aria-current={current === l.href ? 'location' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-indigo-50 hover:text-slate-900 ${
                  current === l.href ? 'bg-indigo-50 text-slate-900' : 'text-slate-600'
                }`}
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
            className="mx-auto mt-2 max-h-[calc(100svh-96px)] max-w-6xl overflow-y-auto rounded-3xl bg-white/95 p-3 shadow-xl shadow-indigo-900/10 ring-1 ring-indigo-100 backdrop-blur-xl lg:hidden"
          >
            {links.map((l) =>
              l.menu ? (
                <div key={l.href}>
                  <button
                    type="button"
                    onClick={() => setMobileServices((v) => !v)}
                    aria-expanded={mobileServices}
                    className="flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-indigo-50"
                  >
                    Services
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${mobileServices ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServices && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pl-2"
                      >
                        {services.map((s) => {
                          const st = serviceStyle[s.id];
                          return (
                            <li key={s.id}>
                              <a
                                href={pathToService(s.id)}
                                onClick={() => setOpen(false)}
                                aria-current={route.service === s.id ? 'page' : undefined}
                                className={`flex items-center gap-3 rounded-2xl px-3 py-2 text-sm hover:bg-indigo-50 ${
                                  route.service === s.id ? 'bg-indigo-50 font-semibold text-slate-900' : 'text-slate-700'
                                }`}
                              >
                                <span className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white ${st.tile}`}>
                                  <st.icon className="h-3.5 w-3.5" />
                                </span>
                                {s.name}
                              </a>
                            </li>
                          );
                        })}
                        <li>
                          <a
                            href="/#services"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-indigo-600"
                          >
                            All services overview
                            <ArrowRight className="h-3.5 w-3.5" />
                          </a>
                        </li>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-indigo-50"
                >
                  {l.label}
                </a>
              )
            )}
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

/** "Services" with a menu of every service, grouped. Opens on hover or click, closes on Escape or leaving. */
function ServicesMenu({ active, currentService }: { active: boolean; currentService?: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => !wrap.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-indigo-50 hover:text-slate-900 ${
          active || open ? 'bg-indigo-50 text-slate-900' : 'text-slate-600'
        }`}
      >
        Services
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-40 top-full w-[700px] pt-3"
          >
            <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-30px_rgba(30,27,75,0.35)] ring-1 ring-indigo-100">
              <div className="grid grid-cols-3 gap-1 p-3">
                {serviceGroups.map(({ group }) => (
                  <div key={group} className="p-2">
                    <div className="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{group}</div>
                    <ul className="mt-2 space-y-1">
                      {services
                        .filter((s) => s.group === group)
                        .map((s, i) => {
                          const st = serviceStyle[s.id];
                          const here = currentService === s.id;
                          return (
                            <motion.li
                              key={s.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.04 + i * 0.04 }}
                            >
                              <a
                                href={pathToService(s.id)}
                                aria-current={here ? 'page' : undefined}
                                onClick={() => setOpen(false)}
                                className={`group flex gap-3 rounded-2xl p-2.5 transition-colors hover:bg-slate-50 ${here ? 'bg-slate-50' : ''}`}
                              >
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-300 group-hover:scale-110 ${st.tile}`}
                                >
                                  <st.icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-slate-900">{s.name}</span>
                                  <span className="mt-0.5 block text-xs leading-snug text-slate-500">{s.tagline}</span>
                                </span>
                              </a>
                            </motion.li>
                          );
                        })}
                    </ul>
                  </div>
                ))}
              </div>
              <a
                href="/#services"
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-slate-900"
              >
                Not sure which fits? See all services side by side
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

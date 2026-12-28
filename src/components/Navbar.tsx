import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { BookA, BookOpen, ChevronDown, MessageCircleQuestion, LayoutGrid, Menu, X, type LucideIcon } from 'lucide-react';
import { cta, demoHref, demoLinkProps } from '../brand';
import { ENGINE_PATH } from '../content/engine';
import { BLOG_PATH, BLOG_VISIBLE } from '../content/blog';
import { CAREERS_PATH } from '../content/careers';
import { GLOSSARY_PATH } from '../content/glossary';
import { groupImage } from '../content/images';
import { SERVICES_PATH, serviceGroups, servicePath, servicesInGroup } from '../content/services';
import { FAQ_PATH, USE_CASES_PATH, useRoute, type View } from '../route';
import Logo from './Logo';
import { Button, TextLink } from './ui/Button';
import Container from './ui/Container';
import IconTile from './ui/IconTile';
import PaperArt from './ui/PaperArt';

/*
 * The site navbar (spec section 9): fixed, a constant 72 px tall, solid ink-950 (no backdrop blur, no canvas), with
 * only box-shadow transitioning once the page scrolls. Services and Resources open dropdown panels on hover or
 * click (Escape and clicking elsewhere close them); phones get a solid full-screen sheet.
 */

type LinkId = 'home' | 'services' | 'engine' | 'resources' | 'careers';

/** The navbar item for the current page, which gets the marigold underline. */
const pageLink = (view: View): LinkId | undefined => {
  switch (view.kind) {
    case 'home':
      return 'home';
    case 'services':
    case 'service':
      return 'services';
    case 'engine':
      return 'engine';
    case 'blog':
    case 'post':
    case 'use-cases':
    case 'use-case':
    case 'faq':
    case 'glossary':
      return 'resources';
    case 'careers':
      return 'careers';
    default:
      return undefined;
  }
};

const resources: { href: string; label: string; text: string; icon: LucideIcon }[] = [
  ...(BLOG_VISIBLE ? [{ href: BLOG_PATH, label: 'Blog', text: 'Notes on buyers, timing and voice.', icon: BookOpen }] : []),
  { href: USE_CASES_PATH, label: 'Use cases', text: 'Example buying signals by industry.', icon: LayoutGrid },
  { href: FAQ_PATH, label: 'FAQ', text: 'What we do and how a project starts.', icon: MessageCircleQuestion },
  { href: GLOSSARY_PATH, label: 'Glossary', text: 'B2B sales terms in plain words.', icon: BookA },
];

const linkBase =
  'relative inline-flex h-[72px] items-center gap-1 px-3 text-[15px] font-medium transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-berry-300';

/** The 2 px marigold underline under the active item. */
const Underline = ({ on }: { on: boolean }) =>
  on ? <span aria-hidden="true" className="absolute inset-x-3 bottom-[18px] h-0.5 rounded-full bg-marigold-400" /> : null;

export default function Navbar() {
  const { view } = useRoute();
  const onHome = view.kind === 'home';
  const current = pageLink(view);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The phone sheet: lock page scroll behind it, move focus to its first link and make the page behind it inert (so
  // Tab stays in the header and the sheet), close on Escape and when the screen grows to desktop.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    const header = menuButton.current?.closest('header');
    const behind = header?.parentElement
      ? Array.from(header.parentElement.children).filter((el) => el !== header && !el.hasAttribute('inert'))
      : [];
    behind.forEach((el) => el.setAttribute('inert', ''));
    document.querySelector<HTMLElement>('#mobile-menu a')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      html.style.overflow = prev;
      behind.forEach((el) => el.removeAttribute('inert'));
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const linkClass = (id: LinkId) => `${linkBase} ${current === id ? 'text-white' : 'text-mist'}`;
  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[72px] bg-ink-950 transition-shadow duration-200 ${
        scrolled || open ? 'shadow-[0_1px_0_#2A3060]' : ''
      }`}
    >
      <Container as="nav" className="flex h-full items-center justify-between gap-6">
        <a
          href={onHome ? '#top' : '/'}
          className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
        >
          <Logo variant="light" className="text-[17px]" />
          <span className="sr-only"> home</span>
        </a>

        <ul className="hidden items-center lg:flex" aria-label="Main">
          <li>
            <a href={onHome ? '#top' : '/'} className={linkClass('home')} aria-current={onHome ? 'page' : undefined}>
              Home
              <Underline on={onHome} />
            </a>
          </li>
          <li>
            <Dropdown label="Services" className={linkClass('services')} active={current === 'services'} panelClass="w-[min(880px,calc(100vw-2rem))]">
              {(closeMenu) => <ServicesPanel onNavigate={closeMenu} />}
            </Dropdown>
          </li>
          <li>
            <a href={ENGINE_PATH} className={linkClass('engine')} aria-current={current === 'engine' ? 'page' : undefined}>
              How it works
              <Underline on={current === 'engine'} />
            </a>
          </li>
          <li>
            <Dropdown label="Resources" className={linkClass('resources')} active={current === 'resources'} panelClass="w-[min(420px,calc(100vw-2rem))]">
              {(closeMenu) => (
                <ul className="space-y-1">
                  {resources.map((r) => (
                    <li key={r.href}>
                      <a
                        href={r.href}
                        onClick={closeMenu}
                        className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-300"
                      >
                        <IconTile icon={r.icon} tone="dark" />
                        <span>
                          <span className="block font-semibold text-white">{r.label}</span>
                          <span className="mt-0.5 block text-sm text-mist">{r.text}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Dropdown>
          </li>
          <li>
            <a href={CAREERS_PATH} className={linkClass('careers')} aria-current={current === 'careers' ? 'page' : undefined}>
              Careers
              <Underline on={current === 'careers'} />
            </a>
          </li>
        </ul>

        <div className="hidden lg:block">
          <Button href={demoHref} {...demoLinkProps} size="sm" tone="dark">
            {cta.short}
          </Button>
        </div>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen(!open)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-300 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls={open ? 'mobile-menu' : undefined}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto overscroll-contain bg-ink-950 lg:hidden"
        >
          <Container className="pb-10 pt-4">
            <nav aria-label="Mobile">
              <a href={onHome ? '#top' : '/'} onClick={close} className="block py-3 font-display text-2xl font-bold text-white">
                Home
              </a>
              <a href={SERVICES_PATH} onClick={close} className="block border-t border-line-ink py-3 font-display text-2xl font-bold text-white">
                Services
              </a>
              <div className="space-y-5 border-l border-line-ink pb-4 pl-4">
                {serviceGroups.map((g) => (
                  <div key={g.group}>
                    <p className="flex items-center gap-2.5 text-sm font-semibold text-berry-300">
                      <PaperArt image={groupImage[g.group].sm} size={32} />
                      {g.group}
                    </p>
                    <ul className="mt-1">
                      {servicesInGroup(g.group).map((s) => (
                        <li key={s.id}>
                          <a href={servicePath(s.id)} onClick={close} className="block py-2 text-base text-mist hover:text-white">
                            {s.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {[
                { href: ENGINE_PATH, label: 'How it works' },
                ...resources.map((r) => ({ href: r.href, label: r.label })),
                { href: CAREERS_PATH, label: 'Careers' },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="block border-t border-line-ink py-3 font-display text-2xl font-bold text-white"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-6">
                <Button href={demoHref} {...demoLinkProps} onClick={close} tone="dark" fullWidth>
                  {cta.long}
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}

/** Services panel: the three deck groups as columns, each with its paper-craft thumbnail and services. */
function ServicesPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {serviceGroups.map((g) => (
          <div key={g.group} className="rounded-2xl p-3">
            <p className="flex items-center gap-3 font-display text-base font-bold text-white">
              <PaperArt image={groupImage[g.group].sm} size={40} />
              {g.group}
            </p>
            <ul className="mt-3 space-y-1">
              {servicesInGroup(g.group).map((s) => (
                <li key={s.id}>
                  <a
                    href={servicePath(s.id)}
                    onClick={onNavigate}
                    className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-300"
                  >
                    <span className="block font-semibold text-white">{s.name}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-mist">{s.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-5 py-3 text-sm">
        <TextLink href={SERVICES_PATH} tone="dark" onClick={onNavigate}>
          Compare all services
        </TextLink>
        <a href={ENGINE_PATH} onClick={onNavigate} className="text-mist hover:text-white">
          How every service works
        </a>
      </div>
    </div>
  );
}

/** How long after a hover-open a click still counts as "open", not "close" (the click that follows the hover). */
const HOVER_CLICK_MS = 500;

/**
 * A navbar button that opens a panel under the navbar.
 *
 * - Mouse: opens on hover (pointerType 'mouse' only, so a touch tap's emulated hover never fires), closes when the
 *   pointer leaves. A click straight after a hover-open keeps it open; a later click toggles it.
 * - Touch and pen: a tap toggles it.
 * - Keyboard: Enter or Space toggles; ArrowDown opens it and focuses the first link; ArrowUp and ArrowDown move
 *   between its links, Home and End jump to the first and last; Escape closes it and returns focus to the button.
 * - Closes on a click elsewhere or when focus leaves it. The panel element is always rendered (hidden when closed),
 *   so aria-controls always resolves; it fades in with opacity and a small translate only.
 */
function Dropdown({
  label,
  className,
  active,
  panelClass,
  children,
}: {
  label: string;
  className: string;
  active: boolean;
  panelClass: string;
  children: (close: () => void) => ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();
  const hoverOpenedAt = useRef(0);
  const focusOnOpen = useRef<'first' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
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

  // ArrowDown on the closed button: focus the first link once the panel is visible.
  useEffect(() => {
    if (open && focusOnOpen.current) {
      focusOnOpen.current = null;
      links()[0]?.focus();
    }
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const links = () => Array.from(panelRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? []);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    if (!open) hoverOpenedAt.current = Date.now();
    setOpen(true);
  };
  // A short delay, so moving the pointer from the button down to the panel doesn't close it.
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  const onClick = () => {
    window.clearTimeout(closeTimer.current);
    // The click that follows a hover-open would otherwise close the panel the hover just opened.
    if (open && Date.now() - hoverOpenedAt.current < HOVER_CLICK_MS) return;
    hoverOpenedAt.current = 0;
    setOpen(!open);
  };

  const onButtonKey = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    if (open) links()[0]?.focus();
    else {
      focusOnOpen.current = 'first';
      hoverOpenedAt.current = 0;
      setOpen(true);
    }
  };

  const onPanelKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = links();
    const i = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === 'ArrowDown') next = i < 0 ? 0 : Math.min(i + 1, items.length - 1);
    else if (e.key === 'ArrowUp') {
      if (i <= 0) {
        e.preventDefault();
        buttonRef.current?.focus();
        return;
      }
      next = i - 1;
    } else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    if (next < 0) return;
    e.preventDefault();
    items[next]?.focus();
  };

  return (
    <div
      ref={ref}
      onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && hide()}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onClick}
        onKeyDown={onButtonKey}
        className={className}
      >
        {label}
        <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
        <Underline on={active} />
      </button>
      <div ref={panelRef} id={id} hidden={!open} onKeyDown={onPanelKey} className={`absolute left-1/2 top-full -translate-x-1/2 ${panelClass}`}>
        <div className="menu-in rounded-3xl bg-ink-900 p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)] ring-1 ring-line-ink">
          {children(() => setOpen(false))}
        </div>
      </div>
    </div>
  );
}

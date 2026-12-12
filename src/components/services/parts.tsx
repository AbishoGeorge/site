import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight, type LucideIcon } from 'lucide-react';
import { demoLinkProps } from '../../brand';

/** Page furniture shared by the services overview and /how-it-works/. */
const ease = [0.22, 1, 0.36, 1] as const;

/** Fades a block in as it scrolls into view, like the rest of the site. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** The site's main button: dark pill with a white arrow disc. `light` is for dark backgrounds. */
export function PrimaryLink({
  href,
  children,
  external,
  light,
}: {
  href: string;
  children: ReactNode;
  /** True for links that may point at the external booking page. */
  external?: boolean;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? demoLinkProps : {})}
      className={`group inline-flex items-center justify-between gap-4 rounded-full py-1.5 pl-6 pr-1.5 font-semibold shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
        light ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'
      }`}
    >
      {children}
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
          light ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
        }`}
      >
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </a>
  );
}

export function SecondaryLink({ href, children, light }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-all hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
        light
          ? 'text-white ring-1 ring-white/30 hover:bg-white/10'
          : 'bg-white/80 text-slate-800 shadow-sm ring-1 ring-indigo-200 hover:bg-white hover:ring-indigo-300'
      }`}
    >
      {children}
    </a>
  );
}

/** "Learn more →" style text link. */
export function MoreLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-slate-950 ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

/**
 * The top of every services page: where you are, what this is, and the main actions. `aside` sits on the right on
 * wide screens and below the text on narrow ones.
 */
export function PageHeader({
  crumbs,
  kicker,
  icon: Icon,
  tile = 'from-indigo-500 to-violet-600',
  title,
  lead,
  children,
  actions,
  aside,
  wideAside,
  below,
}: {
  crumbs: { href?: string; label: string }[];
  kicker: string;
  icon: LucideIcon;
  tile?: string;
  title: string;
  lead: string;
  children?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  /** A wider aside that lines up with the top of the text, for a form. */
  wideAside?: boolean;
  /** More content under the text on wide screens, and under the aside on narrow ones, so a form comes first there. */
  below?: ReactNode;
}) {
  return (
    <section className="px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[color:var(--hero-bg)] ring-1 ring-indigo-200/70">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-[10%] -top-[30%] h-[130%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.8),rgba(255,255,255,0.3)_55%,transparent)]" />
          <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(67,56,202,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_15%_30%,black,transparent_65%)]" />
        </div>
        <div
          className={`mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-10 sm:py-14 lg:gap-14 lg:py-16 xl:px-12 ${
            wideAside ? 'items-start lg:grid-cols-[1fr_1.1fr]' : 'items-center lg:grid-cols-[1.3fr_1fr]'
          } ${below ? 'lg:grid-rows-[auto_1fr]' : ''}`}
        >
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-600">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />}
                    {c.href ? (
                      <a href={c.href} className="rounded hover:text-slate-900 hover:underline">
                        {c.label}
                      </a>
                    ) : (
                      <span aria-current="page" className="font-medium text-slate-900">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/80 py-1 pl-1 pr-3.5 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-white">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-white ${tile}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {kicker}
              </span>
              <h1 className="mt-5 text-[2.3rem] font-bold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-5xl xl:text-6xl">
                {/* Hyphenated words such as "Ready-to-Buy" never break across lines. */}
                {title.split(' ').map((word, i) => (
                  <span key={i}>
                    {i > 0 && ' '}
                    {word.includes('-') ? <span className="whitespace-nowrap">{word}</span> : word}
                  </span>
                ))}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl">{lead}</p>
              {children}
              {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">{actions}</div>}
            </motion.div>
          </div>
          {aside && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className={below ? 'lg:col-start-2 lg:row-span-2 lg:row-start-1' : undefined}
            >
              {aside}
            </motion.div>
          )}
          {below && <div className="lg:col-start-1">{below}</div>}
        </div>
      </div>
    </section>
  );
}

/** A section's heading block. `id` makes the section linkable. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  center,
  light,
}: {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <p className={`text-sm font-semibold uppercase tracking-[0.16em] ${light ? 'text-violet-300' : 'text-indigo-600'}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
          light ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>}
    </div>
  );
}

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}


import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Clock3, Rocket, type LucideIcon } from 'lucide-react';
import { demoLinkProps } from '../../brand';
import { ENGINE_NAME, ENGINE_PATH, engineSteps } from '../../content/engine';
import {
  SERVICES_PATH,
  coreServices,
  flagship,
  servicePath,
  services,
  type ServiceId,
  type ServiceLine,
  type Step,
} from '../../content/services';
import { accentStyle } from '../usecases/industryStyle';
import { serviceIcon, serviceTile } from './serviceIcon';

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

/** Checklist with big, scannable rows. */
export function CheckList({ items, accent = 'text-indigo-600', soft = 'bg-indigo-50' }: { items: string[]; accent?: string; soft?: string }) {
  return (
    <ul className="divide-y divide-slate-200/80 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-4 p-5 sm:px-6">
          <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${soft} ${accent}`}>
            <Check className="h-4 w-4" strokeWidth={3} />
          </span>
          <span className="text-[17px] leading-relaxed text-slate-800">{item}</span>
        </li>
      ))}
    </ul>
  );
}

const stepCols: Record<number, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
  5: 'md:grid-cols-3 lg:grid-cols-5',
};

/** Numbered steps, left to right on wide screens with a line joining them. */
export function StepList({ steps, tile = 'from-indigo-500 to-violet-600', compact }: { steps: Step[]; tile?: string; compact?: boolean }) {
  return (
    <ol className={`relative grid gap-4 ${compact ? 'sm:grid-cols-1' : stepCols[steps.length] ?? 'md:grid-cols-3'}`}>
      {!compact && (
        <span
          aria-hidden="true"
          className="absolute left-[12%] right-[12%] top-[2.1rem] hidden h-px bg-gradient-to-r from-indigo-200 via-violet-200 to-orange-200 lg:block"
        />
      )}
      {steps.map((s, i) => (
        <li
          key={s.title}
          className={`relative rounded-3xl bg-white ring-1 ring-slate-200 ${compact ? 'flex items-start gap-4 p-4' : 'p-6'}`}
        >
          <span
            className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br font-display font-bold text-white shadow-lg shadow-indigo-900/10 ${tile} ${
              compact ? 'h-9 w-9 text-sm' : 'h-11 w-11 text-lg'
            }`}
          >
            {i + 1}
          </span>
          <div className={compact ? '' : 'mt-5'}>
            <h3 className={`font-bold text-slate-900 ${compact ? 'text-base' : 'text-lg'}`}>{s.title}</h3>
            <p className={`mt-1 leading-relaxed text-slate-600 ${compact ? 'text-sm' : ''}`}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Small pill with an icon, e.g. the timeline on a card. */
export function Pill({ icon: Icon = Clock3, children, tone = 'bg-slate-100 text-slate-700' }: { icon?: LucideIcon; children: ReactNode; tone?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
      <Icon className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

/** A service as a card: what it is, who it's for, and a link to its page. `detailed` adds the top deliverables. */
export function ServiceCard({ service, detailed, headingLevel = 'h3' }: { service: ServiceLine; detailed?: boolean; headingLevel?: 'h2' | 'h3' }) {
  const Icon = serviceIcon[service.icon];
  const a = accentStyle[service.accent];
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col rounded-[28px] bg-white p-6 ring-1 ring-slate-200 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(49,46,129,0.35)] sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${serviceTile(service)}`}>
          <Icon className="h-6 w-6" />
        </span>
        {/* Only the detailed card on /services/ shows the timeline; the short cards keep to what each service is. */}
        {detailed && <Pill>{service.timeline}</Pill>}
      </div>
      <p className={`mt-5 text-xs font-semibold uppercase tracking-[0.14em] ${a.text}`}>{service.kicker}</p>
      <Heading className="mt-1 text-xl font-bold text-slate-900 sm:text-[1.4rem]">
        {/* The whole card is the link; the heading carries it for screen readers. */}
        <a href={servicePath(service.id)} className="after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none">
          {service.name}
        </a>
      </Heading>
      <p className="mt-2 leading-relaxed text-slate-600">{detailed ? service.headline : service.teaser}</p>
      {detailed && (
        <>
          <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">For: </span>
            {service.whoFor}
          </p>
          <ul className="mt-5 space-y-2.5">
            {service.includes.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                <Check className={`mt-1 h-4 w-4 shrink-0 ${a.text}`} strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </>
      )}
      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-slate-800 transition-all group-hover:gap-2.5">
        {detailed ? 'See the details' : 'Learn more'}
        <ArrowRight className="h-4 w-4" />
      </span>
    </article>
  );
}

/**
 * The flagship program as a wide dark card: what it is on the left, its four phases on the right. Used on the home
 * page and the services overview, which adds the program options with `plans`.
 */
export function FlagshipCard({ plans, headingLevel = 'h3' }: { plans?: boolean; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <article className="relative isolate overflow-hidden rounded-[32px] bg-[#0c0a24] p-6 text-white shadow-[0_40px_100px_-50px_rgba(49,46,129,0.9)] sm:p-10 lg:p-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-40 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.45),transparent)]" />
        <div className="absolute -bottom-48 right-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.2),transparent)]" />
      </div>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div className="flex flex-col">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3.5 text-sm font-semibold text-white ring-1 ring-white/15">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-orange-400">
              <Rocket className="h-4 w-4" />
            </span>
            {flagship.kicker}
          </span>
          <Heading className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{flagship.name}</Heading>
          <p className="mt-3 bg-gradient-to-r from-indigo-200 via-violet-200 to-orange-200 bg-clip-text text-xl font-semibold leading-snug text-transparent sm:text-2xl">
            {flagship.headline}
          </p>
          <p className="mt-4 leading-relaxed text-slate-300">{flagship.summary}</p>
          <p className="mt-5 rounded-2xl bg-white/5 px-4 py-3 text-sm leading-relaxed text-slate-300 ring-1 ring-white/10">
            <span className="font-semibold text-white">For: </span>
            {flagship.whoFor}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-auto lg:pt-8">
            <PrimaryLink href={servicePath(flagship.id)} light>
              Explore the program
            </PrimaryLink>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <PhaseTimeline dark />
          {plans && <PlanTable dark />}
        </div>
      </div>
    </article>
  );
}

/** The program's four phases, top to bottom on a rail. */
export function PhaseTimeline({ dark }: { dark?: boolean }) {
  const phases = flagship.phases ?? [];
  return (
    <ol className="relative space-y-3">
      <span
        aria-hidden="true"
        className={`absolute bottom-8 left-[1.75rem] top-8 w-px ${dark ? 'bg-gradient-to-b from-indigo-400/60 via-violet-400/60 to-orange-400/60' : 'bg-gradient-to-b from-indigo-200 via-violet-200 to-orange-200'}`}
      />
      {phases.map((p, i) => (
        <li
          key={p.name}
          className={`relative flex items-start gap-4 rounded-2xl p-3 pr-4 ${dark ? 'bg-white/[0.06] ring-1 ring-white/10' : 'bg-white ring-1 ring-slate-200'}`}
        >
          <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-orange-400 font-display text-sm font-bold text-white shadow-lg">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className={`font-display text-lg font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{p.name}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${dark ? 'bg-white/10 text-violet-200' : 'bg-violet-50 text-violet-700'}`}
              >
                {p.when}
              </span>
            </div>
            <p className={`mt-1 text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Launch vs Scale, side by side. */
export function PlanTable({ dark }: { dark?: boolean }) {
  const plans = flagship.plans ?? [];
  const rows: { label: string; value: (p: (typeof plans)[number]) => string }[] = [
    { label: 'New accounts per month', value: (p) => String(p.newAccounts) },
    { label: 'Named accounts watched', value: (p) => `Up to ${p.watched}` },
  ];
  return (
    <div className={`overflow-hidden rounded-2xl ${dark ? 'bg-white/[0.06] ring-1 ring-white/10' : 'bg-white ring-1 ring-slate-200'}`}>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Program options</caption>
        <thead>
          <tr className={dark ? 'border-b border-white/10' : 'border-b border-slate-200'}>
            <th scope="col" className={`p-4 font-semibold ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
              Program options
            </th>
            {plans.map((p) => (
              <th key={p.name} scope="col" className="p-4">
                <span className={`block font-display text-lg font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{p.name}</span>
                <span className={`block text-xs font-medium ${dark ? 'text-violet-200' : 'text-violet-700'}`}>{p.term}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className={dark ? 'border-b border-white/5 last:border-0' : 'border-b border-slate-100 last:border-0'}>
              <th scope="row" className={`p-4 font-medium ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                {r.label}
              </th>
              {plans.map((p) => (
                <td key={p.name} className={`p-4 font-display text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                  {r.value(p)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The five engine steps in one strip, linking to the full explanation. */
export function EngineStrip() {
  return (
    <Section>
      <Reveal>
        <div className="rounded-[32px] bg-slate-50 p-6 ring-1 ring-slate-200 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Under every service"
              title={ENGINE_NAME}
              text="Every service runs on the same five steps, so every account arrives with evidence you can check."
            />
            <MoreLink href={ENGINE_PATH}>How it works</MoreLink>
          </div>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {engineSteps.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`${ENGINE_PATH}#${s.id}`}
                  className="flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition-colors hover:ring-indigo-300"
                >
                  <span className="font-display text-sm font-bold text-indigo-600">0{i + 1}</span>
                  <span className="mt-2 font-display text-lg font-bold text-slate-900">{s.title}</span>
                  <span className="mt-1 text-sm leading-relaxed text-slate-600">{s.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}

/** Cards for the other four services at the foot of a service's page; without `current`, the four core services. */
export function OtherServices({ current }: { current?: ServiceId }) {
  const others = current ? services.filter((s) => s.id !== current) : coreServices;
  return (
    <Section>
      <SectionHeading eyebrow="Explore" title={current ? 'Other services' : 'Put the engine to work'} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((s) => (
          <li key={s.id}>
            <ServiceCard service={s} />
          </li>
        ))}
      </ul>
      <MoreLink href={SERVICES_PATH} className="mt-8">
        Compare all services
      </MoreLink>
    </Section>
  );
}

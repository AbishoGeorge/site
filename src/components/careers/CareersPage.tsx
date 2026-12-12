import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Compass,
  LineChart,
  MapPin,
  PenLine,
  PenTool,
  Search,
  Sparkles,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { brand } from '../../brand';
import { disciplines, hiringSteps, openRole, people, principles, teamStatement } from '../../content/careers';
import { Aurora, GridBackdrop, Marquee, ScrollWords, SectionLabel, Spotlight } from '../ui/fx';
import { PrimaryLink, Reveal, SecondaryLink } from '../services/parts';

const applyHref = `mailto:${brand.email}?subject=${encodeURIComponent(`Application: ${openRole.title}`)}`;

const ease = [0.22, 1, 0.36, 1] as const;

/** The hero headline, one entry per line. The last line carries the brand gradient. */
const heroLines = ['Do work that matters,', 'with people who are', 'very good at it.'];

/** A small icon for each kind of person on the team, by their craft. */
const craftIcons: Record<string, LucideIcon> = {
  Research: Search,
  Writing: PenLine,
  Analysis: LineChart,
  Strategy: Compass,
  Design: PenTool,
  Ownership: Target,
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** "2026-12-12" to "12 December 2026", without Intl, so the server and the browser always agree. */
function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** /careers/: who works at Databery, how we work, and the one open role. */
export default function CareersPage() {
  return (
    <>
      <Hero />
      <Disciplines />
      <Statement />
      <People />
      <Principles />
      <OpenRole />
      <Hiring />
      <Closing />
    </>
  );
}

/* Hero */

function Hero() {
  return (
    <section className="px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-slate-950 text-white">
        <Aurora />
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-10 sm:pb-14 sm:pt-10 lg:pb-16 xl:px-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-400">
              <li>
                <a href="/" className="rounded hover:text-white hover:underline">
                  Home
                </a>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-slate-600" />
                <span aria-current="page" className="font-medium text-slate-200">
                  Careers
                </span>
              </li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mt-10 sm:mt-14"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pl-1 pr-3.5 text-sm font-semibold text-slate-200 ring-1 ring-white/15 backdrop-blur">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
                <Briefcase className="h-4 w-4" />
              </span>
              Careers at {brand.tm}
            </span>
          </motion.div>

          <h1 className="mt-6 max-w-6xl text-[2.6rem] font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[5.25rem] lg:leading-[0.98] xl:text-[6.25rem]">
            {heroLines.map((line, i) => {
              const last = i === heroLines.length - 1;
              return (
                <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                  <motion.span
                    initial={{ opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.9, delay: 0.12 + i * 0.1, ease }}
                    className={`inline-block ${
                      last
                        ? 'pb-[0.12em] bg-gradient-to-r from-indigo-300 via-violet-300 to-orange-200 bg-clip-text text-transparent'
                        : ''
                    }`}
                  >
                    {line}
                  </motion.span>
                  {/* Keeps a space between lines for anything that reads the heading as plain text. */}
                  {!last && ' '}
                </span>
              );
            })}
          </h1>

          <div className="mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease }}
            >
              <p className="max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                {brand.tm} is a small team of passionate people who care about getting it right. We are looking for
                creative minds who want their work to change results for real clients.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PrimaryLink href="#open-role" light>
                  See the open role
                </PrimaryLink>
                <SecondaryLink href="#our-people" light>
                  Meet our people
                </SecondaryLink>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease }}
            >
              <HeroRoleCard />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Beside the hero text: the one open role at a glance, on frosted glass. */
function HeroRoleCard() {
  return (
    <a
      href="#open-role"
      className="group relative block overflow-hidden rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/15 backdrop-blur-xl transition-colors hover:bg-white/[0.09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 sm:p-7"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Now open
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">1 role</span>
      </div>
      <p className="mt-5 font-display text-2xl font-bold tracking-tight text-white">{openRole.title}</p>
      <p className="mt-2 leading-relaxed text-slate-400">
        For creative, passionate people who can add value to {brand.tm} and to our clients.
      </p>
      <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
        <MetaItem icon={MapPin} label="Location" value={openRole.location} />
        <MetaItem icon={Clock} label="Type" value={openRole.type} />
      </dl>
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
        <span className="text-sm font-semibold text-white">Read the role</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </a>
  );
}

function MetaItem({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <dt className="sr-only">{label}</dt>
      <Icon aria-hidden="true" className="h-4 w-4 opacity-60" />
      <dd>{value}</dd>
    </div>
  );
}

/* Disciplines strip */

function DisciplineWords({ items, outlineFirst, size }: { items: string[]; outlineFirst?: boolean; size: string }) {
  return (
    <>
      {items.map((d, i) => {
        const outlined = outlineFirst ? i % 2 === 0 : i % 2 === 1;
        return (
          <span key={d} className="flex items-center">
            <span
              className={`whitespace-nowrap font-display font-bold leading-none tracking-[-0.035em] ${size} ${
                outlined ? 'text-transparent [-webkit-text-stroke:1.5px_#94a3b8]' : 'text-slate-900'
              }`}
            >
              {d}
            </span>
            <span
              aria-hidden="true"
              className="mx-6 h-2 w-2 shrink-0 rotate-45 bg-gradient-to-br from-indigo-500 to-violet-500 sm:mx-10 sm:h-2.5 sm:w-2.5"
            />
          </span>
        );
      })}
    </>
  );
}

function Disciplines() {
  const shifted = [...disciplines.slice(4), ...disciplines.slice(0, 4)];
  return (
    <section aria-label="Disciplines on the team" className="border-b border-slate-200 py-10 sm:py-14">
      <Marquee seconds={45} className="py-2">
        <DisciplineWords items={disciplines} size="text-[2.5rem] sm:text-6xl lg:text-7xl" />
      </Marquee>
      <div aria-hidden="true" className="mt-3 sm:mt-5">
        <Marquee seconds={55} reverse className="py-2">
          <DisciplineWords items={shifted} outlineFirst size="text-2xl sm:text-4xl lg:text-5xl" />
        </Marquee>
      </div>
    </section>
  );
}

/* Statement */

function Statement() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="01" label="Who we are" />
        <ScrollWords
          text={teamStatement}
          className="mt-10 max-w-6xl font-display text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.03em] text-slate-900 sm:text-5xl sm:leading-[1.1] lg:text-[3.6rem]"
        />
      </div>
    </section>
  );
}

/* People */

function People() {
  return (
    <section id="our-people" className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="02" label="Our people" />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-6xl">
            The people behind {brand.tm}
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            Different skills, one thing in common: each of us is very good at what we do, and cares about doing it
            properly. These are the people you would work alongside.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((p, i) => {
            const Icon = craftIcons[p.tag] ?? Sparkles;
            return (
              <li key={p.title}>
                <Reveal delay={(i % 3) * 0.07} className="h-full">
                  <Spotlight className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ring-1 ring-slate-200 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-[0_8px_20px_-10px_rgba(49,46,129,0.8)]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-slate-400">{pad(i + 1)}</span>
                    </div>
                    <h3 className="mt-8 text-xl font-bold tracking-tight text-slate-900">{p.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-slate-600">{p.text}</p>
                    <p className="mt-7 border-t border-slate-100 pt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
                      {p.tag}
                    </p>
                  </Spotlight>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* Principles */

function Principles() {
  return (
    <section className="px-2 py-3 sm:px-4 sm:py-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-slate-950 px-5 py-20 sm:px-10 sm:py-28">
        <Aurora />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel index="03" label="How we work" light />
            <h2 className="mt-10 text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
              Passion, held to a{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-orange-200 bg-clip-text text-transparent">
                high standard.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
              We take our clients’ goals personally. That shows up in a few simple principles.
            </p>
          </div>

          <ol className="grid gap-4">
            {principles.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.06}>
                  <Spotlight
                    dark
                    className="grid gap-4 rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10 sm:grid-cols-[88px_1fr] sm:gap-6 sm:p-8"
                  >
                    <span className="font-display text-4xl font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(196,181,253,0.7)] sm:text-5xl">
                      {pad(i + 1)}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{p.title}</h3>
                      <p className="mt-2 leading-relaxed text-slate-400">{p.text}</p>
                    </div>
                  </Spotlight>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* Open role */

function OpenRole() {
  return (
    <section id="open-role" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="04" label="Open role" />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-6xl">
            One open role, for the right people.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            We do not hire to fill a box. If you are creative, passionate and very good at what you do, this is your
            invitation.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <aside className="lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1">
            <Reveal>
              <RoleSummary />
            </Reveal>
          </aside>

          <Reveal className="min-w-0 lg:col-start-1 lg:row-start-1">
            <RoleArticle />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** The sticky card beside the role: the facts, and the Apply button. */
function RoleSummary() {
  const facts: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Sparkles, label: 'Kind', value: openRole.kind },
    { icon: MapPin, label: 'Location', value: openRole.location },
    { icon: Clock, label: 'Type', value: openRole.type },
    { icon: CalendarDays, label: 'Posted', value: formatDate(openRole.posted) },
  ];
  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.45)] ring-1 ring-slate-200 sm:p-7">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">At a glance</p>
      <p className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900">{openRole.title}</p>
      <dl className="mt-5 divide-y divide-slate-100 border-y border-slate-100">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
            <dt className="flex items-center gap-2 text-slate-500">
              <Icon aria-hidden="true" className="h-4 w-4 text-slate-400" />
              {label}
            </dt>
            <dd className="text-right font-medium text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
      <ApplyButton className="mt-6 w-full" />
      <p className="mt-4 text-center text-sm text-slate-500">
        or write to{' '}
        <a href={applyHref} className="break-all font-medium text-slate-800 underline-offset-2 hover:underline">
          {brand.email}
        </a>
      </p>
    </div>
  );
}

function RoleArticle() {
  return (
    <article className="overflow-hidden rounded-[28px] bg-white shadow-[0_50px_100px_-70px_rgba(15,23,42,0.55)] ring-1 ring-slate-200">
      <header className="relative isolate overflow-hidden bg-slate-950 px-6 py-10 sm:px-10 sm:py-12">
        <Aurora grid={false} />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-200 ring-1 ring-white/15">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
          {openRole.kind}
        </span>
        <h3 className="mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
          {openRole.title}
        </h3>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{openRole.summary}</p>
      </header>

      <div className="divide-y divide-slate-100 px-6 sm:px-10">
        <RoleBlock n={1} title="About the role">
          <div className="space-y-4">
            {openRole.about.map((t) => (
              <p key={t} className="leading-relaxed text-slate-700">
                {t}
              </p>
            ))}
          </div>
        </RoleBlock>

        <RoleBlock n={2} title="What you might do">
          <BulletList items={openRole.mightDo} />
        </RoleBlock>

        <RoleBlock n={3} title="What we look for">
          <BulletList items={openRole.lookFor} />
        </RoleBlock>

        <RoleBlock n={4} title="What we offer">
          <ul className="grid gap-3 sm:grid-cols-2">
            {openRole.offer.map((o) => (
              <li key={o} className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-slate-700 ring-1 ring-slate-100">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                  <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="leading-relaxed">{o}</span>
              </li>
            ))}
          </ul>
        </RoleBlock>

        <RoleBlock n={5} title="How to apply">
          <p className="leading-relaxed text-slate-700">
            Email{' '}
            <a href={applyHref} className="break-all font-semibold text-indigo-700 underline-offset-2 hover:underline">
              {brand.email}
            </a>{' '}
            with:
          </p>
          <ol className="mt-5 space-y-3">
            {openRole.apply.map((a, i) => (
              <li key={a} className="flex gap-4 text-slate-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 font-mono text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{a}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ApplyButton />
            <p className="text-sm text-slate-500">Not sure you fit a box? Write to us anyway. Tell us what you do best.</p>
          </div>
        </RoleBlock>
      </div>
    </article>
  );
}

function RoleBlock({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 py-9 sm:py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <div>
        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-indigo-600">{pad(n)}</span>
        <h4 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-900">{title}</h4>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((it) => (
        <li key={it} className="flex gap-3.5 leading-relaxed text-slate-700">
          <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-3 shrink-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
          {it}
        </li>
      ))}
    </ul>
  );
}

function ApplyButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={applyHref}
      className={`group inline-flex shrink-0 items-center justify-between gap-4 rounded-full bg-slate-900 py-1.5 pl-6 pr-1.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${className}`}
    >
      Apply now
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
      </span>
    </a>
  );
}

/* Hiring */

function Hiring() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="05" label="How hiring works" />
        <h2 className="mt-10 max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-5xl">
          Simple, personal, and honest.
        </h2>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {hiringSteps.map((s, i) => {
            const last = i === hiringSteps.length - 1;
            return (
              <li key={s.title} className={last ? '' : 'lg:pr-10'}>
                <Reveal delay={i * 0.08}>
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white font-mono text-sm font-semibold text-indigo-600 shadow-sm ring-1 ring-slate-200">
                      {pad(i + 1)}
                    </span>
                    {!last && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease }}
                        className="hidden h-px flex-1 origin-left bg-gradient-to-r from-indigo-300 to-slate-200 lg:block"
                      />
                    )}
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* Closing */

function Closing() {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <GridBackdrop />
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-6xl">
            Very good at what you do?{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 bg-clip-text text-transparent">
              Show us.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Tell us what you do best, show us work you are proud of, and tell us the value you would add to {brand.tm}{' '}
            and to our clients.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ApplyButton />
            <SecondaryLink href="#open-role">Read the role again</SecondaryLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

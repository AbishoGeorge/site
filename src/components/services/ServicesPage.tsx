import { ArrowRight, Layers } from 'lucide-react';
import { demoHref } from '../../brand';
import { chooser, coreServices, serviceById, servicePath, services } from '../../content/services';
import FinalCTA from '../FinalCTA';
import {
  EngineStrip,
  FlagshipCard,
  PageHeader,
  PrimaryLink,
  Reveal,
  Section,
  SectionHeading,
  SecondaryLink,
  ServiceCard,
} from './parts';
import { serviceIcon, serviceTile } from './serviceIcon';

/** /services/: every service line on one page, the flagship first, then a guide to where to start. */
export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Services' }]}
        kicker="Services"
        icon={Layers}
        title="One engine. Five ways to put it to work."
        lead="From a one-off Sprint to a full program. Every service ends the same way: accounts that are ready to buy, the evidence behind them, the right people and a first message."
        actions={
          <>
            <PrimaryLink href={demoHref} external>
              Book a demo
            </PrimaryLink>
            <SecondaryLink href="#compare">Where should I start?</SecondaryLink>
          </>
        }
        aside={<ServiceIndex />}
      />

      <Section id="flagship">
        <Reveal>
          <FlagshipCard plans headingLevel="h2" />
        </Reveal>
      </Section>

      <Section id="all-services" className="pt-0 sm:pt-0">
        <SectionHeading
          eyebrow="Services"
          title="Or pick the service you need"
          text="Each one works on its own, and each one is part of the Ready-to-Buy Program."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {coreServices.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <ServiceCard service={s} detailed />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Chooser />
      <EngineStrip />
      <FinalCTA />
    </>
  );
}

/** Every service in a short list beside the page title, for jumping straight to one. */
function ServiceIndex() {
  return (
    <nav
      aria-label="Services"
      className="rounded-[28px] bg-white/90 p-3 shadow-[0_30px_80px_-50px_rgba(49,46,129,0.6)] ring-1 ring-white backdrop-blur"
    >
      <ul>
        {services.map((s) => {
          const Icon = serviceIcon[s.icon];
          return (
            <li key={s.id}>
              <a
                href={servicePath(s.id)}
                className="group flex items-center gap-3.5 rounded-2xl p-3 transition-colors hover:bg-indigo-50/70"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${serviceTile(s)}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-900">{s.name}</span>
                  <span className="block truncate text-sm text-slate-500">
                    {s.kicker} · {s.timeline}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** "Where to start": a situation on the left, the service that fits on the right. */
function Chooser() {
  return (
    <Section id="compare" className="bg-slate-50/70">
      <SectionHeading
        eyebrow="Where to start"
        title="Find the service that fits"
        text="Find the line that sounds like you. Not sure? Most teams start with an Account Sprint."
      />
      <Reveal>
        <ul className="mt-10 overflow-hidden rounded-[28px] bg-white ring-1 ring-slate-200">
          <li
            aria-hidden="true"
            className="hidden grid-cols-[1.2fr_1fr_auto] gap-6 border-b border-slate-200 bg-slate-50 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 md:grid"
          >
            <span>If you…</span>
            <span>Start with</span>
            <span className="w-44">Timeline</span>
          </li>
          {chooser.map((c) => {
            const s = serviceById(c.service);
            const Icon = serviceIcon[s.icon];
            const format = s.formats?.find((f) => f.id === c.format);
            const href = `${servicePath(s.id)}${format ? `#${format.id}` : ''}`;
            return (
              <li key={c.label} className="border-b border-slate-100 last:border-0">
                <a
                  href={href}
                  className="group grid gap-3 px-5 py-5 transition-colors hover:bg-indigo-50/50 sm:px-7 md:grid-cols-[1.2fr_1fr_auto] md:items-center md:gap-6"
                >
                  <span className="text-[17px] leading-snug text-slate-800">{c.situation}</span>
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${serviceTile(s)}`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-semibold text-slate-900 group-hover:text-indigo-700">{c.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-700 md:hidden" />
                  </span>
                  <span className="flex items-center justify-between gap-2 text-sm text-slate-500 md:w-44">
                    {format?.timeline ?? s.timeline}
                    <ArrowRight className="hidden h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-700 md:block" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}

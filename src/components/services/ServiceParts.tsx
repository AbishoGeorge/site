import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight, Mail, type LucideIcon } from 'lucide-react';
import { bookServiceHref, brand, demoLinkProps } from '../../brand';
import { services, type ServiceLine } from '../../content/services';
import { pathToService } from './links';
import { serviceStyle } from './serviceStyle';
import { CountUp, Reveal } from './motion';
import { ease, staggerItem, staggerList } from './presets';

/** The top of a service page: where it sits in the site, the name and promise, the calls to action and its visual. */
export function ServiceHero({
  service,
  visual,
  secondary,
}: {
  service: ServiceLine;
  visual: ReactNode;
  secondary?: { label: string; href: string; icon?: LucideIcon };
}) {
  const s = serviceStyle[service.id];
  const Icon = s.icon;
  const blur = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.8, delay, ease },
  });
  return (
    <section id="top" className="scroll-mt-20 px-2 pt-2 sm:px-4 sm:pt-4">
      <div
        className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] ring-1 ring-black/5"
        style={{ background: s.heroBg }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute -right-[10%] -top-[30%] h-[120%] w-[70%] animate-[drift-a_24s_ease-in-out_infinite] rounded-full opacity-60"
            style={{ background: `radial-gradient(closest-side, ${s.hex}55, transparent)` }}
          />
          <div
            className="absolute -bottom-[40%] left-[10%] h-[90%] w-[55%] animate-[drift-b_28s_ease-in-out_infinite] rounded-full opacity-50"
            style={{ background: `radial-gradient(closest-side, ${s.hex2}40, transparent)` }}
          />
          <div className="absolute left-[30%] top-[-10%] h-[90%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.75),transparent)]" />
          <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(30,27,75,0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_20%_30%,black,transparent_65%)]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-10 sm:pb-24 sm:pt-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pb-28 lg:pt-16 xl:px-12">
          <div>
            <motion.nav {...blur(0)} aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
                <li>
                  <a href="/" className="transition-colors hover:text-slate-900">
                    Home
                  </a>
                </li>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <li>
                  <a href="/#services" className="transition-colors hover:text-slate-900">
                    Services
                  </a>
                </li>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <li aria-current="page" className="font-medium text-slate-800">
                  {service.name}
                </li>
              </ol>
            </motion.nav>

            <motion.div {...blur(0.05)} className="mt-8 flex items-center gap-3">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${s.tile}`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600 ring-1 ring-black/5 backdrop-blur">
                {service.group}
              </span>
            </motion.div>

            <motion.h1
              {...blur(0.12)}
              className="mt-6 text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-slate-900 sm:text-6xl xl:text-[4.4rem]"
            >
              {service.name}
            </motion.h1>
            <motion.p
              {...blur(0.22)}
              className={`mt-4 w-fit bg-gradient-to-r bg-clip-text pb-1 font-display text-2xl font-semibold leading-snug tracking-tight text-transparent sm:text-[2rem] ${s.textGradient}`}
            >
              {service.tagline}
            </motion.p>
            <motion.p {...blur(0.32)} className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
              {service.outcome}
            </motion.p>

            <motion.div {...blur(0.42)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={bookServiceHref(service.id)}
                {...demoLinkProps}
                className="group inline-flex items-center justify-between gap-4 rounded-full bg-slate-900 py-1.5 pl-6 pr-1.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.6)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Book a discovery call
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
              {secondary && (
                <a
                  href={secondary.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/80 px-6 py-3.5 font-semibold text-slate-800 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  {secondary.icon && <secondary.icon className={`h-4 w-4 ${s.text}`} />}
                  {secondary.label}
                  {!secondary.icon && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
                </a>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          >
            {visual}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Three key facts, overlapping the bottom of the hero. */
export function FactsStrip({ service }: { service: ServiceLine }) {
  const s = serviceStyle[service.id];
  return (
    <div className="relative z-10 mx-auto -mt-10 max-w-5xl px-4 sm:-mt-14 sm:px-6">
      <motion.ul
        {...staggerList(0.1, 0.5)}
        className="grid divide-y divide-slate-100 rounded-3xl bg-white shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {service.facts.map((f) => (
          <motion.li key={f.label} {...staggerItem} className="flex items-center gap-4 px-6 py-5 sm:block sm:px-8 sm:py-7">
            <CountUp
              value={f.value}
              className={`block shrink-0 bg-gradient-to-r bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent sm:text-4xl ${s.textGradient}`}
            />
            <span className="block text-sm font-medium text-slate-600 sm:mt-1">{f.label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  dark = false,
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <div
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-white/60' : 'text-indigo-600'}`}
        >
          {eyebrow}
        </div>
      )}
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1] ${dark ? 'text-white' : 'text-slate-900'}`}
      >
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>}
    </Reveal>
  );
}

/** A titled list, for scope notes such as what is not included or what you provide. */
export function ListCard({
  icon: Icon,
  title,
  items,
  tone = 'neutral',
  delay = 0,
}: {
  icon: LucideIcon;
  title: string;
  items: string[];
  tone?: 'neutral' | 'muted' | 'positive';
  delay?: number;
}) {
  const tones = {
    neutral: { card: 'bg-white ring-slate-200', icon: 'bg-slate-900 text-white', bullet: 'bg-slate-900' },
    muted: { card: 'bg-slate-50 ring-slate-200', icon: 'bg-slate-200 text-slate-600', bullet: 'bg-slate-400' },
    positive: { card: 'bg-white ring-emerald-200', icon: 'bg-emerald-500 text-white', bullet: 'bg-emerald-500' },
  }[tone];
  return (
    <Reveal delay={delay} className={`h-full rounded-3xl p-6 ring-1 sm:p-8 ${tones.card}`}>
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones.icon}`}>
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 leading-relaxed text-slate-700">
            <span className={`mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full ${tones.bullet}`} />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/** Optional extras, as cards with a plus. */
export function AddOns({
  service,
  items,
  title = 'Optional add-ons',
  text,
}: {
  service: ServiceLine;
  items: { title: string; text: string }[];
  title?: string;
  text?: string;
}) {
  const s = serviceStyle[service.id];
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {items.length === 1 ? (
          <Reveal className="relative overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-slate-200 sm:p-10">
            <span
              aria-hidden="true"
              className="absolute -right-16 -top-24 h-64 w-64 rounded-full opacity-25 blur-3xl"
              style={{ background: s.hex }}
            />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-5">
                <span
                  aria-hidden="true"
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br font-display text-2xl font-bold text-white shadow-lg ${s.tile}`}
                >
                  +
                </span>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${s.text}`}>{title.replace(/s$/, '')}</div>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{items[0].title}</h3>
                  <p className="mt-2 max-w-xl text-lg leading-relaxed text-slate-600">{items[0].text}</p>
                </div>
              </div>
              <a
                href={bookServiceHref(service.id)}
                {...demoLinkProps}
                className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 md:self-center"
              >
                Ask about it on your call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        ) : (
          <>
            <SectionHeading eyebrow="Extend it" title={title} text={text} />
        <motion.ul
          {...staggerList(0.1)}
          className={`mt-10 grid gap-4 ${items.length === 1 ? 'max-w-xl' : items.length === 2 ? 'sm:grid-cols-2' : 'md:grid-cols-3'}`}
        >
          {items.map((a) => (
            <motion.li
              key={a.title}
              {...staggerItem}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_30px_60px_-35px_rgba(15,23,42,0.4)] sm:p-7"
            >
              <span
                aria-hidden="true"
                className={`absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60 ${s.dot}`}
              />
              <span
                aria-hidden="true"
                className={`relative flex h-10 w-10 items-center justify-center rounded-xl font-display text-xl font-bold transition-transform duration-500 group-hover:rotate-90 ${s.soft} ${s.text}`}
              >
                +
              </span>
              <h3 className="relative mt-5 text-lg font-bold text-slate-900">{a.title}</h3>
              <p className="relative mt-1.5 leading-relaxed text-slate-600">{a.text}</p>
            </motion.li>
          ))}
        </motion.ul>
          </>
        )}
      </div>
    </section>
  );
}

/**
 * Links to the other services, at the foot of each service page. `only` limits it to some services, with its own
 * heading, for pages that aren't about one service.
 */
export function OtherServices({
  current,
  only,
  title = 'Explore the other ways we help',
  text = 'Each service has a clear scope and defined deliverables. Use one, or combine them under one plan.',
}: {
  current?: string;
  only?: string[];
  title?: string;
  text?: string;
}) {
  const others = services.filter((x) => x.id !== current && (!only || only.includes(x.id)));
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our services"
          title={title}
          text={text}
        />
        <motion.ul
          {...staggerList(0.08)}
          className={`mt-10 grid gap-4 sm:grid-cols-2 ${others.length > 2 ? 'lg:grid-cols-4' : 'lg:max-w-4xl'}`}
        >
          {others.map((o) => {
            const st = serviceStyle[o.id];
            const Icon = st.icon;
            return (
              <motion.li key={o.id} {...staggerItem}>
                <a
                  href={pathToService(o.id)}
                  className="group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-slate-200 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(15,23,42,0.45)] hover:ring-slate-300"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-500 group-hover:scale-110 ${st.tile}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{o.group}</span>
                  <span className="mt-1 text-lg font-bold text-slate-900">{o.name}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{o.tagline}</span>
                  <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

/** The closing call to action on a service page. */
export function ServiceCTA({ service, title, text }: { service: ServiceLine; title?: string; text?: string }) {
  const s = serviceStyle[service.id];
  return (
    <section id="contact" className="scroll-mt-24 px-2 py-10 sm:px-4 sm:py-14">
      <Reveal className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#0c0a24] px-6 py-20 text-center sm:py-24">
        <div
          aria-hidden="true"
          className="absolute -left-32 -top-40 -z-10 h-[460px] w-[460px] animate-[drift-c_22s_ease-in-out_infinite] rounded-full"
          style={{ background: `radial-gradient(closest-side, ${s.hex}66, transparent)` }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 -right-24 -z-10 h-[520px] w-[520px] animate-[drift-a_26s_ease-in-out_infinite] rounded-full"
          style={{ background: `radial-gradient(closest-side, ${s.hex2}44, transparent)` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        />
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {title ?? `Let’s talk about your ${service.name}.`}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
            {text ?? 'Book a short discovery call. We’ll learn your goals and show you exactly what you would receive.'}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={bookServiceHref(service.id)}
              {...demoLinkProps}
              className="group inline-flex items-center gap-4 rounded-full bg-white py-1.5 pl-6 pr-1.5 font-semibold text-slate-900 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5"
            >
              Book a discovery call
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
            <a
              href={`mailto:${brand.email}?subject=${encodeURIComponent(service.name)}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              Email us
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

import { useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronRight,
  Gauge,
  Inbox,
  Linkedin,
  Mail,
  MonitorSmartphone,
  Quote,
  Search,
  SearchCheck,
  Sparkles,
  AlertTriangle,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { brand, demoLinkProps, websiteHref } from '../../brand';
import {
  arrivals,
  deliverables,
  pillars,
  steps,
  websiteFaqs,
  websiteService,
  type Pillar,
  type PillarId,
} from '../../content/websiteService';
import FAQ from '../FAQ';
import { useCycle } from '../useCycle';

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay, ease },
});

/** Look of each part of the service, in the order the page lists them. */
const pillarStyle: Record<PillarId, { icon: LucideIcon; tile: string; soft: string; text: string; bg: string }> = {
  redesign: { icon: MonitorSmartphone, tile: 'from-indigo-500 to-violet-600', soft: 'bg-indigo-50', text: 'text-indigo-700', bg: 'bg-indigo-50' },
  seo: { icon: SearchCheck, tile: 'from-sky-500 to-cyan-500', soft: 'bg-sky-50', text: 'text-sky-700', bg: 'bg-sky-50' },
  aeo: { icon: Sparkles, tile: 'from-violet-500 to-fuchsia-500', soft: 'bg-violet-50', text: 'text-violet-700', bg: 'bg-violet-50' },
  speed: { icon: Gauge, tile: 'from-emerald-500 to-teal-500', soft: 'bg-emerald-50', text: 'text-emerald-700', bg: 'bg-emerald-50' },
};

const arrivalIcon: Record<(typeof arrivals)[number]['id'], LucideIcon> = {
  outreach: Mail,
  linkedin: Linkedin,
  search: Search,
  ai: Bot,
};

/** A picture from public/images/website-service, served in two widths so phones download the smaller one. */
function Picture({
  name,
  widths,
  size,
  alt,
  sizes,
  eager = false,
  className = '',
}: {
  name: string;
  widths: [number, number];
  /** Width and height of the larger file, so the browser reserves the space before it loads. */
  size: [number, number];
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const src = (w: number) => `/images/website-service/${name}-${w}.webp`;
  return (
    <img
      src={src(widths[1])}
      srcSet={`${src(widths[0])} ${widths[0]}w, ${src(widths[1])} ${widths[1]}w`}
      sizes={sizes}
      width={size[0]}
      height={size[1]}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  );
}

/** The website and search optimisation service, as its own page at /services/website-and-search-optimisation/. */
export default function WebsiteServicePage() {
  return (
    <>
      <ServiceHero />
      <Arrivals />
      <Pillars />
      <HowItWorks />
      <WorksWithOutreach />
      <FAQ id="faq" title="Questions about this service." items={websiteFaqs} />
      <ClosingCTA />
    </>
  );
}

function PrimaryCTA({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={websiteHref}
      {...demoLinkProps}
      className={`group inline-flex items-center justify-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 font-semibold transition-transform hover:-translate-y-0.5 ${
        dark
          ? 'bg-white text-slate-900 shadow-[0_12px_30px_-10px_rgba(30,27,75,0.6)]'
          : 'bg-slate-900 text-white shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)]'
      }`}
    >
      {children}
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
          dark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
        }`}
      >
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </a>
  );
}

function ServiceHero() {
  return (
    <section id="overview" className="scroll-mt-20 px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[color:var(--hero-bg)] ring-1 ring-indigo-200/70">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute right-[-10%] top-[-20%] h-[120%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.85),rgba(255,255,255,0.3)_55%,transparent)]" />
          <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(67,56,202,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_20%_40%,black,transparent_60%)]" />
        </div>
        <div className="grid items-center gap-10 px-6 pb-10 pt-10 sm:px-10 sm:pb-14 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12 xl:px-16 xl:py-20">
          <div>
            <motion.nav {...rise(0)} aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm font-medium text-slate-500">
                <li>
                  <a href="/" className="hover:text-slate-900">
                    Home
                  </a>
                </li>
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                <li>
                  <a href="/#services" className="hover:text-slate-900">
                    Services
                  </a>
                </li>
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                <li aria-current="page" className="text-slate-800">
                  {websiteService.name}
                </li>
              </ol>
            </motion.nav>
            <motion.h1
              {...rise(0.06)}
              className="mt-5 text-[2.35rem] font-bold leading-[1.04] tracking-[-0.035em] text-slate-900 min-[400px]:text-[2.6rem] sm:text-6xl xl:text-[4rem]"
            >
              Your outreach gets the click.
              <span className="block bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600 bg-clip-text pb-1 text-transparent">
                Your website wins the meeting.
              </span>
            </motion.h1>
            <motion.p {...rise(0.12)} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700 sm:text-xl">
              Website and search optimisation makes sure every buyer who arrives from outreach, LinkedIn, Google or an
              AI assistant finds a site that proves your expertise and makes it easy to get in touch.
            </motion.p>
            <motion.ul {...rise(0.18)} className="mt-6 flex flex-wrap gap-2" aria-label="What the service covers">
              {pillars.map((p) => {
                const s = pillarStyle[p.id];
                return (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      className="flex items-center gap-2 rounded-full bg-white/80 py-1 pl-1 pr-3.5 text-sm font-semibold text-slate-800 ring-1 ring-white transition-colors hover:bg-white"
                    >
                      <span className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-white ${s.tile}`}>
                        <s.icon className="h-3.5 w-3.5" />
                      </span>
                      {p.name}
                    </a>
                  </li>
                );
              })}
            </motion.ul>
            <motion.div {...rise(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PrimaryCTA>Get a free website review</PrimaryCTA>
              <a
                href="#whats-included"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/70 px-6 py-3.5 font-semibold text-slate-800 ring-1 ring-white transition-colors hover:bg-white"
              >
                See what's included
              </a>
            </motion.div>
          </div>
          <motion.figure {...rise(0.14)} className="relative mx-auto w-full max-w-md lg:max-w-none xl:max-w-[520px]">
            <div className="overflow-hidden rounded-[24px] shadow-[0_40px_90px_-40px_rgba(30,27,75,0.7)] ring-1 ring-white/60">
              <Picture
                name="hero-door"
                widths={[640, 1000]}
                size={[1000, 1250]}
                eager
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, (min-width: 448px) 448px, 100vw"
                alt="A buyer walks up a path and through the door of a website, under its search bar"
                className="aspect-[4/3] w-full object-cover object-[50%_62%] lg:aspect-[4/5]"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -left-3 top-8 hidden items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 text-xs font-semibold text-slate-800 shadow-lg shadow-indigo-900/15 ring-1 ring-indigo-100 sm:flex lg:-left-6"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white">
                <Search className="h-3.5 w-3.5" />
              </span>
              Found on Google
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-3 top-1/3 hidden items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 text-xs font-semibold text-slate-800 shadow-lg shadow-indigo-900/15 ring-1 ring-violet-100 sm:flex lg:-right-5"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500 text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              Cited by AI assistants
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-4 left-6 flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 text-xs font-semibold text-slate-800 shadow-lg shadow-emerald-900/15 ring-1 ring-emerald-200"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
                <Inbox className="h-3.5 w-3.5" />
              </span>
              New enquiry
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

/** Each way a buyer arrives lights up in turn and lands on the page built for them, ending in an enquiry. */
function ArrivalFlow() {
  const landings = [
    { page: 'yourcompany.com/services/api-testing', title: 'API testing', note: 'The service from the email, with a case study' },
    { page: 'yourcompany.com/partners', title: 'White-label partner programme', note: 'The offer from the post' },
    { page: 'yourcompany.com/qa-outsourcing-india', title: 'QA outsourcing from India', note: 'Ranks for the search' },
    { page: 'yourcompany.com/faq', title: 'Which testing do you do for SaaS?', note: 'Cited in the AI answer' },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const active = useCycle(ref, arrivals.length, 2600);
  const landing = landings[active];
  return (
    <div ref={ref} className="mx-auto grid w-full max-w-xl grid-cols-[auto_1fr] items-center gap-4 sm:gap-6">
      <ul className="space-y-2.5">
        {arrivals.map((a, i) => {
          const Icon = arrivalIcon[a.id];
          const on = i === active;
          return (
            <li
              key={a.id}
              className={`flex items-center gap-2.5 rounded-2xl bg-white py-2 pl-2 pr-3 shadow-sm ring-1 transition-all duration-500 sm:pr-4 ${
                on ? 'translate-x-1 shadow-lg shadow-indigo-900/10 ring-indigo-200' : 'opacity-60 ring-slate-200/70'
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
                  on ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="hidden text-sm font-semibold text-slate-800 min-[420px]:block">{a.label}</span>
            </li>
          );
        })}
      </ul>
      <div className="relative">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-40px_rgba(49,46,129,0.6)] ring-1 ring-indigo-100">
          <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-rose-300" />
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            <span className="ml-1.5 min-w-0 flex-1 truncate rounded-md bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500 sm:text-[11px]">
              {landing.page}
            </span>
          </div>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
            className="p-4 sm:p-5"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">{arrivals[active].note}</div>
            <div className="mt-1.5 font-display text-base font-bold leading-snug text-slate-900 sm:text-lg">{landing.title}</div>
            <div className="mt-3 space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-slate-100" />
              <span className="block h-1.5 w-4/5 rounded-full bg-slate-100" />
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-2.5 py-2 text-[11px] font-medium text-emerald-800 sm:text-xs">
              <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
              {landing.note}
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <Quote className="h-3 w-3" />
                Client result
              </span>
              <span className="rounded-full bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-white">Talk to us</span>
            </div>
          </motion.div>
        </div>
        <motion.div
          key={`lead-${active}`}
          initial={{ opacity: 0, scale: 0.9, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1.1, ease }}
          className="absolute -bottom-4 right-3 flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 text-xs font-semibold text-slate-800 shadow-lg shadow-emerald-900/10 ring-1 ring-emerald-200 sm:-right-3"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
            <Inbox className="h-3.5 w-3.5" />
          </span>
          New enquiry
        </motion.div>
      </div>
    </div>
  );
}

/** Where buyers come from, and what each of them needs to find when they land. */
function Arrivals() {
  const needs: Record<(typeof arrivals)[number]['id'], string> = {
    outreach: 'They click your link to check you are credible. They need the page for the service you mentioned, with proof.',
    linkedin: 'They follow a post about your offer. They need a page that matches it, and an easy next step.',
    search: 'They search for the service you sell. You need a page that ranks for that search.',
    ai: 'They ask an assistant who to hire. You need content it can find, trust and cite.',
  };
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...reveal()} className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">Every buyer checks your website first</h2>
          <p className="mt-4 text-lg text-slate-600">
            However they find you, the decision to get in touch is made on your site. Each route in needs something
            different from it.
          </p>
        </motion.div>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <motion.div {...reveal()} aria-hidden="true" className="pb-4">
            <ArrivalFlow />
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {arrivals.map((a, i) => {
              const Icon = arrivalIcon[a.id];
              return (
                <motion.article
                  key={a.id}
                  {...reveal(i * 0.06)}
                  className="rounded-[24px] bg-white p-6 ring-1 ring-slate-200 shadow-[0_24px_60px_-40px_rgba(49,46,129,0.45)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{a.heading}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{needs[a.id]}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section id="whats-included" className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...reveal()} className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">What's included</h2>
          <p className="mt-4 text-lg text-slate-600">
            Four parts that work together. Take all four, or start with the one your website review shows matters
            most.
          </p>
        </motion.div>
        <div className="mt-14 space-y-6 sm:space-y-8">
          {pillars.map((p, i) => (
            <PillarBlock key={p.id} pillar={p} n={i + 1} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarBlock({ pillar: p, n, flip }: { pillar: Pillar; n: number; flip: boolean }) {
  const s = pillarStyle[p.id];
  return (
    <motion.article
      id={p.id}
      {...reveal()}
      className={`grid scroll-mt-28 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-50px_rgba(49,46,129,0.5)] ring-1 ring-slate-200 lg:grid-cols-[1.15fr_1fr] ${
        flip ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex items-center gap-3.5">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${s.tile}`}>
            <s.icon className="h-6 w-6" />
          </span>
          <div>
            <div className="text-xs font-semibold text-slate-500">Part {n}</div>
            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{p.name}</h3>
          </div>
        </div>
        <p className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:text-2xl">
          {p.promise}
        </p>
        <p className="mt-3 leading-relaxed text-slate-600">{p.intro}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {p.points.map((pt) => (
            <li key={pt.title} className="flex items-start gap-3">
              <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${s.soft} ${s.text}`}>
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span>
                <span className="block font-semibold text-slate-900">{pt.title}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-slate-600">{pt.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-100">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p className="text-sm leading-relaxed text-amber-900">
            <span className="font-semibold">What we often find: </span>
            {p.finding}
          </p>
        </div>
      </div>
      <div aria-hidden="true" className={`relative min-h-[300px] overflow-hidden ${s.bg}`}>
        {p.id === 'redesign' && (
          <Picture
            name="redesign-devices"
            widths={[640, 1000]}
            size={[1000, 1250]}
            sizes="(min-width: 1024px) 560px, 100vw"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
          />
        )}
        {p.id === 'seo' && <SearchVisual />}
        {p.id === 'aeo' && <AnswerVisual />}
        {p.id === 'speed' && <SpeedVisual />}
      </div>
    </motion.article>
  );
}

/** A buyer's search, with your service page at the top of the results. */
function SearchVisual() {
  const queries = ['QA outsourcing India', 'white-label testing partner', 'SaaS testing company'];
  const ref = useRef<HTMLDivElement>(null);
  const active = useCycle(ref, queries.length, 2600);
  const slug = queries[active].toLowerCase().replace(/\s+/g, '-');
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col justify-center gap-3 px-6 py-8 sm:px-10">
      <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 shadow-sm ring-1 ring-sky-100">
        <Search className="h-4 w-4 shrink-0 text-sky-600" />
        <motion.span
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="truncate text-sm font-medium text-slate-800"
        >
          {queries[active]}
        </motion.span>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-lg shadow-sky-900/10 ring-1 ring-sky-200">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-100 text-[10px] font-bold text-sky-700">1</span>
          <span className="truncate text-[11px] text-slate-500">yourcompany.com › {slug}</span>
        </div>
        <div className="mt-1.5 text-sm font-semibold text-sky-700">{queries[active]} | Your company</div>
        <div className="mt-1 text-xs leading-relaxed text-slate-500">
          The service, who it is for, case results and how to start. Page title, description and structure written for
          this search.
        </div>
      </div>
      {[2, 3].map((n) => (
        <div key={n} className="flex items-center gap-2 rounded-2xl bg-white/60 px-4 py-3 ring-1 ring-sky-100">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-400">{n}</span>
          <span className="h-1.5 flex-1 rounded-full bg-slate-200/80" />
        </div>
      ))}
      <div className="flex flex-wrap gap-1.5">
        {['index, follow', 'sitemap.xml', 'internal links'].map((t) => (
          <span key={t} className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] text-slate-600 ring-1 ring-sky-100">
            <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A buyer asks an AI assistant for a recommendation, and the answer cites your site. */
function AnswerVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 px-6 py-8 sm:px-10">
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-slate-900 px-4 py-2.5 text-sm text-white shadow-lg">
        Suggest a QA partner for a SaaS company
      </div>
      <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-white p-4 shadow-lg shadow-violet-900/10 ring-1 ring-violet-100">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-violet-700">
          <Sparkles className="h-3.5 w-3.5" />
          AI assistant
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          <span className="font-semibold text-slate-900">Your company</span> tests SaaS products end to end: API,
          automation and performance testing, with published case results for SaaS teams.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {['yourcompany.com/services', 'yourcompany.com/case-studies', 'clutch.co'].map((src) => (
            <span key={src} className="rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-medium text-violet-700 ring-1 ring-violet-100">
              {src}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {['FAQ schema', 'Service schema', 'Same profile everywhere'].map((t) => (
          <span key={t} className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-violet-100">
            <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Before-and-after speed scores, as the report shows them. */
function SpeedVisual() {
  const metrics = [
    { label: 'Largest Contentful Paint', before: '5.8 s', after: '1.9 s' },
    { label: 'Interaction to Next Paint', before: '420 ms', after: '140 ms' },
    { label: 'Cumulative Layout Shift', before: '0.31', after: '0.04' },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-6 py-8 sm:px-10">
      <div className="grid grid-cols-2 gap-3">
        <ScoreDial label="Before" score={41} tone="text-rose-500" />
        <ScoreDial label="After" score={94} tone="text-emerald-500" />
      </div>
      <ul className="mt-4 divide-y divide-emerald-100 rounded-2xl bg-white px-4 ring-1 ring-emerald-100">
        {metrics.map((m) => (
          <li key={m.label} className="flex items-center gap-2 py-2.5 text-xs">
            <span className="min-w-0 flex-1 truncate font-medium text-slate-700">{m.label}</span>
            <span className="font-mono text-rose-600 line-through decoration-rose-300">{m.before}</span>
            <ArrowRight className="h-3 w-3 text-slate-400" />
            <span className="font-mono font-semibold text-emerald-700">{m.after}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
        <Zap className="h-3 w-3" />
        Example mobile report. Yours is measured on your own site.
      </p>
    </div>
  );
}

function ScoreDial({ label, score, tone }: { label: string; score: number; tone: string }) {
  const c = 2 * Math.PI * 34;
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white p-4 ring-1 ring-emerald-100">
      <div className="relative h-20 w-20">
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
          <circle cx="40" cy="40" r="34" fill="none" stroke="rgb(241,245,249)" strokeWidth="7" />
          <motion.circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
            className={tone}
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: c * (1 - score / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-slate-900">
          {score}
        </span>
      </div>
      <span className="mt-2 text-xs font-semibold text-slate-600">{label}</span>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-8">
        <div>
          <motion.div {...reveal()}>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">How it works</h2>
            <p className="mt-4 text-lg text-slate-600">
              It starts with a review of your site, so the work goes where it will make the most difference.
            </p>
          </motion.div>
          <ol className="relative mt-10 space-y-4 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-slate-200">
            {steps.map((s, i) => (
              <motion.li key={s.title} {...reveal(i * 0.06)} className="relative flex gap-5">
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-900 font-display text-lg font-bold text-white ring-4 ring-white">
                  {i + 1}
                </span>
                <div className="pt-2.5">
                  <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
        <motion.aside
          {...reveal(0.1)}
          className="self-start rounded-[28px] bg-white p-6 ring-1 ring-slate-200 shadow-[0_30px_80px_-50px_rgba(49,46,129,0.5)] sm:p-8 lg:sticky lg:top-28"
        >
          <div className="-mx-6 -mt-6 mb-6 overflow-hidden rounded-t-[28px] bg-white sm:-mx-8 sm:-mt-8">
            <Picture
              name="review-magnifier"
              widths={[480, 800]}
              size={[800, 702]}
              sizes="(min-width: 1024px) 440px, 100vw"
              alt="A magnifying glass held over a website's call-to-action button"
              className="mx-auto aspect-[3/2] w-full object-cover object-[50%_60%]"
            />
          </div>
          <h3 className="text-xl font-bold text-slate-900">What you get</h3>
          <ul className="mt-5 space-y-3">
            {deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-slate-700">
                <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <PrimaryCTA>Start with a review</PrimaryCTA>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

/** How this service fits with account and event intelligence. */
function WorksWithOutreach() {
  return (
    <section className="px-2 sm:px-4">
      <motion.div
        {...reveal()}
        className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-slate-900 px-6 py-14 text-white sm:px-10 sm:py-20 xl:px-16"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(129,140,248,0.45),transparent)]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,0.25),transparent)]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Better together with account intelligence</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">
              {brand.name} finds the accounts that are ready to buy and the people to contact. The buyers you reach
              visit your website before they reply. When the page they land on matches the service you offered,
              shows proof and makes the next step obvious, more of those visits become conversations.
            </p>
            <a
              href="/#services"
              className="group mt-7 inline-flex items-center gap-1.5 font-semibold text-white/90 hover:text-white"
            >
              See all our services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <ol className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {[
              { n: '1', title: 'We find the buyer', text: 'Account or event intelligence names who to contact and why now.' },
              { n: '2', title: 'They visit your site', text: 'They land on the page for the service they need, with proof.' },
              { n: '3', title: 'They get in touch', text: 'A clear next step, matched to who they are.' },
            ].map((s) => (
              <li key={s.n} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <span className="font-display text-sm font-bold text-indigo-300">{s.n}</span>
                <div className="mt-1 font-semibold">{s.title}</div>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section id="contact" className="scroll-mt-24 px-2 pb-10 sm:px-4 sm:pb-14">
      <motion.div
        {...reveal()}
        className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-indigo-600 px-6 py-20 text-center sm:py-24"
      >
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">See your site the way buyers do.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-indigo-100">
            Send us your website. We'll review it for buyers, search engines and AI assistants, and show you what to fix
            first.
          </p>
          <div className="mt-9 flex justify-center">
            <PrimaryCTA dark>Get a free website review</PrimaryCTA>
          </div>
          <p className="mt-6 text-sm text-indigo-100">
            Or email us at{' '}
            <a href={`mailto:${brand.email}`} className="font-medium text-white underline-offset-2 hover:underline">
              {brand.email}
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}

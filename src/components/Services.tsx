import { useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Bot,
  Check,
  Gauge,
  Mail,
  Phone,
  MonitorSmartphone,
  Radar,
  SearchCheck,
  Ticket,
  UserRound,
  UserRoundCheck,
  UserRoundPlus,
  type LucideIcon,
} from 'lucide-react';
import { demoLinkProps, eventHref, websiteHref } from '../brand';
import { WEBSITE_SERVICE_PATH } from '../route';
import { websiteService } from '../content/websiteService';
import type { Service } from '../content/stories';
import { TOP_ACCOUNTS_HASH } from './accounts/AccountsFlow';
import { showUseCases } from './usecases/serviceTab';
import { useCycle } from './useCycle';

const ease = [0.22, 1, 0.36, 1] as const;

/** The three service lines, right after the hero: the two intelligence services side by side, the website one below. */
export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 pt-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Three ways we help you win buyers
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Find the accounts ready to buy, meet the right people at events, and make sure your website turns their
            visit into an enquiry. Use one, two or all three. We work with B2B teams in the UK and India.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <ServiceCard
            n={1}
            icon={Radar}
            tile="from-indigo-500 to-violet-600"
            check="text-indigo-600"
            name="Account intelligence"
            title="Accounts that are ready to buy, and the reason why."
            text="We watch your market for buying signals such as funding, new leaders, hiring and expansion, and hand you the accounts in a buying window with the evidence, the right people and a first message."
            points={[
              'Accounts showing buying signals right now',
              'The source and date behind every signal',
              'Decision makers with their contact details',
            ]}
            visual={<SignalFeed />}
            visualBg="bg-indigo-50"
            cta={{ label: 'See my top accounts', href: `#${TOP_ACCOUNTS_HASH}` }}
            more={useCasesLink('accounts')}
            delay={0}
          />
          <ServiceCard
            n={2}
            icon={Ticket}
            tile="from-orange-500 to-rose-500"
            check="text-orange-600"
            name="Event intelligence"
            title="Know exactly who to meet at your next event."
            text="Going to a trade show or conference? We gather everyone attending, keep only the people who match your ideal customer, and give you each buyer with their intent and contact details before you arrive."
            points={[
              'The attendee list, filtered to your buyers',
              'Why each person is likely to buy now',
              'Verified email and phone for each one',
            ]}
            visual={<AttendeeFilter />}
            visualBg="bg-orange-50"
            cta={{ label: 'Plan my next event', href: eventHref, external: true }}
            more={useCasesLink('events')}
            delay={0.08}
          />
          <ServiceCard
            n={3}
            wide
            icon={MonitorSmartphone}
            tile="from-sky-500 to-emerald-500"
            check="text-sky-600"
            name={websiteService.name}
            title="A website that turns every visit into an enquiry."
            text="Buyers check your site before they reply to outreach, and more of them now ask Google or an AI assistant who to hire. We redesign the site around how they choose, help them find you in search and AI answers, and make it fast on every device."
            points={[
              'Website redesign with a page for every service',
              'SEO: technical fixes and pages that rank',
              'AEO: content AI assistants can find and cite',
              'Speed and Core Web Vitals, measured before and after',
            ]}
            visual={<SiteReview />}
            visualBg="bg-sky-50"
            cta={{ label: 'Get a website review', href: websiteHref, external: true }}
            more={{ label: 'See the full service', href: WEBSITE_SERVICE_PATH }}
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}

const useCasesLink = (service: Service) => ({
  label: 'Read the use cases',
  href: '#use-cases',
  onClick: () => showUseCases(service),
});

function ServiceCard({
  n,
  wide = false,
  icon: Icon,
  tile,
  check,
  name,
  title,
  text,
  points,
  visual,
  visualBg,
  cta,
  more,
  delay,
}: {
  n: number;
  /** Spans both columns on wide screens, with the visual beside the text. */
  wide?: boolean;
  icon: LucideIcon;
  tile: string;
  check: string;
  name: string;
  title: string;
  text: string;
  points: string[];
  visual: ReactNode;
  visualBg: string;
  cta: { label: string; href: string; external?: boolean };
  more: { label: string; href: string; onClick?: () => void };
  delay: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease }}
      className={`flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-50px_rgba(49,46,129,0.5)] ring-1 ring-slate-200 ${
        wide ? 'lg:col-span-2 lg:flex-row-reverse' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className={`relative h-56 shrink-0 overflow-hidden sm:h-60 ${wide ? 'lg:h-auto lg:w-[46%]' : ''} ${visualBg}`}
      >
        {visual}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center gap-3.5">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${tile}`}
          >
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              Service {n}
              {wide && (
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  New
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{name}</h3>
          </div>
        </div>
        <p className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </p>
        <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
        <ul className={`mt-5 grid gap-2.5 ${wide ? 'xl:grid-cols-2 xl:gap-x-6' : ''}`}>
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-slate-700">
              <Check className={`mt-1 h-4 w-4 shrink-0 ${check}`} strokeWidth={3} />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
          <a
            href={cta.href}
            {...(cta.external ? demoLinkProps : {})}
            className="group inline-flex items-center gap-3 rounded-full bg-slate-900 py-1.5 pl-5 pr-1.5 font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            {cta.label}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
          <a
            href={more.href}
            onClick={more.onClick}
            className="group inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-slate-900"
          >
            {more.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

/** Cycles through a few example signals, lighting up one account at a time. */
function SignalFeed() {
  const rows = [
    { icon: Banknote, label: 'Raised a growth round', meta: 'Fintech · London', when: 'Today' },
    { icon: UserRoundCheck, label: 'Appointed a new CISO', meta: 'Banking · Frankfurt', when: 'Yesterday' },
    { icon: UserRoundPlus, label: 'Hiring a new sales team', meta: 'Software · Austin', when: 'This week' },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const active = useCycle(ref, rows.length, 2400);
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col justify-center gap-2.5 px-6 sm:px-10">
      {rows.map((r, i) => {
        const on = i === active;
        return (
          <div
            key={r.label}
            className={`flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 transition-all duration-500 ${
              on ? 'scale-[1.02] shadow-lg shadow-indigo-900/10 ring-indigo-200' : 'opacity-70 ring-slate-200/70'
            }`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <r.icon className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-slate-900">{r.label}</div>
              <div className="truncate text-xs text-slate-500">{r.meta}</div>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-500 ${
                on ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' : 'text-slate-400'
              }`}
            >
              {on ? 'Buying window' : r.when}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** A room of attendees with the buyers picked out, and the details you get for one of them. */
function AttendeeFilter() {
  const buyers = [3, 9, 14, 20];
  const ref = useRef<HTMLDivElement>(null);
  const active = useCycle(ref, buyers.length, 2400);
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center gap-6 px-6 sm:gap-8 sm:px-10">
      <div className="grid shrink-0 grid-cols-6 gap-2 sm:gap-2.5">
        {Array.from({ length: 24 }, (_, i) => {
          const buyer = buyers.includes(i);
          const lit = buyers[active] === i;
          return (
            <span
              key={i}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-500 sm:h-8 sm:w-8 ${
                buyer
                  ? `bg-gradient-to-br from-orange-400 to-rose-500 text-white ${lit ? 'scale-110 ring-4 ring-orange-200' : ''}`
                  : 'bg-white text-slate-300 ring-1 ring-orange-100'
              }`}
            >
              <UserRound className="h-3.5 w-3.5" />
            </span>
          );
        })}
      </div>
      <div className="hidden w-48 shrink-0 rounded-2xl bg-white p-3.5 shadow-lg shadow-orange-900/10 ring-1 ring-orange-100 min-[480px]:block">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
          <BadgeCheck className="h-3.5 w-3.5" />
          Matches your buyer
        </div>
        <div className="mt-2 text-sm font-semibold text-slate-900">Head of Security</div>
        <div className="text-xs text-slate-500">Retail bank</div>
        <div className="mt-2.5 rounded-lg bg-orange-50 px-2 py-1.5 text-[11px] font-medium text-orange-700">
          Intent: moving to the cloud
        </div>
        <div className="mt-2.5 space-y-1 font-mono text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <Mail className="h-3 w-3 text-indigo-500" />
            he•••@•••••.com
          </div>
          <div className="flex items-center gap-1.5">
            <Phone className="h-3 w-3 text-indigo-500" />
            +44 7••• ••• 210
          </div>
        </div>
      </div>
    </div>
  );
}

/** A website review in progress: each problem found flips to fixed in turn, and the speed score climbs with them. */
function SiteReview() {
  const rows = [
    { icon: SearchCheck, issue: 'Search engines told not to follow links', fix: 'Every page indexed' },
    { icon: MonitorSmartphone, issue: 'One long page for every service', fix: 'A page for each service' },
    { icon: Bot, issue: 'Missing from AI assistant answers', fix: 'Cited in AI answers' },
  ];
  const ref = useRef<HTMLDivElement>(null);
  // Step 0 shows the review as found; steps 1-3 fix one row each.
  const step = useCycle(ref, rows.length + 1, 1800);
  const scores = [41, 58, 76, 94];
  const score = scores[step];
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center px-5 sm:px-10">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-lg shadow-sky-900/10 ring-1 ring-sky-100">
        <div className="flex items-center gap-1.5 border-b border-slate-100 px-3.5 py-2">
          <span className="h-2 w-2 rounded-full bg-rose-300" />
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          <span className="ml-2 flex-1 truncate rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500">
            yourcompany.com
          </span>
        </div>
        <ul className="space-y-1.5 p-3">
          {rows.map((r, i) => {
            const fixed = step > i;
            return (
              <li
                key={r.issue}
                className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors duration-500 ${
                  fixed ? 'bg-emerald-50/70' : 'bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${
                    fixed ? 'bg-emerald-100 text-emerald-700' : 'bg-white text-slate-400 ring-1 ring-slate-200'
                  }`}
                >
                  <r.icon className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-700 sm:text-[13px]">
                  {fixed ? r.fix : r.issue}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500 ${
                    fixed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  {fixed ? 'Fixed' : 'Found'}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-3 border-t border-slate-100 px-3.5 py-2.5">
          <Gauge className={`h-4 w-4 shrink-0 ${score >= 90 ? 'text-emerald-600' : 'text-amber-500'}`} />
          <span className="text-xs font-medium text-slate-600">Mobile speed</span>
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
            <span
              className={`absolute inset-y-0 left-0 rounded-full transition-all duration-700 ${
                score >= 90 ? 'bg-emerald-500' : 'bg-amber-400'
              }`}
              style={{ width: `${score}%` }}
            />
          </span>
          <span className="w-6 text-right font-mono text-xs font-semibold text-slate-900">{score}</span>
        </div>
      </div>
    </div>
  );
}

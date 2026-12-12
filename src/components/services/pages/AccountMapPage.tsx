import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  Database,
  FileSpreadsheet,
  Gauge,
  Inbox,
  Lightbulb,
  Link2,
  MessageSquareQuote,
  Radar,
  Search,
  Send,
  ShieldCheck,
  Target,
  UsersRound,
  XCircle,
} from 'lucide-react';
import { accountMap, type ServiceLine } from '../../../content/services';
import { industries } from '../../../content/industries';
import { TOP_ACCOUNTS_HASH } from '../../accounts/AccountsFlow';
import { industryIcon } from '../../usecases/industryStyle';
import { openUseCase, pathToUseCase } from '../../usecases/links';
import { useCycle } from '../../useCycle';
import { FactsStrip, ListCard, SectionHeading, ServiceHero } from '../ServiceParts';
import { Reveal } from '../motion';
import { ease, staggerItem, staggerList } from '../presets';
import AccountMapVisual from '../visuals/AccountMapVisual';

export default function AccountMapPage({ service }: { service: ServiceLine }) {
  return (
    <>
      <ServiceHero
        service={service}
        visual={<AccountMapVisual />}
        secondary={{ label: 'See my top accounts', href: `#${TOP_ACCOUNTS_HASH}`, icon: Search }}
      />
      <FactsStrip service={service} />

      <section id="included" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What you receive"
            title="From your best customers to your next ones."
            text="An Account Map starts with what your past wins have in common, finds the accounts showing those same triggers today, and hands each one to your team ready to act on."
          />
          <IcpStage />
        </div>
      </section>

      <AnatomyStage />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DeliveryStage />
        </div>
      </section>

      <RefreshBand />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <PromiseCard />
          <ListCard icon={XCircle} title="Not included" items={accountMap.notIncluded} tone="muted" delay={0.1} />
        </div>
      </section>

      <MarketsStrip />
    </>
  );
}

function StageLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-display text-sm font-bold text-indigo-600">{n}</span>
      <span className="h-px w-10 bg-indigo-200" />
      <span className="text-sm font-semibold text-slate-500">{title}</span>
    </div>
  );
}

// Example only: the real ranking comes from the client's own past wins.
const triggers = [
  { label: 'New technology leader appointed', w: 0.94 },
  { label: 'Funding round closed', w: 0.82 },
  { label: 'New sites or markets opened', w: 0.7 },
  { label: 'Hiring surge in the buying team', w: 0.58 },
  { label: 'Contract renewal approaching', w: 0.45 },
];

function IcpStage() {
  return (
    <div className="mt-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <StageLabel n="01" title="Define" />
        <h3 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">{accountMap.icp.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{accountMap.icp.text}</p>
        <ul className="mt-6 space-y-3 text-slate-700">
          {[
            'Built from the deals you have already won, not from assumptions',
            'The triggers that came before those deals, ranked by how often they mattered',
            'One page your sales and marketing teams can share',
          ].map((t) => (
            <li key={t} className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
              {t}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="rounded-[28px] bg-white p-6 shadow-[0_40px_80px_-50px_rgba(49,46,129,0.55)] ring-1 ring-slate-200 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Target className="h-4 w-4 text-indigo-600" />
              Ideal customer profile
            </span>
            <span className="text-xs font-medium text-slate-400">Example</span>
          </div>
          <motion.div {...staggerList(0.06)} className="mt-4 flex flex-wrap gap-2">
            {['B2B healthcare', '500 to 5,000 staff', 'UK and Ireland', 'CIO, CTO, Head of IT'].map((c) => (
              <motion.span
                key={c}
                {...staggerItem}
                className="rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 ring-1 ring-indigo-100"
              >
                {c}
              </motion.span>
            ))}
          </motion.div>
          <div className="mt-7 text-sm font-semibold text-slate-900">Buying triggers, ranked</div>
          <ol className="mt-4 space-y-3.5">
            {triggers.map((t, i) => (
              <li key={t.label} className="grid grid-cols-[1.5rem_1fr] items-center gap-3">
                <span className="font-display text-sm font-bold text-slate-400">{i + 1}</span>
                <div>
                  <div className="text-sm font-medium text-slate-700">{t.label}</div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: t.w }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.2 + i * 0.12, ease }}
                      className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </div>
  );
}

const partIcons = [Radar, Lightbulb, Gauge, UsersRound, Send];

/** The five parts of an in-window account, with the matching part of an example account lighting up in turn. */
function AnatomyStage() {
  const ref = useRef<HTMLDivElement>(null);
  const cycle = useCycle(ref, accountMap.accounts.parts.length, 2600);
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? cycle;
  const cardRef = useRef<HTMLDivElement>(null);
  const cardSeen = useInView(cardRef, { once: true, amount: 0.4 });
  const parts = accountMap.accounts.parts;
  const lit = (i: number) =>
    `transition-all duration-500 ${active === i ? 'ring-2 ring-orange-400 shadow-[0_0_0_6px_rgba(251,146,60,0.15)]' : 'ring-1 ring-transparent'}`;

  return (
    <section className="px-2 sm:px-4">
      <div
        ref={ref}
        className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#0c0a24] px-5 py-20 text-white sm:px-10 sm:py-24"
      >
        <div aria-hidden="true" className="absolute -left-40 top-0 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.35),transparent)]" />
        <div aria-hidden="true" className="absolute -bottom-40 right-0 -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.14),transparent)]" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-bold text-violet-300">02</span>
              <span className="h-px w-10 bg-violet-400/40" />
              <span className="text-sm font-semibold text-slate-400">Find</span>
            </div>
            <h3 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1]">
              {accountMap.accounts.title}
            </h3>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">{accountMap.accounts.text}</p>
          </Reveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <motion.ol {...staggerList(0.08)} className="space-y-2.5">
              {parts.map((p, i) => {
                const Icon = partIcons[i];
                const on = active === i;
                return (
                  <motion.li key={p.title} {...staggerItem}>
                    <button
                      type="button"
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(i)}
                      onBlur={() => setHover(null)}
                      className={`flex w-full items-start gap-4 rounded-2xl p-4 text-left transition-all duration-300 ${
                        on ? 'bg-white/10 ring-1 ring-white/20' : 'ring-1 ring-transparent hover:bg-white/5'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          on ? 'bg-gradient-to-br from-orange-400 to-rose-500 text-white' : 'bg-white/10 text-violet-200'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold">{p.title}</span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-slate-400">{p.text}</span>
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </motion.ol>

            <Reveal delay={0.15}>
              <div ref={cardRef} aria-hidden="true" className="rounded-[28px] bg-white p-5 text-slate-900 shadow-2xl shadow-black/40 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
                    HP
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold">Haldane Pay</div>
                    <div className="text-xs text-slate-500">Payments software · 380 staff · London</div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    In window
                  </span>
                </div>
                <div className={`mt-4 rounded-2xl bg-orange-50/70 p-3.5 ${lit(0)}`}>
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <Banknote className="h-4 w-4 text-orange-600" />
                    Raised a Series B to expand into Europe
                  </div>
                  <div className="mt-1 flex items-center gap-3 pl-6 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3 w-3" />2 days ago
                    </span>
                    <span className="flex items-center gap-1 font-medium text-indigo-600">
                      <Link2 className="h-3 w-3" />
                      Press release
                    </span>
                  </div>
                </div>
                <p className={`mt-3 rounded-2xl p-3.5 text-sm leading-relaxed text-slate-600 ${lit(1)}`}>
                  <span className="font-semibold text-slate-900">Why now: </span>
                  The round funds a European launch and a new compliance team, which is when they choose new partners.
                </p>
                <div className={`mt-3 grid grid-cols-2 gap-4 rounded-2xl p-3.5 ${lit(2)}`}>
                  {[
                    { l: 'Fit', v: 0.88 },
                    { l: 'Timing', v: 0.95 },
                  ].map((s) => (
                    <div key={s.l}>
                      <div className="flex justify-between text-xs font-semibold text-slate-500">
                        {s.l}
                        <span className="text-slate-900">{Math.round(s.v * 10)}/10</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-transform duration-1000 ease-out"
                          style={{ transform: `scaleX(${cardSeen ? s.v : 0})` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <ul className={`mt-3 space-y-2 rounded-2xl p-3.5 ${lit(3)}`}>
                  {[
                    { i: 'SO', n: 'Sara O.', r: 'Chief Operating Officer', t: 'Decision maker' },
                    { i: 'DV', n: 'Dev V.', r: 'Head of Compliance', t: 'Champion' },
                    { i: 'KM', n: 'Kate M.', r: 'Chief Financial Officer', t: 'Budget owner' },
                  ].map((c) => (
                    <li key={c.n} className="flex items-center gap-2.5 text-sm">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-[10px] font-bold text-white">
                        {c.i}
                      </span>
                      <span className="font-medium">{c.n}</span>
                      <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="hidden truncate text-xs text-slate-500 sm:inline">{c.r}</span>
                      <span className="ml-auto rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                        {c.t}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className={`mt-3 flex items-start gap-2 rounded-2xl p-3.5 text-sm text-violet-800 ${lit(4)}`}>
                  <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0" />
                  Tie the first message to their European launch and the compliance hires it needs.
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">Illustrative example. Company and people are invented.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const formatIcons = [Database, FileSpreadsheet, Inbox];

function DeliveryStage() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className="lg:order-2">
        <StageLabel n="03" title="Deliver" />
        <h3 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">{accountMap.delivery.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{accountMap.delivery.text}</p>
        <p className="mt-4 leading-relaxed text-slate-600">
          No new tool to learn. The accounts land where your team already works, with every signal, score, contact and
          outreach angle in place.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="lg:order-1">
        <div className="relative rounded-[28px] bg-gradient-to-br from-indigo-50 to-violet-50 p-6 ring-1 ring-indigo-100 sm:p-10">
          <div className="mx-auto flex w-fit items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-lg shadow-indigo-900/10 ring-1 ring-indigo-100">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
              <Radar className="h-[18px] w-[18px]" />
            </span>
            <span className="font-semibold text-slate-900">Your Account Map</span>
          </div>
          <svg viewBox="0 0 300 70" className="mx-auto h-16 w-full max-w-sm" aria-hidden="true">
            {[50, 150, 250].map((x) => (
              <path
                key={x}
                d={`M150 0 C 150 35, ${x} 35, ${x} 70`}
                fill="none"
                stroke="#a5b4fc"
                strokeWidth="2"
                strokeDasharray="5 6"
                className="animate-[dash_1.4s_linear_infinite]"
              />
            ))}
          </svg>
          <motion.ul {...staggerList(0.12, 0.2)} className="grid grid-cols-3 gap-3">
            {accountMap.delivery.formats.map((f, i) => {
              const Icon = formatIcons[i];
              return (
                <motion.li
                  key={f}
                  {...staggerItem}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-white px-2 py-5 text-center shadow-sm ring-1 ring-indigo-100"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-slate-800">{f}</span>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </Reveal>
    </div>
  );
}

function RefreshBand() {
  const weeks = [
    { w: 'Week 1', moved: 4 },
    { w: 'Week 2', moved: 6 },
    { w: 'Week 3', moved: 3 },
    { w: 'Week 4', moved: 5 },
  ];
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="Optional" title={accountMap.refresh.title} text={accountMap.refresh.text} />
          <motion.ul {...staggerList(0.1)} className="mt-8 space-y-3">
            {accountMap.refresh.items.map((t) => (
              <motion.li
                key={t}
                {...staggerItem}
                className="flex items-center gap-3 rounded-2xl bg-white p-4 font-medium text-slate-800 ring-1 ring-slate-200"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 font-display text-lg font-bold text-white">
                  +
                </span>
                {t}
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <Reveal delay={0.1}>
          <div aria-hidden="true" className="rounded-[28px] bg-white p-6 shadow-[0_40px_80px_-50px_rgba(49,46,129,0.5)] ring-1 ring-slate-200 sm:p-8">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-900">Weekly digest</span>
              <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Monitoring
              </span>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-3">
              {weeks.map((wk, wi) => (
                <div key={wk.w} className="flex flex-col items-center">
                  <div className="flex h-36 w-full flex-col-reverse gap-1.5 rounded-2xl bg-slate-50 p-2">
                    {Array.from({ length: wk.moved }, (_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: -16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + wi * 0.25 + i * 0.07, type: 'spring', stiffness: 260, damping: 20 }}
                        className={`h-3.5 rounded-md ${i === wk.moved - 1 ? 'bg-orange-400' : 'bg-indigo-400/80'}`}
                      />
                    ))}
                  </div>
                  <span className="mt-2 text-xs font-semibold text-slate-500">{wk.w}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-indigo-400" />
                Accounts that moved
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-orange-400" />
                New in window
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PromiseCard() {
  return (
    <Reveal className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white sm:p-10">
      <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
      <motion.span
        initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.2 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25"
      >
        <ShieldCheck className="h-7 w-7" />
      </motion.span>
      <div className="relative mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">Quality promise</div>
      <p className="relative mt-3 font-display text-2xl font-semibold leading-snug sm:text-3xl">{accountMap.promise}</p>
    </Reveal>
  );
}

function MarketsStrip() {
  return (
    <section className="border-t border-slate-200 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Use cases"
          title="An Account Map for your market."
          text="The triggers that matter differ from one market to the next. See how an Account Map works in yours."
        />
        <motion.ul {...staggerList(0.05)} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const Icon = industryIcon[ind.icon];
            return (
              <motion.li key={ind.id} {...staggerItem}>
                <a
                  href={pathToUseCase(ind.id)}
                  onClick={(e) => openUseCase(e, ind.id)}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-25px_rgba(49,46,129,0.4)] hover:ring-indigo-200"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-slate-900">{ind.name}</span>
                    <span className="block truncate text-sm text-slate-500">{ind.useCase.title}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-600" />
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  BarChart3,
  Check,
  ClipboardList,
  Compass,
  Crosshair,
  Landmark,
  Target,
  UsersRound,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { marketEntry, type ServiceLine } from '../../../content/services';
import { AddOns, FactsStrip, ListCard, SectionHeading, ServiceHero } from '../ServiceParts';
import { Reveal } from '../motion';
import { ease } from '../presets';
import MarketEntryVisual from '../visuals/MarketEntryVisual';

// What each deliverable covers, as tags, and which phase of the plan it belongs to.
const detail: { icon: LucideIcon; phase: string; tags: string[] }[] = [
  { icon: BarChart3, phase: 'Understand', tags: ['Size', 'Structure', 'Demand drivers', 'Growth', 'Key trends'] },
  { icon: Crosshair, phase: 'Understand', tags: ['Positioning', 'Pricing', 'Strengths', 'Gaps', 'Customer signals'] },
  { icon: UsersRound, phase: 'Understand', tags: ['Who buys', 'How they decide', 'Buying cycle', 'Budget owners'] },
  { icon: Landmark, phase: 'Decide', tags: ['Regulations', 'Compliance', 'Local requirements', 'Barriers'] },
  { icon: Compass, phase: 'Decide', tags: ['Target segments', 'Positioning', 'Pricing approach', 'Channels'] },
  { icon: Target, phase: 'Enter', tags: ['Buying signal', 'Key contacts', '“Why now” note'] },
];

export default function MarketEntryPage({ service }: { service: ServiceLine }) {
  return (
    <>
      <ServiceHero service={service} visual={<MarketEntryVisual />} secondary={{ label: 'See what’s included', href: '#included' }} />
      <FactsStrip service={service} />
      <Journey />
      <PhasesBand />
      <AddOns
        service={service}
        items={marketEntry.addOns}
        text="Keep momentum after you enter: review what is working, keep the account list fresh, or start outreach faster."
      />
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Scope" title="Clear on what’s in, and what isn’t." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <ListCard icon={ClipboardList} title="What you provide" items={marketEntry.clientProvides} tone="positive" />
            <ListCard icon={XCircle} title="Not included" items={marketEntry.notIncluded} tone="muted" delay={0.1} />
          </div>
        </div>
      </section>
    </>
  );
}

/** The six deliverables down a line that fills as the visitor scrolls. */
function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  // The furthest deliverable the visitor has reached, for the checklist beside the line.
  const [reached, setReached] = useState(-1);

  return (
    <section id="included" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What you receive"
          title="Six deliverables. One entry plan."
          text="Everything you need to decide how to enter a new region or segment, and the accounts to start with when you do."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-14">
        <ol ref={ref} className="relative">
          <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 rounded-full bg-slate-200 sm:left-7" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute bottom-6 left-6 top-6 w-0.5 origin-top rounded-full bg-gradient-to-b from-emerald-500 via-teal-500 to-sky-500 sm:left-7"
          />
          {marketEntry.deliverables.map((d, i) => {
            const { icon: Icon, phase, tags } = detail[i];
            const firstOfPhase = i === 0 || detail[i - 1].phase !== phase;
            return (
              <li key={d.title} className="relative pb-8 pl-16 last:pb-0 sm:pl-20">
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-30% 0px -30% 0px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-teal-700/25 ring-4 ring-white sm:h-14 sm:w-14"
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease }}
                  onViewportEnter={() => setReached((r) => Math.max(r, i))}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="group rounded-3xl bg-white p-6 ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_30px_60px_-35px_rgba(15,80,80,0.45)] sm:p-7"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-display text-sm font-bold text-teal-600">{String(i + 1).padStart(2, '0')}</span>
                    {firstOfPhase && (
                      <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 ring-1 ring-teal-100">
                        {phase}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{d.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition-colors duration-300 group-hover:bg-teal-50 group-hover:text-teal-800 group-hover:ring-teal-100"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </li>
            );
          })}
        </ol>

        <aside aria-hidden="true" className="hidden lg:block">
          <div className="sticky top-28 rounded-3xl bg-gradient-to-br from-[#0f3d3a] to-[#11304a] p-6 text-white shadow-[0_30px_60px_-30px_rgba(15,61,58,0.6)]">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">Your entry plan</div>
            <div className="mt-2 font-display text-2xl font-bold">
              {Math.max(0, reached + 1)} of {marketEntry.deliverables.length}
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-transform duration-700"
                style={{ transform: `scaleX(${(reached + 1) / marketEntry.deliverables.length})` }}
              />
            </div>
            <ul className="mt-5 space-y-2.5">
              {marketEntry.deliverables.map((d, i) => {
                const done = i <= reached;
                return (
                  <li key={d.title} className="flex items-center gap-3 text-sm">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                        done ? 'scale-100 bg-emerald-400 text-[#0f3d3a]' : 'scale-90 bg-white/10 text-white/40'
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <span className="text-[10px] font-bold">{i + 1}</span>}
                    </span>
                    <span className={`transition-colors duration-500 ${done ? 'text-white' : 'text-white/45'}`}>{d.title}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
        </div>
      </div>
    </section>
  );
}

/** Understand, decide, enter: the plan in three moves. */
function PhasesBand() {
  const phases = [
    { title: 'Understand', text: 'The market, the competition and the buyer, with evidence.' },
    { title: 'Decide', text: 'Where to play, how to position and price, and what stands in the way.' },
    { title: 'Enter', text: 'Your first 50 accounts, each with a reason to talk now.' },
  ];
  return (
    <section className="px-2 sm:px-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0b2b2a] via-[#0d2f3a] to-[#0f2547] px-6 py-20 text-white sm:px-10 sm:py-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25 [background-image:linear-gradient(rgba(153,246,228,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(153,246,228,0.15)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            dark
            center
            eyebrow="The outcome"
            title="Enter with evidence, a clear strategy and first targets."
          />
          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            <svg aria-hidden="true" viewBox="0 0 1000 20" preserveAspectRatio="none" className="absolute left-[16%] right-[16%] top-7 hidden h-5 w-[68%] md:block">
              <motion.path
                d="M0 10 L1000 10"
                stroke="url(#phase-line)"
                strokeWidth="2"
                strokeDasharray="8 8"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease }}
              />
              <defs>
                <linearGradient id="phase-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
                  <stop offset="0%" stopColor="#5eead4" />
                  <stop offset="100%" stopColor="#7dd3fc" />
                </linearGradient>
              </defs>
            </svg>
            {phases.map((p, i) => (
              <Reveal key={p.title} delay={0.15 + i * 0.15} className="relative text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white font-display text-xl font-bold text-teal-700 shadow-lg shadow-black/30">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-bold">{p.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-slate-300">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Blocks,
  ClipboardList,
  Combine,
  FileBarChart2,
  FileText,
  Globe2,
  LayoutDashboard,
  ListChecks,
  PenLine,
  Radar,
  SlidersHorizontal,
  Sparkles,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { customEngagement, type ServiceLine } from '../../../content/services';
import { FactsStrip, ListCard, SectionHeading, ServiceHero } from '../ServiceParts';
import { Reveal } from '../motion';
import { ease, staggerItem, staggerList } from '../presets';
import CustomVisual from '../visuals/CustomVisual';

const fitIcons: LucideIcon[] = [Sparkles, Combine, SlidersHorizontal];
const customizeStyle: { icon: LucideIcon; tile: string }[] = [
  { icon: Radar, tile: 'from-indigo-500 to-violet-600' },
  { icon: Globe2, tile: 'from-emerald-500 to-teal-600' },
  { icon: PenLine, tile: 'from-orange-500 to-rose-500' },
  { icon: Blocks, tile: 'from-violet-500 to-fuchsia-600' },
];
const formatIcons: LucideIcon[] = [FileText, ListChecks, FileBarChart2, LayoutDashboard];

export default function CustomEngagementPage({ service }: { service: ServiceLine }) {
  return (
    <>
      <ServiceHero service={service} visual={<CustomVisual />} secondary={{ label: 'How it works', href: '#how' }} />
      <FactsStrip service={service} />
      <WhenItFits />
      <Customize />
      <HowItWorks />
      <DeliverablesPricing />
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Scope" title="Every engagement has a written scope." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <ListCard icon={ClipboardList} title="What you provide" items={customEngagement.clientProvides} tone="positive" />
            <ListCard icon={XCircle} title="Not included" items={customEngagement.notIncluded} tone="muted" delay={0.1} />
          </div>
        </div>
      </section>
    </>
  );
}

function WhenItFits() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="When it fits"
          title="When the standard packages aren’t quite right."
          text="Custom Engagement uses the same research, account intelligence, market analysis and content expertise behind our other services, shaped around your goal."
        />
        <motion.ul {...staggerList(0.12)} className="mt-12 grid gap-4 md:grid-cols-3">
          {customEngagement.whenItFits.map((w, i) => {
            const Icon = fitIcons[i];
            return (
              <motion.li
                key={w.title}
                {...staggerItem}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="group relative overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_30px_60px_-35px_rgba(76,29,149,0.45)]"
              >
                <span aria-hidden="true" className="absolute -right-3 -top-6 font-display text-[7rem] font-bold leading-none text-violet-50 transition-colors duration-500 group-hover:text-violet-100">
                  {i + 1}
                </span>
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-md shadow-violet-500/30">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-slate-900">{w.title}</h3>
                <p className="relative mt-1.5 leading-relaxed text-slate-600">{w.text}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

function Customize() {
  return (
    <section className="px-2 sm:px-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#170f33] px-5 py-20 text-white sm:px-10 sm:py-24">
        <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] animate-[drift-a_24s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgba(217,70,239,0.25),transparent)]" />
        <div aria-hidden="true" className="absolute -bottom-40 -left-20 -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.3),transparent)]" />
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            dark
            eyebrow="What we can customise"
            title="Within our expertise, shaped around you."
          />
          <motion.ul {...staggerList(0.1)} className="mt-12 grid gap-4 sm:grid-cols-2">
            {customEngagement.customize.map((c, i) => {
              const { icon: Icon, tile } = customizeStyle[i];
              return (
                <motion.li
                  key={c.title}
                  {...staggerItem}
                  className="group rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.08] sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${tile}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-bold">{c.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {c.items.map((item) => (
                      <li key={item} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-violet-100 ring-1 ring-white/10">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  return (
    <section id="how" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From first call to final walkthrough."
          text="Four clear steps, so you always know what happens next and what it will cost."
        />
        <ol ref={ref} className="relative mt-14 grid gap-8 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 rounded-full bg-slate-200 lg:block" />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: fill }}
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 origin-left rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 lg:block"
          />
          {customEngagement.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease }}
              className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
            >
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white font-display text-xl font-bold text-violet-700 shadow-[0_10px_30px_-10px_rgba(124,58,237,0.5)] ring-1 ring-violet-200">
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-100">
                  {s.meta}
                </span>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function DeliverablesPricing() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="rounded-3xl bg-white p-7 ring-1 ring-slate-200 sm:p-9">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">Deliverables</div>
          <h3 className="mt-3 text-2xl font-bold text-slate-900">{customEngagement.deliverables.text}</h3>
          <motion.ul {...staggerList(0.08)} className="mt-6 grid grid-cols-2 gap-3">
            {customEngagement.deliverables.formats.map((f, i) => {
              const Icon = formatIcons[i];
              return (
                <motion.li key={f} {...staggerItem} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
                  <Icon className="h-5 w-5 shrink-0 text-violet-600" />
                  <span className="text-sm font-semibold text-slate-800">{f}</span>
                </motion.li>
              );
            })}
          </motion.ul>
        </Reveal>
        <Reveal delay={0.1} className="rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-7 text-white sm:p-9">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">Pricing</div>
          <h3 className="mt-3 text-2xl font-bold">Agreed before any work starts.</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {customEngagement.pricing.map((p) => (
              <li key={p.title} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/20">
                <div className="font-semibold">{p.title}</div>
                <div className="mt-1 text-sm leading-relaxed text-violet-100">{p.text}</div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-violet-100">{customEngagement.pricingNote}</p>
        </Reveal>
      </div>
    </section>
  );
}

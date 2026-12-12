import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CalendarRange,
  CheckCircle2,
  FileSearch,
  Lock,
  Mic,
  PenLine,
  RefreshCcw,
  ShieldCheck,
  Signal,
  UserCog,
  UsersRound,
  Briefcase,
  Newspaper,
  Package,
  X,
  type LucideIcon,
} from 'lucide-react';
import { executiveContent, type ServiceLine } from '../../../content/services';
import { AddOns, FactsStrip, SectionHeading, ServiceHero } from '../ServiceParts';
import { CountUp, Reveal } from '../motion';
import { ease, staggerItem, staggerList } from '../presets';
import ExecutiveContentVisual from '../visuals/ExecutiveContentVisual';

const setupIcons: LucideIcon[] = [Mic, FileSearch, Signal, UserCog];
const monthlyIcons: LucideIcon[] = [PenLine, RefreshCcw, CalendarRange];
const ruleIcons: LucideIcon[] = [Lock, UsersRound, ShieldCheck];
const mixIcons: LucideIcon[] = [Package, Briefcase, UsersRound, Newspaper];

export default function ExecutiveContentPage({ service }: { service: ServiceLine }) {
  return (
    <>
      <ServiceHero
        service={service}
        visual={<ExecutiveContentVisual />}
        secondary={{ label: 'See what’s included', href: '#included' }}
      />
      <FactsStrip service={service} />
      <Process />
      <Topics />
      <CompanyPage />
      <AddOns service={service} items={executiveContent.addOns} />
      <Rules />
    </>
  );
}

function Process() {
  return (
    <section id="included" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What you receive"
          title="From your voice to your buyers’ feed."
          text="We start by learning how each leader thinks and speaks. Then, every month, we turn that into posts your buyers will recognise as theirs."
        />

        <div className="mt-14">
          <Reveal className="flex items-center gap-3">
            <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">One-time setup</span>
            <span className="h-px flex-1 bg-gradient-to-r from-slate-300 to-transparent" />
          </Reveal>
          <motion.ol {...staggerList(0.1)} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {executiveContent.setup.map((step, i) => {
              const Icon = setupIcons[i];
              return (
                <motion.li
                  key={step.title}
                  {...staggerItem}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="group relative rounded-3xl bg-white p-6 ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_30px_60px_-35px_rgba(30,58,138,0.45)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl font-bold text-slate-100 transition-colors duration-300 group-hover:text-blue-100">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>

        <div className="mt-14">
          <Reveal className="flex items-center gap-3">
            <span className="rounded-full bg-gradient-to-r from-sky-500 to-blue-700 px-3 py-1 text-xs font-semibold text-white">
              Every month, per executive
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent" />
          </Reveal>
          <motion.ul {...staggerList(0.12)} className="mt-6 grid gap-4 md:grid-cols-3">
            {executiveContent.monthly.map((m, i) => {
              const Icon = monthlyIcons[i];
              return (
                <motion.li
                  key={m.title}
                  {...staggerItem}
                  className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1c3f] to-[#13306b] p-7 text-white"
                >
                  <Icon aria-hidden="true" className="absolute -right-4 -top-4 h-28 w-28 text-white/[0.06]" />
                  <CountUp value={m.value} className="block font-display text-5xl font-bold tracking-tight" />
                  <h3 className="mt-3 text-lg font-bold">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-sky-100/80">{m.text}</p>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

// Examples, to show the difference in kind.
const generic = ['Five lessons from my morning routine', 'Why culture eats strategy for breakfast', 'Humbled to share some news…'];
const signalLed = [
  'What the new reporting rules mean for mid-size lenders, and what to do first',
  'Why IT leaders are pausing cloud spend this year, and what would change their mind',
  'The three questions every CFO asked me this quarter about vendor consolidation',
];

function Topics() {
  return (
    <section className="px-2 sm:px-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#0b1530] px-5 py-20 text-white sm:px-10 sm:py-24">
        <div aria-hidden="true" className="absolute -right-32 -top-32 -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.25),transparent)]" />
        <div className="mx-auto max-w-7xl">
          <SectionHeading dark eyebrow="What we write about" title={executiveContent.topics} />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
                <X className="h-4 w-4" />
                Generic thought leadership
              </div>
              <ul className="mt-5 space-y-3">
                {generic.map((g, i) => (
                  <li key={g} className="relative overflow-hidden rounded-2xl bg-white/[0.04] px-4 py-3.5 text-slate-400">
                    {g}
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.2, ease }}
                      className="absolute left-4 right-4 top-1/2 h-px origin-left bg-slate-500"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15} className="rounded-3xl bg-gradient-to-br from-sky-500/15 to-blue-600/10 p-6 ring-1 ring-sky-300/30 sm:p-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
                <CheckCircle2 className="h-4 w-4" />
                Buyer concerns and market signals
              </div>
              <motion.ul {...staggerList(0.18, 0.5)} className="mt-5 space-y-3">
                {signalLed.map((t) => (
                  <motion.li
                    key={t}
                    {...staggerItem}
                    className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3.5 font-medium text-slate-900 shadow-lg shadow-black/20"
                  >
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                    {t}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          </div>
          <p className="mt-6 text-sm text-slate-500">Example topics, for illustration.</p>
        </div>
      </div>
    </section>
  );
}

function CompanyPage() {
  const { companyPage } = executiveContent;
  return (
    <section className="pt-20 sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Add-on"
            title={companyPage.title}
            text={`${companyPage.text} A mix of product, customer, hiring and industry content, so the company page supports what your leaders say.`}
          />
          <Reveal delay={0.1} className="mt-8 flex items-center gap-3 text-slate-700">
            <Building2 className="h-5 w-5 text-blue-600" />
            <span className="font-medium">Leaders and company, telling one consistent story.</span>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[420px]">
            <div className="absolute inset-[14%] animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-blue-200" />
            <div className="absolute inset-[30%] flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-700 text-center text-white shadow-[0_30px_60px_-20px_rgba(37,99,235,0.6)]">
              <CountUp value="12–15" className="font-display text-4xl font-bold sm:text-5xl" />
              <span className="mt-1 text-xs font-semibold text-sky-100">posts a month</span>
            </div>
            {companyPage.mix.map((m, i) => {
              const Icon = mixIcons[i];
              const pos = ['left-1/2 top-0 -translate-x-1/2', 'right-0 top-1/2 -translate-y-1/2', 'bottom-0 left-1/2 -translate-x-1/2', 'left-0 top-1/2 -translate-y-1/2'][i];
              return (
                <span key={m} className={`absolute ${pos}`}>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 220, damping: 16 }}
                    className="block"
                  >
                    <span
                      className="flex animate-[float_5s_ease-in-out_infinite] items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-lg shadow-blue-900/10 ring-1 ring-blue-100"
                      style={{ animationDelay: `${i * 0.6}s` }}
                    >
                      <Icon className="h-4 w-4 text-blue-600" />
                      {m}
                    </span>
                  </motion.span>
                </span>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Rules() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How we work together" title="A few rules that protect quality." />
        <motion.ul {...staggerList(0.1)} className="mt-10 grid gap-4 md:grid-cols-3">
          {executiveContent.rules.map((r, i) => {
            const Icon = ruleIcons[i];
            return (
              <motion.li key={r.title} {...staggerItem} className="rounded-3xl bg-white p-7 ring-1 ring-slate-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{r.title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{r.text}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

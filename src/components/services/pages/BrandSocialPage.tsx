import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  CalendarCheck2,
  Check,
  ClipboardCheck,
  Hash,
  ImageIcon,
  Palette,
  Send,
  type LucideIcon,
} from 'lucide-react';
import { brandSocial, type ServiceLine } from '../../../content/services';
import { useCycle } from '../../useCycle';
import { AddOns, FactsStrip, SectionHeading, ServiceHero } from '../ServiceParts';
import { CountUp, Reveal } from '../motion';
import { staggerItem, staggerList } from '../presets';
import BrandSocialVisual from '../visuals/BrandSocialVisual';

const setupIcons: LucideIcon[] = [ClipboardCheck, ImageIcon, Palette];
const monthlyIcons: LucideIcon[] = [Hash, CalendarCheck2, Send, BarChart3];

export default function BrandSocialPage({ service }: { service: ServiceLine }) {
  return (
    <>
      <ServiceHero service={service} visual={<BrandSocialVisual />} secondary={{ label: 'See what’s included', href: '#included' }} />
      <FactsStrip service={service} />
      <Setup />
      <Monthly />
      <AddOns service={service} items={brandSocial.addOns} />
      <WhoFor />
    </>
  );
}

function Setup() {
  return (
    <section id="included" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Setup · one time"
          title="First, a page that looks like a real business."
          text="Before the first post goes out, we make sure everything a customer sees when they land on your page is complete, current and on brand."
        />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <motion.ol {...staggerList(0.12)} className="space-y-4">
            {brandSocial.setup.map((s, i) => {
              const Icon = setupIcons[i];
              return (
                <motion.li key={s.title} {...staggerItem} className="flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
          <Reveal delay={0.1}>
            <BeforeAfter />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// What the page audit checks, and the state before and after setup. Illustrative.
const audit = [
  { item: 'Cover image', before: 'Missing', after: 'On brand' },
  { item: 'Profile picture', before: 'Low resolution', after: 'Sharp, current logo' },
  { item: 'Bio and description', before: 'Two lines, out of date', after: 'Clear and complete' },
  { item: 'Opening hours', before: 'Not listed', after: 'Listed and current' },
  { item: 'Contact details', before: 'Old phone number', after: 'Checked and working' },
  { item: 'Last post', before: '8 months ago', after: 'This week' },
];

/** The page audit as a simple report: each item, how it was and how it is after setup. Rows settle in one by one. */
function BeforeAfter() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-[24px] bg-white shadow-[0_40px_80px_-50px_rgba(15,23,42,0.45)] ring-1 ring-slate-200">
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Example page audit</p>
          <p className="mt-0.5 font-semibold text-slate-900">Your business page</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
          6 of 6 fixed
        </span>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-x-4 border-b border-slate-100 bg-slate-50 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
        <span>Item</span>
        <span>Before</span>
        <span>After setup</span>
      </div>
      <motion.ul {...staggerList(0.12)}>
        {audit.map((a) => (
          <motion.li
            key={a.item}
            {...staggerItem}
            className="grid grid-cols-[1.1fr_1fr_1fr] items-center gap-x-4 border-b border-slate-100 px-6 py-3.5 text-sm last:border-0"
          >
            <span className="font-medium text-slate-900">{a.item}</span>
            <span className="text-slate-400 line-through decoration-slate-300">{a.before}</span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <Check className="h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
              {a.after}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

// Days in a four-week month with a post, and which have already gone out. Illustrative.
const scheduled = [0, 2, 4, 6, 8, 9, 11, 13, 15, 16, 18, 20, 22, 25];

function Monthly() {
  const ref = useRef<HTMLDivElement>(null);
  const published = useCycle(ref, scheduled.length + 4, 450);
  return (
    <section className="px-2 sm:px-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-slate-950 px-5 py-20 text-white sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <SectionHeading
              dark
              eyebrow="Every month"
              title="Then, a page that posts like one."
              text="A steady rhythm of on-brand posts, planned in advance and published for you, so your page stays active without taking your time."
            />
            <motion.ul {...staggerList(0.1)} className="mt-10 grid gap-3 sm:grid-cols-2">
              {brandSocial.monthly.map((m, i) => {
                const Icon = monthlyIcons[i];
                return (
                  <motion.li key={m.title} {...staggerItem} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-indigo-300" />
                      <CountUp value={m.value} className="font-display text-2xl font-bold text-white" />
                    </div>
                    <h3 className="mt-3 font-semibold">{m.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-indigo-100/70">{m.text}</p>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>

          <Reveal delay={0.1}>
            <div ref={ref} aria-hidden="true" className="rounded-[28px] bg-white p-5 text-slate-900 shadow-2xl shadow-black/40 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-semibold">This month’s calendar</span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  On schedule
                </span>
              </div>
              <div className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                  <span key={d} className="text-center text-[10px] font-semibold uppercase text-slate-400">
                    {d}
                  </span>
                ))}
                {Array.from({ length: 28 }, (_, day) => {
                  const idx = scheduled.indexOf(day);
                  const has = idx >= 0;
                  const done = has && idx < published;
                  return (
                    <span
                      key={day}
                      className={`relative flex aspect-square flex-col items-center justify-center rounded-xl text-xs font-semibold transition-all duration-500 ${
                        done
                          ? 'bg-slate-900 text-white'
                          : has
                            ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                            : 'bg-slate-50 text-slate-300'
                      }`}
                    >
                      {day + 1}
                      {done && <Check className="absolute bottom-1 h-2.5 w-2.5" strokeWidth={3} />}
                    </span>
                  );
                })}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded bg-indigo-100 ring-1 ring-indigo-200" />
                  Scheduled
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded bg-slate-900" />
                  Published
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WhoFor() {
  const kinds = ['Clinics and practices', 'Restaurants and cafés', 'Retail stores', 'Gyms and studios', 'Schools and academies', 'Local service firms'];
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <SectionHeading
          eyebrow="Who it’s for"
          title="Businesses with local or consumer reach."
          text="For businesses whose customers look them up on Facebook and other social pages before they visit, call or buy."
        />
        <motion.ul {...staggerList(0.06)} className="flex flex-wrap gap-3">
          {kinds.map((k) => (
            <motion.li
              key={k}
              {...staggerItem}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-slate-800 shadow-sm ring-1 ring-slate-200"
            >
              <span className="h-2 w-2 rounded-full bg-slate-900" />
              {k}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

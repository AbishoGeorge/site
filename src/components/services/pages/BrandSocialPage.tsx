import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  CalendarCheck2,
  Check,
  ClipboardCheck,
  Hash,
  ImageIcon,
  MapPin,
  Palette,
  Phone,
  Send,
  Store,
  type LucideIcon,
} from 'lucide-react';
import { brandSocial, type ServiceLine } from '../../../content/services';
import { useCycle } from '../../useCycle';
import { AddOns, FactsStrip, SectionHeading, ServiceHero } from '../ServiceParts';
import { CountUp, Reveal } from '../motion';
import { ease, staggerItem, staggerList } from '../presets';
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
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/25">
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

/** The same page before and after setup, switching back and forth. */
function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const after = useCycle(ref, 2, 3200) === 1;
  return (
    <div ref={ref} aria-hidden="true" className="relative">
      <div className="mb-4 flex justify-center">
        <div className="relative flex rounded-full bg-slate-100 p-1 text-sm font-semibold">
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-white shadow ${after ? 'right-1' : 'left-1'}`}
          />
          <span className={`relative w-24 py-1.5 text-center transition-colors ${after ? 'text-slate-400' : 'text-slate-900'}`}>Before</span>
          <span className={`relative w-24 py-1.5 text-center transition-colors ${after ? 'text-orange-600' : 'text-slate-400'}`}>After</span>
        </div>
      </div>
      <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-45px_rgba(154,52,18,0.5)] ring-1 ring-slate-200">
        <div className="relative h-28 overflow-hidden sm:h-32">
          <div className="absolute inset-0 bg-slate-200" />
          <motion.div
            initial={false}
            animate={{ opacity: after ? 1 : 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-gradient-to-r from-orange-400 via-rose-400 to-fuchsia-500"
          >
            <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:14px_14px]" />
          </motion.div>
          {!after && (
            <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-slate-400">No cover image</span>
          )}
        </div>
        <div className="px-5 pb-6 sm:px-6">
          <div className="relative -mt-9 flex items-end gap-3">
            <span
              className={`flex h-[72px] w-[72px] items-center justify-center rounded-2xl ring-4 ring-white transition-all duration-500 ${
                after ? 'bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg' : 'bg-slate-300 text-slate-400'
              }`}
            >
              <Store className="h-8 w-8" />
            </span>
          </div>
          <div className="mt-3 font-semibold text-slate-900">Your business</div>
          <AnimatePresence mode="wait">
            {after ? (
              <motion.div
                key="after"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="mt-2 space-y-1.5 text-sm text-slate-600"
              >
                <p>Fresh, local and open seven days. Order ahead or visit us on the high street.</p>
                <p className="flex items-center gap-1.5 text-xs">
                  <MapPin className="h-3.5 w-3.5 text-orange-500" /> 12 High Street · Open today 8am to 6pm
                </p>
                <p className="flex items-center gap-1.5 text-xs">
                  <Phone className="h-3.5 w-3.5 text-orange-500" /> Contact details up to date
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="before"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-2 space-y-2"
              >
                <div className="h-3 w-3/4 rounded bg-slate-100" />
                <div className="h-3 w-1/2 rounded bg-slate-100" />
                <p className="text-xs text-slate-400">Last post: 8 months ago</p>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {['from-orange-400 to-rose-500', 'from-amber-300 to-orange-500', 'from-rose-400 to-fuchsia-500', 'from-orange-500 to-amber-400'].map(
              (g, i) => (
                <motion.span
                  key={g}
                  initial={false}
                  animate={{ opacity: after ? 1 : 0.25, scale: after ? 1 : 0.9 }}
                  transition={{ duration: 0.4, delay: after ? 0.15 + i * 0.08 : 0 }}
                  className={`aspect-square rounded-xl ${after ? `bg-gradient-to-br ${g}` : 'bg-slate-200'}`}
                />
              )
            )}
          </div>
        </div>
      </div>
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
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#1d120e] px-5 py-20 text-white sm:px-10 sm:py-24">
        <div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.3),transparent)]" />
        <div aria-hidden="true" className="absolute -bottom-40 right-0 -z-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(244,63,94,0.2),transparent)]" />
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
                      <Icon className="h-5 w-5 text-orange-300" />
                      <CountUp value={m.value} className="font-display text-2xl font-bold text-white" />
                    </div>
                    <h3 className="mt-3 font-semibold">{m.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-orange-100/70">{m.text}</p>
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
                          ? 'bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/30'
                          : has
                            ? 'bg-orange-50 text-orange-700 ring-1 ring-orange-200'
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
                  <span className="h-2.5 w-2.5 rounded bg-orange-100 ring-1 ring-orange-200" />
                  Scheduled
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded bg-gradient-to-br from-orange-500 to-rose-500" />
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
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-orange-500 to-rose-500" />
              {k}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

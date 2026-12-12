import { useState, type MouseEvent } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { brand, demoHref } from '../brand';
import { faqCategories, faqs, type FaqCategory } from '../content/faqs';
import { Aurora, GridBackdrop, SectionLabel, Spotlight } from './ui/fx';
import { PrimaryLink } from './services/parts';

const ease = [0.22, 1, 0.36, 1] as const;
const pillSpring = { type: 'spring', bounce: 0, duration: 0.5 } as const;

type Filter = 'All' | FaqCategory;
const filters: Filter[] = ['All', ...faqCategories];

const countFor = (filter: Filter) =>
  filter === 'All' ? faqs.length : faqs.filter((f) => f.categories.includes(filter)).length;

/** The dark "Still have questions?" card. Sits in the sticky column on wide screens and under the list on narrow ones. */
function StillCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-[0_30px_60px_-30px_rgba(30,27,75,0.6)] ring-1 ring-white/10 sm:p-7 ${className}`}
    >
      <Aurora grid={false} />
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-300">Still have questions?</p>
      <p className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
        Ask us about your own market.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        Book a 20-minute call and the {brand.tm} team will answer them with real accounts from the market you sell into.
      </p>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <PrimaryLink href={demoHref} external light>
          Book a demo
        </PrimaryLink>
        <a
          href={`mailto:${brand.email}`}
          className="group inline-flex min-w-0 items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        >
          <Mail className="h-4 w-4 shrink-0 text-violet-300" />
          <span className="break-all underline-offset-4 group-hover:underline">{brand.email}</span>
        </a>
      </div>
    </div>
  );
}

/** The plus that folds into a minus: the upright bar collapses while the whole mark turns half a circle. */
function ToggleIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 transition-colors duration-300 ${
        open
          ? 'bg-slate-900 text-white ring-slate-900'
          : 'bg-white text-slate-600 ring-slate-200 group-hover/q:text-indigo-600 group-hover/q:ring-indigo-300'
      }`}
    >
      <motion.span
        initial={false}
        animate={{ rotate: open ? 180 : 0 }}
        transition={{ duration: 0.45, ease }}
        className="grid h-3.5 w-3.5 place-items-center"
      >
        <span className="h-[1.5px] w-3.5 rounded-full bg-current [grid-area:1/1]" />
        <motion.span
          initial={false}
          animate={{ scaleY: open ? 0 : 1, opacity: open ? 0 : 1 }}
          transition={{ duration: 0.3, ease }}
          className="h-3.5 w-[1.5px] rounded-full bg-current [grid-area:1/1]"
        />
      </motion.span>
    </span>
  );
}

export default function FAQ() {
  // Every question starts closed; nothing opens until the visitor asks for it.
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>('All');

  const visible = faqs
    .map((f, i) => ({ ...f, i }))
    .filter((f) => filter === 'All' || f.categories.includes(filter));

  const choose = (next: Filter, e: MouseEvent<HTMLButtonElement>) => {
    if (next === filter) return;
    setFilter(next);
    setOpen(null);
    // On narrow screens the tabs scroll sideways; bring the chosen one into view.
    e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };

  return (
    <section id="faq" className="relative isolate scroll-mt-24 border-y border-slate-200 bg-slate-50 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <GridBackdrop />
        <div className="absolute -left-40 top-24 h-80 w-80 rounded-full bg-indigo-300/20 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-300/20 blur-[110px]" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-8 xl:gap-24">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease }}
          >
            <SectionLabel index="07" label="FAQ" />
            <h2 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
              Questions teams{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 bg-clip-text text-transparent">
                ask first.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
              Straight answers on what {brand.tm} does, how the account intelligence works, and what working with us
              looks like.
            </p>
          </motion.div>

          <LayoutGroup id="faq-filters">
            <motion.div
              layoutScroll
              role="group"
              aria-label="Filter questions by topic"
              className="-mx-4 mt-8 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
            >
              <div className="flex w-max gap-2 lg:w-auto lg:flex-wrap">
                {filters.map((f) => {
                  const active = f === filter;
                  return (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={active}
                      aria-controls="faq-list"
                      onClick={(e) => choose(f, e)}
                      className={`relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                        active
                          ? 'text-white'
                          : 'bg-white/80 text-slate-600 ring-1 ring-slate-200 hover:text-slate-900 hover:ring-slate-300'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="faq-filter-pill"
                          transition={pillSpring}
                          className="absolute inset-0 rounded-full bg-slate-900 shadow-[0_10px_24px_-10px_rgba(49,46,129,0.6)]"
                        />
                      )}
                      <span className="relative">{f}</span>
                      <span
                        className={`relative font-mono text-[10px] tabular-nums transition-colors duration-300 ${
                          active ? 'text-violet-200' : 'text-slate-400'
                        }`}
                      >
                        {String(countFor(f)).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </LayoutGroup>

          <StillCard className="mt-10 hidden lg:block" />
        </div>

        <div className="min-w-0">
          <p className="sr-only" aria-live="polite">
            {filter === 'All' ? `Showing all ${visible.length} questions` : `Showing ${visible.length} questions about ${filter}`}
          </p>
          <ul id="faq-list" className="relative flex flex-col gap-3">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((f) => {
                const isOpen = open === f.i;
                return (
                  <motion.li
                    key={f.q}
                    layout="position"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.45, ease }}
                  >
                    <Spotlight
                      className={`rounded-2xl ring-1 transition-[background-color,box-shadow] duration-300 ${
                        isOpen
                          ? 'bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_28px_56px_-30px_rgba(49,46,129,0.35)] ring-slate-200'
                          : 'bg-white/60 ring-slate-200/70 hover:bg-white'
                      }`}
                    >
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ scaleY: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
                        transition={{ duration: 0.45, ease }}
                        style={{ originY: 0 }}
                        className="pointer-events-none absolute bottom-5 left-0 top-5 w-[3px] rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-violet-400"
                      />
                      <button
                        id={`faq-q-${f.i}`}
                        type="button"
                        onClick={() => setOpen(isOpen ? null : f.i)}
                        className="group/q grid w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:gap-5 sm:px-7 sm:py-6"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${f.i}`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums tracking-wider transition-colors duration-300 ${
                            isOpen ? 'text-indigo-600' : 'text-indigo-500/70 group-hover/q:text-indigo-600'
                          }`}
                        >
                          {String(f.i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
                          {f.q}
                        </span>
                        <ToggleIcon open={isOpen} />
                      </button>
                      {/* Every answer is always in the page, so it can be read without opening it; closed ones fold away. */}
                      <motion.div
                        id={`faq-${f.i}`}
                        initial={false}
                        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                        transition={{ duration: 0.4, ease }}
                        className="overflow-hidden"
                        aria-hidden={!isOpen}
                      >
                        <p className="max-w-2xl pb-6 pl-5 pr-5 leading-relaxed text-slate-600 sm:pb-7 sm:pl-[4.75rem] sm:pr-16">
                          {f.a}
                        </p>
                      </motion.div>
                    </Spotlight>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          <StillCard className="mt-10 lg:hidden" />
        </div>
      </div>
    </section>
  );
}

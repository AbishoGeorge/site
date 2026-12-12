import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, Banknote, Building2, Link2, MessageSquareQuote, UserRoundCheck } from 'lucide-react';
import { useCycle } from '../../useCycle';
import { ease } from '../presets';

// Invented companies and people, to show the shape of an account in the map.
const accounts = [
  {
    initials: 'NH',
    name: 'Northvale Health',
    meta: 'Private hospital group · 2,400 staff',
    icon: UserRoundCheck,
    signal: 'Appointed a new Chief Information Officer',
    when: '4 days ago',
    source: 'Company news',
    why: 'New technology leaders review suppliers in their first 90 days.',
    fit: 0.92,
    timing: 0.84,
    contacts: ['RK', 'AL', 'MS'],
    angle: 'Open with their first-100-days priorities.',
    dot: 14,
  },
  {
    initials: 'CL',
    name: 'Corrin Logistics',
    meta: '3PL and warehousing · 1,100 staff',
    icon: Building2,
    signal: 'Opened two new distribution hubs',
    when: '1 week ago',
    source: 'Regional press',
    why: 'New sites need systems, partners and people within months.',
    fit: 0.86,
    timing: 0.9,
    contacts: ['JT', 'PN', 'EW'],
    angle: 'Lead with go-live risk at the new hubs.',
    dot: 31,
  },
  {
    initials: 'HP',
    name: 'Haldane Pay',
    meta: 'Payments software · 380 staff',
    icon: Banknote,
    signal: 'Raised a Series B to expand into Europe',
    when: '2 days ago',
    source: 'Press release',
    why: 'Fresh funding with a hiring plan across sales and compliance.',
    fit: 0.88,
    timing: 0.95,
    contacts: ['SO', 'DV', 'KM'],
    angle: 'Tie the outreach to their European launch.',
    dot: 47,
  },
];

const COLS = 10;
const ROWS = 6;
// A few accounts besides the highlighted ones look warm: a fixed pattern, so the server and browser draw the same.
const warm = new Set([5, 22, 38, 52, 9, 44]);

/** A radar sweeping a map of accounts, and the brief for the account it lights up. */
export default function AccountMapVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useCycle(ref, accounts.length, 3800);
  const a = accounts[active];

  return (
    <div ref={ref} className="relative mx-auto h-[440px] w-full max-w-[560px] sm:h-[480px]" aria-hidden="true">
      {/* The map */}
      <div className="absolute inset-x-0 top-0 h-[300px] overflow-hidden rounded-[28px] bg-slate-950 shadow-[0_40px_80px_-40px_rgba(30,27,75,0.7)] ring-1 ring-white/10 sm:h-[320px]">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(165,180,252,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(165,180,252,0.18)_1px,transparent_1px)] [background-size:32px_32px]" />
        {/* Radar sweep */}
        <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2">
          <div className="h-full w-full animate-[spin_7s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,rgba(129,140,248,0.0)_0deg,rgba(129,140,248,0.0)_300deg,rgba(129,140,248,0.35)_360deg)]" />
        </div>
        {[120, 220, 320].map((r) => (
          <span
            key={r}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-indigo-300/15"
            style={{ width: r * 2, height: r * 2 }}
          />
        ))}
        <div
          className="absolute inset-x-8 top-14 grid gap-y-7 sm:gap-y-8"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: COLS * ROWS }, (_, i) => {
            const lit = i === a.dot;
            const isWarm = warm.has(i);
            return (
              <span key={i} className="relative flex justify-center">
                <span
                  className={`h-2 w-2 rounded-full transition-all duration-700 ${
                    lit ? 'scale-150 bg-indigo-400' : isWarm ? 'bg-indigo-400/80' : 'bg-indigo-200/25'
                  }`}
                />
                {lit && (
                  <>
                    <span className="absolute -top-1 h-4 w-4 animate-ping rounded-full bg-indigo-400/60" />
                    <span className="absolute -top-3 h-8 w-8 rounded-full ring-2 ring-indigo-300/40" />
                  </>
                )}
              </span>
            );
          })}
        </div>
        <div className="absolute left-5 top-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-200/80">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Scanning your market
        </div>
      </div>

      {/* The account brief */}
      <div className="absolute inset-x-3 bottom-0 sm:inset-x-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={a.name}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.5, ease }}
            className="rounded-3xl bg-white p-4 shadow-[0_30px_70px_-30px_rgba(30,27,75,0.55)] ring-1 ring-indigo-100 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-sm font-bold text-white">
                {a.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-slate-900">{a.name}</div>
                <div className="truncate text-xs text-slate-500">{a.meta}</div>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                In window
              </span>
            </div>

            <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-indigo-50/70 p-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 ring-1 ring-indigo-100">
                <a.icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 text-sm">
                <div className="font-semibold text-slate-900">{a.signal}</div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                  <span>{a.when}</span>
                  <span className="flex items-center gap-1 font-medium text-indigo-600">
                    <Link2 className="h-3 w-3" />
                    {a.source}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
              <span className="font-semibold text-slate-900">Why now: </span>
              {a.why}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { label: 'Fit', v: a.fit },
                { label: 'Timing', v: a.timing },
              ].map((s, i) => (
                <div key={s.label}>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    {s.label}
                    <span className="text-slate-900">{Math.round(s.v * 10)}/10</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: s.v }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.1, ease }}
                      className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-indigo-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-3">
              <div className="flex -space-x-1">
                {a.contacts.map((c, i) => (
                  <motion.span
                    key={c}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.08 }}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-indigo-500 text-[10px] font-bold text-white ring-2 ring-white"
                  >
                    {c}
                  </motion.span>
                ))}
              </div>
              <div className="flex min-w-0 items-center gap-1 text-xs font-medium text-slate-600">
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span className="truncate">Decision maker, champion, budget owner</span>
              </div>
            </div>
            <div className="mt-2.5 hidden items-center gap-1.5 text-xs font-medium text-indigo-700 sm:flex">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              {a.angle}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

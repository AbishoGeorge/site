import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, FileText, Globe2, PenLine, Radar, Search } from 'lucide-react';
import { useCycle } from '../../useCycle';
import { ease } from '../presets';

// A custom plan, written down as a scope. Illustrative.
const deliverables = [
  { icon: Radar, label: 'Account research', note: '40 accounts in two regions' },
  { icon: Search, label: 'Competitor deep dive', note: 'Three named competitors' },
  { icon: Globe2, label: 'Market research', note: 'Size, buyers and entry conditions' },
  { icon: PenLine, label: 'Launch content', note: 'Posts for two executives' },
];

const milestones = ['Discovery', 'Scope', 'Delivery', 'Review'];

/** A written scope filling in: the goal, the deliverables, the milestones and a fixed price. */
export default function CustomVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const tick = useCycle(ref, 8, 1100);
  const shown = reduce ? deliverables.length : Math.min(deliverables.length, tick + 1);
  const step = reduce ? 3 : Math.max(0, Math.min(3, tick - 3));

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto w-full max-w-[540px]">
      <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_40px_80px_-45px_rgba(15,23,42,0.5)] ring-1 ring-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Example written scope</p>
              <p className="font-semibold text-slate-900">Expansion into two new regions</p>
            </div>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">Draft for review</span>
        </div>

        <div className="space-y-5 px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Goal</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              Know which regions to enter first, and start each with named accounts and visible leaders.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Deliverables</p>
            <ul className="mt-2 divide-y divide-slate-100 rounded-xl ring-1 ring-slate-200">
              {deliverables.map((d, i) => {
                const Icon = d.icon;
                const on = i < shown;
                return (
                  <motion.li
                    key={d.label}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0.35 }}
                    transition={{ duration: 0.4, ease }}
                    className="flex items-center gap-3 px-3.5 py-2.5"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-slate-500" />
                    <span className="flex-1 text-sm font-medium text-slate-900">{d.label}</span>
                    <span className="hidden text-xs text-slate-500 sm:block">{d.note}</span>
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        on ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-transparent'
                      }`}
                    >
                      <Check className="h-2.5 w-2.5" strokeWidth={4} />
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Milestones</p>
            <div className="relative mt-3">
              <div className="absolute left-2 right-2 top-[7px] h-0.5 rounded bg-slate-200" />
              <motion.div
                className="absolute left-2 top-[7px] h-0.5 rounded bg-indigo-600"
                initial={false}
                animate={{ width: `calc(${(step / 3) * 100}% - ${(step / 3) * 16}px)` }}
                transition={{ duration: 0.6, ease }}
              />
              <ol className="relative flex justify-between">
                {milestones.map((m, i) => (
                  <li key={m} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`h-4 w-4 rounded-full border-2 bg-white transition-colors duration-300 ${
                        i <= step ? 'border-indigo-600' : 'border-slate-300'
                      }`}
                    />
                    <span className={`text-[11px] font-medium ${i <= step ? 'text-slate-900' : 'text-slate-400'}`}>{m}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4">
          <span className="text-sm text-slate-600">Price</span>
          <span className="text-sm font-semibold text-slate-900">Fixed, agreed before work starts</span>
        </div>
      </div>
    </div>
  );
}

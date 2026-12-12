import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, FileSignature, Globe2, PenLine, Radar, Search } from 'lucide-react';
import { useCycle } from '../../useCycle';
import { ease } from '../presets';

// The building blocks of a custom plan, each drifting in from its own side before locking into place.
const modules = [
  { icon: Radar, label: 'Account research', tile: 'from-indigo-500 to-violet-600', from: { x: -120, y: -70, r: -10 } },
  { icon: Search, label: 'Competitor deep dive', tile: 'from-emerald-500 to-teal-600', from: { x: 120, y: -80, r: 8 } },
  { icon: Globe2, label: 'Market research', tile: 'from-sky-500 to-blue-600', from: { x: -130, y: 80, r: 9 } },
  { icon: PenLine, label: 'Launch content', tile: 'from-orange-500 to-rose-500', from: { x: 130, y: 70, r: -8 } },
];

const steps = ['Discovery', 'Scope', 'Delivery', 'Review'];

/** Separate pieces of expertise snapping together into one plan, on one timeline. */
export default function CustomVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const tick = useCycle(ref, 6, 1500);
  // Ticks 0 and 5: pieces apart. 1 to 4: together, while the timeline moves step by step.
  const together = reduce || (tick >= 1 && tick <= 4);
  const step = reduce ? 3 : Math.max(0, Math.min(3, tick - 1));

  return (
    <div ref={ref} className="relative mx-auto h-[440px] w-full max-w-[560px] sm:h-[480px]" aria-hidden="true">
      <div className="absolute inset-0 rounded-[28px] bg-[#170f33] p-5 shadow-[0_40px_80px_-35px_rgba(76,29,149,0.7)] ring-1 ring-white/10 sm:p-7">
        <div className="absolute inset-0 rounded-[28px] opacity-40 [background-image:radial-gradient(rgba(196,181,253,0.25)_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-200/80">Your plan</span>
          <motion.span
            animate={{ opacity: together ? 1 : 0.4 }}
            className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15"
          >
            <FileSignature className="h-3.5 w-3.5 text-fuchsia-300" />
            One scope · one fixed price
          </motion.span>
        </div>

        <div
          className={`relative mx-auto mt-5 grid max-w-[400px] grid-cols-2 gap-3 rounded-3xl border p-3 transition-colors duration-700 sm:mt-6 ${
            together ? 'border-solid border-violet-300/40 bg-white/[0.06]' : 'border-dashed border-white/20'
          }`}
        >
          {modules.map((m, i) => (
            <motion.div
              key={m.label}
              initial={false}
              animate={
                together
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : { x: m.from.x * 0.28, y: m.from.y * 0.22, rotate: m.from.r * 0.8, opacity: 0.85 }
              }
              transition={{ type: 'spring', stiffness: 140, damping: 16, delay: together ? i * 0.07 : 0 }}
              className="flex h-[92px] flex-col justify-between rounded-2xl bg-white p-3 shadow-lg shadow-violet-950/30 sm:h-[104px] sm:p-4"
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white ${m.tile}`}>
                <m.icon className="h-[18px] w-[18px]" />
              </span>
              <span className="text-sm font-semibold leading-tight text-slate-900">{m.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Milestones */}
        <div className="relative mx-auto mt-8 max-w-[440px] sm:mt-10">
          <div className="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400"
              animate={{ scaleX: step / 3 }}
              transition={{ duration: 0.7, ease }}
            />
          </div>
          <ol className="relative grid grid-cols-4">
            {steps.map((s, i) => {
              const done = i < step;
              const current = i === step;
              return (
                <li key={s} className="flex flex-col items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ring-4 ring-[#170f33] transition-all duration-500 ${
                      done
                        ? 'bg-fuchsia-400 text-white'
                        : current
                          ? 'scale-110 bg-white text-violet-700'
                          : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                  </span>
                  <span className={`text-[11px] font-semibold ${current || done ? 'text-white' : 'text-white/40'}`}>{s}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

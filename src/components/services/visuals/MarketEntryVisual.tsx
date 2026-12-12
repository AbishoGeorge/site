import { useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Crosshair, Target, TrendingUp } from 'lucide-react';
import { useCycle } from '../../useCycle';
import { CountUp } from '../motion';
import { ease } from '../presets';

const phases = ['Market', 'Competitors', 'Buyers', 'Conditions', 'Strategy', 'Targets'];

// Competitors on a price / specialisation grid, in percent of the plot. The gap is where the entry recommendation
// points. Illustrative only.
const rivals = [
  { x: 18, y: 26 },
  { x: 30, y: 70 },
  { x: 44, y: 34 },
  { x: 68, y: 78 },
  { x: 80, y: 30 },
  { x: 58, y: 56 },
];

/** An entry plan coming together: the phases, a growing market, the competitor map with its gap, and the first targets. */
export default function MarketEntryVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const phase = useCycle(ref, phases.length, 1600);

  return (
    <div ref={ref} className="relative mx-auto h-[440px] w-full max-w-[560px] sm:h-[480px]" aria-hidden="true">
      <div className="absolute inset-0 rounded-[28px] bg-white p-4 shadow-[0_40px_80px_-40px_rgba(15,80,80,0.55)] ring-1 ring-indigo-100 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Market entry plan</div>
          <span className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-100">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500" />
            New region
          </span>
        </div>

        {/* Phase track */}
        <div className="mt-4 grid grid-cols-6 gap-1.5">
          {phases.map((p, i) => (
            <div key={p}>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-indigo-500 transition-transform duration-700 ${
                    i <= phase ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>
              <div
                className={`mt-1.5 truncate text-[10px] font-semibold transition-colors sm:text-[11px] ${
                  i === phase ? 'text-indigo-700' : i < phase ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {p}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
          {/* Market growth */}
          <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100 sm:p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <TrendingUp className="h-3.5 w-3.5 text-indigo-600" />
              Demand and growth
            </div>
            <svg viewBox="0 0 200 110" className="mt-3 h-[110px] w-full overflow-visible sm:h-[130px]">
              <defs>
                <linearGradient id="me-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[30, 60, 90].map((y) => (
                <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="3 4" />
              ))}
              <motion.path
                d="M0 95 C 30 90, 45 82, 70 74 S 115 60, 135 44 S 175 22, 200 12 L 200 110 L 0 110 Z"
                fill="url(#me-fill)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              <motion.path
                d="M0 95 C 30 90, 45 82, 70 74 S 115 60, 135 44 S 175 22, 200 12"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease }}
              />
              <motion.circle
                cx="200"
                cy="12"
                r="5"
                fill="#4f46e5"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5, type: 'spring' }}
              />
            </svg>
          </div>

          {/* Competitor map */}
          <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100 sm:p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Crosshair className="h-3.5 w-3.5 text-indigo-600" />
              Competitor map
            </div>
            <div className="relative mt-3 h-[110px] sm:h-[130px]">
              <span className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-slate-200" />
              {rivals.map((r, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 260, damping: 18 }}
                  className="absolute h-3 w-3 rounded-full bg-slate-400 ring-2 ring-white"
                  style={{ left: `${r.x}%`, top: `${r.y}%`, x: '-50%', y: '-50%' }}
                />
              ))}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, type: 'spring' }}
                className="absolute flex items-center justify-center"
                style={{ left: '78%', top: '58%', x: '-50%', y: '-50%' }}
              >
                <span className="absolute h-8 w-8 animate-ping rounded-full bg-indigo-400/40" />
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white ring-2 ring-white">
                  <Target className="h-3 w-3" />
                </span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5 }}
                className="absolute rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] font-semibold text-white"
                style={{ left: '52%', top: '76%' }}
              >
                Your gap
              </motion.span>
            </div>
          </div>
        </div>

        {/* First targets */}
        <div className="mt-3 rounded-2xl bg-gradient-to-br from-[#0b1120] to-[#0b1120] p-4 text-white sm:mt-4 sm:p-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-indigo-200">First target accounts</div>
              <div className="mt-1 font-display text-4xl font-bold leading-none sm:text-5xl">
                <CountUp value="50" />
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-1.5">
              {['Signal', 'Key contacts', 'Why now'].map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + i * 0.12 }}
                  className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium ring-1 ring-white/15"
                >
                  <CheckCircle2 className="h-3 w-3 text-indigo-300" />
                  {t}
                </motion.span>
              ))}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-10 gap-1">
            {Array.from({ length: 20 }, (_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.04 }}
                className={`h-2.5 rounded-sm ${i % 7 === 2 ? 'bg-indigo-300' : 'bg-indigo-300/70'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

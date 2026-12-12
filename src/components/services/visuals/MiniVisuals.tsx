import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Banknote, Building2, Globe2, PenLine, Radar, Search, UserRoundCheck } from 'lucide-react';
import { useCycle } from '../../useCycle';
import { ease } from '../presets';

/* Small animated previews for the homepage service cards. Decorative: the card's text says the same thing. */

export function MiniAccountMap() {
  const rows = [
    { icon: Banknote, label: 'Raised a growth round', meta: 'Fintech · London', score: '9/10' },
    { icon: UserRoundCheck, label: 'Appointed a new CIO', meta: 'Healthcare · Leeds', score: '8/10' },
    { icon: Building2, label: 'Opened two new sites', meta: 'Logistics · Pune', score: '9/10' },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const active = useCycle(ref, rows.length, 2200);
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col justify-center gap-2 px-5 sm:px-8">
      {rows.map((r, i) => {
        const on = i === active;
        return (
          <div
            key={r.label}
            className={`flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 shadow-sm ring-1 transition-all duration-500 ${
              on ? 'scale-[1.03] shadow-lg shadow-indigo-900/10 ring-indigo-200' : 'opacity-60 ring-slate-200/70'
            }`}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <r.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-slate-900">{r.label}</div>
              <div className="truncate text-xs text-slate-500">{r.meta}</div>
            </div>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors duration-500 ${
                on ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' : 'text-slate-400'
              }`}
            >
              {on ? 'In window' : r.score}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function MiniMarketEntry() {
  const bars = [0.35, 0.48, 0.56, 0.7, 0.82, 1];
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-6 px-6 pb-7 sm:gap-8">
      <div className="flex h-32 items-end gap-2">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: h }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease }}
            className="h-32 w-5 origin-bottom rounded-t-lg bg-gradient-to-t from-emerald-500 to-indigo-400 sm:w-6"
          />
        ))}
      </div>
      <div className="relative h-32 w-32 rounded-2xl bg-white shadow-sm ring-1 ring-indigo-100">
        <span className="absolute inset-x-2 top-1/2 h-px bg-slate-200" />
        <span className="absolute inset-y-2 left-1/2 w-px bg-slate-200" />
        {[
          [22, 28],
          [36, 72],
          [62, 34],
          [74, 70],
        ].map(([x, y], i) => (
          <motion.span
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
            className="absolute h-2.5 w-2.5 rounded-full bg-slate-400"
            style={{ left: `${x}%`, top: `${y}%`, x: '-50%', y: '-50%' }}
          />
        ))}
        <span className="absolute h-4 w-4 animate-ping rounded-full bg-indigo-400/50" style={{ left: '78%', top: '24%', transform: 'translate(-50%,-50%)' }} />
        <span className="absolute h-3 w-3 rounded-full bg-indigo-600 ring-2 ring-white" style={{ left: '78%', top: '24%', transform: 'translate(-50%,-50%)' }} />
        <span className="absolute bottom-1.5 left-1.5 rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">50 targets</span>
      </div>
    </div>
  );
}

export function MiniExecutive() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const step = useCycle(ref, 5, 900);
  const lines = [0.95, 0.88, 0.7];
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center px-6">
      <div className="w-full max-w-[300px] rounded-2xl bg-white p-4 shadow-lg shadow-indigo-900/10 ring-1 ring-indigo-100">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-900 text-[11px] font-bold text-white">
            CE
          </span>
          <div className="flex-1">
            <div className="h-2.5 w-24 rounded bg-slate-800/80" />
            <div className="mt-1.5 h-2 w-16 rounded bg-slate-200" />
          </div>
          <PenLine className="h-4 w-4 text-indigo-600" />
        </div>
        <div className="mt-4 space-y-2">
          {lines.map((w, i) => (
            <div key={i} className="h-2.5 overflow-hidden rounded bg-slate-100">
              <div
                className="h-full origin-left rounded bg-indigo-200 transition-transform duration-700"
                style={{ transform: `scaleX(${reduce || step > i ? w : 0})` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-1">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className={`h-2 flex-1 rounded-full transition-colors duration-500 ${
                reduce || i < 3 + step * 2 ? 'bg-gradient-to-r from-indigo-500 to-indigo-700' : 'bg-slate-100'
              }`}
            />
          ))}
        </div>
        <div className="mt-2 text-[10px] font-semibold text-slate-500">8 to 12 posts this month</div>
      </div>
    </div>
  );
}

export function MiniBrand() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const n = useCycle(ref, 9, 650);
  const tiles = ['from-indigo-400 to-indigo-500', 'from-indigo-300 to-indigo-500', 'from-indigo-400 to-indigo-500', 'from-indigo-500 to-indigo-400', 'from-indigo-500 to-indigo-400', 'from-indigo-500 to-indigo-400'];
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center px-6">
      <div className="w-full max-w-[300px] overflow-hidden rounded-2xl bg-white shadow-lg shadow-indigo-900/10 ring-1 ring-indigo-100">
        <div className="h-10 bg-gradient-to-r from-indigo-400 via-indigo-400 to-indigo-500" />
        <div className="px-3 pb-3">
          <span className="relative -mt-5 block h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-500 ring-4 ring-white" />
          <div className="mt-2 grid grid-cols-6 gap-1.5">
            {tiles.map((t, i) => (
              <span
                key={t}
                className={`aspect-square rounded-lg transition-all duration-500 ${
                  reduce || i < Math.min(6, n + 1) ? `scale-100 bg-gradient-to-br opacity-100 ${t}` : 'scale-75 bg-slate-100 opacity-60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MiniCustom() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const tick = useCycle(ref, 2, 2000);
  const together = reduce || tick === 1;
  const blocks = [
    { icon: Radar, tile: 'from-indigo-500 to-indigo-600', x: -40, y: -24, r: -12 },
    { icon: Search, tile: 'from-emerald-500 to-indigo-600', x: 40, y: -28, r: 10 },
    { icon: Globe2, tile: 'from-indigo-500 to-indigo-600', x: -44, y: 26, r: 8 },
    { icon: PenLine, tile: 'from-indigo-500 to-indigo-500', x: 44, y: 24, r: -10 },
  ];
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center">
      <div
        className={`grid grid-cols-2 gap-2 rounded-2xl border p-2 transition-colors duration-500 ${
          together ? 'border-solid border-indigo-300 bg-white/60' : 'border-dashed border-indigo-200'
        }`}
      >
        {blocks.map((b, i) => (
          <motion.span
            key={i}
            initial={false}
            animate={together ? { x: 0, y: 0, rotate: 0 } : { x: b.x, y: b.y, rotate: b.r }}
            transition={{ type: 'spring', stiffness: 160, damping: 15, delay: together ? i * 0.06 : 0 }}
            className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg ${b.tile}`}
          >
            <b.icon className="h-6 w-6" />
          </motion.span>
        ))}
      </div>
    </div>
  );
}

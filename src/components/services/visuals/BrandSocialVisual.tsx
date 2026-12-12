import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarClock, Coffee, Heart, MapPin, Sparkles, Star, Store, Tag, Users } from 'lucide-react';
import { useCycle } from '../../useCycle';
import { ease } from '../presets';

// The month's posts, in the brand's own styles. Illustrative.
const posts = [
  { icon: Sparkles, bg: 'from-orange-400 to-rose-500', label: 'New in' },
  { icon: Star, bg: 'from-amber-300 to-orange-500', label: 'Review' },
  { icon: Users, bg: 'from-rose-400 to-fuchsia-500', label: 'Team' },
  { icon: Tag, bg: 'from-orange-500 to-amber-400', label: 'Offer' },
  { icon: Coffee, bg: 'from-fuchsia-500 to-rose-400', label: 'Behind the scenes' },
  { icon: Heart, bg: 'from-rose-500 to-orange-400', label: 'Community' },
];

const swatches = ['#f97316', '#f43f5e', '#1f2937', '#fde7d9'];

/** A business page coming to life: a clean profile, a steady grid of on-brand posts, a brand guide and the month's results. */
export default function BrandSocialVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const filled = useCycle(ref, posts.length + 3, 900);
  const count = reduce ? posts.length : Math.min(posts.length, filled + 1);

  return (
    <div ref={ref} className="relative mx-auto h-[440px] w-full max-w-[560px] sm:h-[480px]" aria-hidden="true">
      {/* The page */}
      <div className="absolute left-0 top-0 w-[78%] overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-35px_rgba(154,52,18,0.45)] ring-1 ring-orange-100 sm:w-[74%]">
        <div className="relative h-24 overflow-hidden bg-gradient-to-r from-orange-400 via-rose-400 to-fuchsia-500 sm:h-28">
          <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:14px_14px]" />
          <div className="absolute inset-y-0 -left-1/2 w-1/2 animate-[sweep_3.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>
        <div className="px-4 pb-4 sm:px-5">
          <div className="relative -mt-8 flex items-end justify-between">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md ring-4 ring-white">
              <span className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white">
                <Store className="h-7 w-7" />
              </span>
            </span>
            <div className="flex gap-1.5">
              <span className="rounded-full bg-orange-500 px-3 py-1.5 text-[11px] font-semibold text-white">Follow</span>
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-700">
                Message
              </span>
            </div>
          </div>
          <div className="mt-2.5 font-semibold text-slate-900">Your business</div>
          <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3 w-3" />
            Open today · Bio, hours and contact details set up
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {posts.map((p, i) => {
              const on = i < count;
              return (
                <div key={p.label} className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                  <motion.div
                    initial={false}
                    animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.85 }}
                    transition={{ duration: 0.45, ease }}
                    className={`absolute inset-0 flex flex-col items-center justify-center gap-1 bg-gradient-to-br text-white ${p.bg}`}
                  >
                    <p.icon className="h-5 w-5" />
                    <span className="px-1 text-center text-[9px] font-semibold leading-tight sm:text-[10px]">{p.label}</span>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Brand guide */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-0 top-8 w-[44%] rounded-2xl bg-white p-4 shadow-xl shadow-orange-900/10 ring-1 ring-orange-100 sm:w-[40%]"
      >
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Brand guide</div>
        <div className="mt-2.5 flex gap-1.5">
          {swatches.map((c) => (
            <span key={c} className="h-7 flex-1 rounded-lg ring-1 ring-black/5" style={{ background: c }} />
          ))}
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold text-slate-900">Aa</span>
          <span className="text-[11px] text-slate-500">Warm, local, helpful</span>
        </div>
      </motion.div>

      {/* Scheduled */}
      <div className="absolute right-2 top-[46%] flex items-center gap-2 rounded-full bg-[#2b1a14] py-1.5 pl-1.5 pr-3.5 text-[11px] font-semibold text-white shadow-lg sm:right-4">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500">
          <CalendarClock className="h-3.5 w-3.5" />
        </span>
        Next post scheduled
      </div>

      {/* Monthly summary */}
      <div className="absolute bottom-0 right-0 w-[62%] rounded-3xl bg-white p-4 shadow-[0_30px_60px_-30px_rgba(154,52,18,0.45)] ring-1 ring-orange-100 sm:w-[56%] sm:p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Monthly summary</span>
          <span className="text-[10px] font-semibold text-emerald-600">Consistently active</span>
        </div>
        <svg viewBox="0 0 220 70" className="mt-2 h-16 w-full overflow-visible">
          <defs>
            <linearGradient id="bs-line" x1="0" x2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 58 L 30 52 L 60 55 L 90 40 L 120 44 L 150 28 L 180 30 L 220 12"
            fill="none"
            stroke="url(#bs-line)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease }}
          />
          {[0, 30, 60, 90, 120, 150, 180, 220].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={[58, 52, 55, 40, 44, 28, 30, 12][i]}
              r="3"
              fill="white"
              stroke="#f97316"
              strokeWidth="2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.2 }}
            />
          ))}
        </svg>
        <div className="mt-2 flex gap-3 text-[10px] font-medium text-slate-500">
          <span>Posts published</span>
          <span>Reach</span>
          <span>Engagement</span>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { BadgeCheck, MessageCircle, Mic, Repeat2, Send, ThumbsUp } from 'lucide-react';
import { ease } from '../presets';

// Opening lines of example posts, written the way a leader would talk about a buyer's problem.
const drafts = [
  'Most buyers have made up their mind before they ever speak to a salesperson. Here is what we changed in how we show up before that moment.',
  'We lost a deal last quarter for a reason no pitch could fix: the buyer had never heard of us. Three things we do differently now.',
  'Every CFO I spoke to this month asked the same question about vendor consolidation. My honest answer, from twelve years on both sides of the table.',
];

// Days in the month with a post planned (a 5-week grid).
const postDays = [1, 3, 6, 8, 10, 13, 15, 17, 20, 22, 24, 27];

/** A post being written in an executive's voice, the month's calendar filling up, and the voice interview behind it. */
export default function ExecutiveContentVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [draft, setDraft] = useState(0);
  const [typed, setTyped] = useState(0);
  const text = drafts[draft];
  const done = reduce || typed >= text.length;

  useEffect(() => {
    if (!inView || reduce) return;
    if (typed < text.length) {
      const id = window.setTimeout(() => setTyped((t) => Math.min(text.length, t + 2)), 28);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setDraft((d) => (d + 1) % drafts.length);
      setTyped(0);
    }, 3200);
    return () => window.clearTimeout(id);
  }, [inView, reduce, typed, text.length]);

  const shown = reduce ? text : text.slice(0, typed);
  const planned = postDays.filter((_, i) => i <= draft * 4 + 4 + Math.floor((typed / text.length) * 3));

  return (
    <div ref={ref} className="relative mx-auto h-[440px] w-full max-w-[560px] sm:h-[480px]" aria-hidden="true">
      {/* Calendar, behind */}
      <div className="absolute right-0 top-0 w-[62%] rounded-3xl bg-white/80 p-4 shadow-[0_30px_60px_-35px_rgba(30,58,138,0.5)] ring-1 ring-indigo-100 backdrop-blur sm:p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Content calendar</span>
          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
            {planned.length} planned
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i} className="text-center text-[10px] font-semibold text-slate-400">
              {d}
            </span>
          ))}
          {Array.from({ length: 28 }, (_, i) => {
            const on = planned.includes(i);
            return (
              <span
                key={i}
                className={`flex aspect-square items-center justify-center rounded-md text-[10px] transition-all duration-500 ${
                  on ? 'scale-100 bg-gradient-to-br from-indigo-500 to-indigo-700 font-semibold text-white shadow-sm' : 'bg-slate-50 text-slate-300'
                }`}
              >
                {i + 1}
              </span>
            );
          })}
        </div>
      </div>

      {/* Voice interview */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-0 top-6 flex items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-xl shadow-indigo-950/30"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600">
          <Mic className="h-4 w-4" />
        </span>
        <div>
          <div className="text-[11px] font-semibold text-indigo-200">Voice interview</div>
          <div className="mt-1 flex h-4 items-end gap-[3px]">
            {Array.from({ length: 14 }, (_, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full bg-indigo-300 [animation:eq_1.1s_ease-in-out_infinite]"
                style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 5) * 0.12}s` }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* The post */}
      <div className="absolute inset-x-0 bottom-0 rounded-3xl bg-white p-5 shadow-[0_40px_80px_-35px_rgba(30,58,138,0.6)] ring-1 ring-indigo-100 sm:inset-x-6 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-900 text-sm font-bold text-white">
            CE
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 font-semibold text-slate-900">
              Your CEO
              <BadgeCheck className="h-4 w-4 text-indigo-600" />
            </div>
            <div className="text-xs text-slate-500">Founder & CEO · Written in their voice</div>
          </div>
          <AnimatePresence>
            {done && (
              <motion.span
                key={`ok-${draft}`}
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200"
              >
                Approved by you
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <p className="relative mt-4 min-h-[96px] text-[15px] leading-relaxed text-slate-800 sm:min-h-[104px]">
          {shown}
          {!done && <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-indigo-600" />}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
          {[
            { icon: ThumbsUp, label: 'Like' },
            { icon: MessageCircle, label: 'Comment' },
            { icon: Repeat2, label: 'Repost' },
            { icon: Send, label: 'Send' },
          ].map(({ icon: Icon, label }, i) => (
            <motion.span
              key={label}
              animate={done && !reduce ? { y: [0, -3, 0] } : undefined}
              transition={{ duration: 0.4, delay: i * 0.06, ease }}
              className="flex items-center gap-1.5"
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

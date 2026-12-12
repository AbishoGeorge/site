import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CalendarDays, Check, Clock, MapPin } from 'lucide-react';
import { useCycle } from '../../useCycle';

// A month's posts for a local business, as a content plan. Illustrative.
const plan = [
  { day: 'Mon 2', type: 'New in', caption: 'Our winter menu starts today. Here is what is new…' },
  { day: 'Wed 4', type: 'Customer review', caption: '“The friendliest team on the high street.” Thank you, Priya.' },
  { day: 'Fri 6', type: 'Behind the scenes', caption: 'Six in the morning, and the first batch is already out…' },
  { day: 'Mon 9', type: 'Offer', caption: 'This week only: bring a friend and both get 10% off.' },
  { day: 'Wed 11', type: 'Team', caption: 'Meet Tom, who has run our kitchen for five years.' },
];

/** A business page's content plan for the month, with posts going from scheduled to published one by one. */
export default function BrandSocialVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const tick = useCycle(ref, plan.length + 3, 1100);
  const published = reduce ? 3 : Math.min(plan.length, tick);

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto w-full max-w-[540px]">
      <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_40px_80px_-45px_rgba(15,23,42,0.5)] ring-1 ring-slate-200">
        <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900 font-display text-sm font-bold text-white">
            HB
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-slate-900">
              High Street Bakery{' '}
              <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 align-middle text-[10px] font-medium text-slate-500">Example</span>
            </p>
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3 w-3" />
              Open today · Hours and contact details up to date
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
            Active
          </span>
        </div>

        <div className="flex items-center justify-between px-6 pb-2 pt-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            <CalendarDays className="h-3.5 w-3.5" />
            This month’s content plan
          </p>
          <p className="text-xs text-slate-500">
            <span className="font-semibold text-slate-900">{published}</span> of 14 published
          </p>
        </div>

        <ul className="px-3 pb-3">
          {plan.map((p, i) => {
            const done = i < published;
            return (
              <li key={p.day} className="flex items-start gap-3 rounded-xl px-3 py-2.5">
                <span className="w-14 shrink-0 pt-0.5 text-xs font-semibold text-slate-500">{p.day}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-slate-900">{p.type}</p>
                  <p className="truncate text-xs text-slate-500">{p.caption}</p>
                </div>
                <span
                  className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-300 ${
                    done ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {done ? <Check className="h-3 w-3" strokeWidth={3} /> : <Clock className="h-3 w-3" />}
                  {done ? 'Published' : 'Scheduled'}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 bg-slate-50 text-center">
          {[
            ['14', 'posts planned'],
            ['1', 'brand guide'],
            ['Monthly', 'summary'],
          ].map(([v, l]) => (
            <div key={l} className="px-3 py-3">
              <p className="font-display text-base font-bold text-slate-900">{v}</p>
              <p className="text-[11px] text-slate-500">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

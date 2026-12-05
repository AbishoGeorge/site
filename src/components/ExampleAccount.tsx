import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Link2, Send, Timer, UsersRound, Zap, type LucideIcon } from 'lucide-react';
import { exampleAccount as a } from '../content/home';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/**
 * One account, exactly as a customer gets it: the signal with its proof, why now, who to contact and the opening
 * line. It overlaps the bottom of the hero, so it is the first thing seen after the message.
 */
export default function ExampleAccount() {
  return (
    <section
      id="example"
      aria-labelledby="example-title"
      className="relative z-10 -mt-32 scroll-mt-24 px-4 sm:-mt-40 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-5xl"
      >
        <h2
          id="example-title"
          className="mb-4 text-center font-sans text-xs font-semibold uppercase tracking-[0.18em] text-indigo-900/60"
        >
          One account, as you'd get it
        </h2>

        <article className="overflow-hidden rounded-[24px] bg-white text-left shadow-[0_40px_100px_-40px_rgba(49,46,129,0.55)] ring-1 ring-slate-200/70">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:px-8 sm:py-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-base font-bold text-white shadow-md">
                {a.initials}
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{a.company}</h3>
                <p className="text-sm text-slate-500">{a.about.join(' · ')}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Ready to buy
            </span>
          </header>

          <div className="grid gap-px bg-slate-100 md:grid-cols-2">
            <Part icon={Zap} label="The signal">
              <ul className="space-y-2.5">
                {a.signals.map((s) => (
                  <li key={s.text} className="rounded-2xl bg-slate-50 p-3.5">
                    <p className="font-semibold leading-snug text-slate-900">{s.text}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                      <Link2 className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                      {s.source} · {s.when}
                    </p>
                  </li>
                ))}
              </ul>
            </Part>

            <Part icon={Timer} label="Why now">
              <p className="text-[1.05rem] leading-relaxed text-slate-700">{a.whyNow}</p>
            </Part>

            <Part icon={UsersRound} label="Who to contact">
              <ul className="space-y-3">
                {a.people.map((p) => (
                  <li key={p.name} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white"
                    >
                      {initials(p.name)}
                    </span>
                    <div className="min-w-0 flex-1 leading-tight">
                      <div className="flex items-center gap-1 font-semibold text-slate-900">
                        {p.name}
                        <BadgeCheck className="h-4 w-4 text-emerald-600" aria-label="Verified" />
                      </div>
                      <div className="truncate text-sm text-slate-500">{p.title}</div>
                    </div>
                    <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100">
                      {p.role}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">Each with a verified email and phone number.</p>
            </Part>

            <Part icon={Send} label="The opening line">
              <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
                <div className="space-y-1 border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-500">
                  <div>
                    To: <span className="font-medium text-slate-700">{a.message.to}</span>
                  </div>
                  <div>
                    Subject: <span className="font-medium text-slate-700">{a.message.subject}</span>
                  </div>
                </div>
                <p className="px-4 py-3.5 leading-relaxed text-slate-700">{a.message.body}</p>
              </div>
            </Part>
          </div>
        </article>

        <p className="mt-5 text-balance text-center text-sm text-slate-500">
          An example for {a.forSeller}. The company and people are illustrative.
        </p>
      </motion.div>
    </section>
  );
}

function Part({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="bg-white p-6 sm:p-8">
      <h4 className="mb-4 flex items-center gap-2.5 font-display text-base font-semibold text-indigo-700">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        {label}
      </h4>
      {children}
    </div>
  );
}

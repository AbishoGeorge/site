import { CountUp, Reveal } from './services/motion';
import { GridBackdrop, ScrollWords, SectionLabel } from './ui/fx';

/** What each service delivers, straight from the scopes, so every number here is a promise we already make. */
const facts = [
  { value: '25 to 50', label: 'in-window accounts in every Account Map', tag: 'Intelligence' },
  { value: '5 to 8', label: 'competitors analysed for each new market', tag: 'Market entry' },
  { value: '8 to 12', label: 'LinkedIn posts a month in each executive’s voice', tag: 'Brand' },
  { value: '3', label: 'working days to a written scope and fixed quote', tag: 'Tailored' },
];

/** The point of view, in one sentence that lights up as it scrolls by, then the numbers behind it. */
export default function Statement() {
  return (
    <section id="approach" className="relative isolate scroll-mt-24 overflow-hidden border-y border-slate-200 bg-slate-50/70 py-20 sm:py-28">
      <GridBackdrop />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="02" label="Our approach" />
        <ScrollWords
          className="mt-10 max-w-5xl font-display text-[1.9rem] font-semibold leading-[1.18] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.6rem]"
          text="Most outreach lands *too early* or *too late*. We find the accounts that are ready to buy now, show you exactly why, and make sure they already know your name before the first message."
        />

        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.07} className="flex flex-col bg-white p-6 sm:p-8">
              <dt className="order-2 mt-3 leading-snug text-slate-600">{f.label}</dt>
              <dd className="order-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  {f.tag}
                </span>
                <CountUp
                  value={f.value}
                  className="mt-3 block font-display text-4xl font-bold tracking-[-0.04em] text-slate-900 sm:text-5xl"
                />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

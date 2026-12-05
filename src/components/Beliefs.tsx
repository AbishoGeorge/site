import { motion } from 'framer-motion';
import { beliefs } from '../content/home';
import { reveal } from './reveal';

/** Three principles, one line each. */
export default function Beliefs() {
  return (
    <section id="beliefs" className="scroll-mt-24 px-2 pt-10 sm:px-4 sm:pt-14">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#0c0a24] px-6 py-20 text-white sm:px-10 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.35),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-56 -right-24 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.14),transparent)]"
        />

        <div className="mx-auto max-w-5xl">
          <motion.h2 {...reveal()} className="text-3xl font-bold tracking-tight sm:text-5xl">
            What we believe
          </motion.h2>
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {beliefs.map((b, i) => (
              <motion.li
                key={b.title}
                {...reveal(0.05 + i * 0.08)}
                className="grid gap-1.5 py-6 sm:py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:items-baseline md:gap-10"
              >
                <h3 className="text-xl font-semibold sm:text-2xl">{b.title}</h3>
                <p className="text-lg text-slate-300">{b.text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

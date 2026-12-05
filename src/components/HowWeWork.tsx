import { motion } from 'framer-motion';
import { howWeWork, markets } from '../content/home';
import { reveal } from './reveal';
import { SectionTitle } from './ui';

/** Three steps, then the markets we know as a single line. */
export default function HowWeWork() {
  return (
    <section id="how-we-work" className="scroll-mt-24 px-2 sm:px-4">
      <div className="mx-auto max-w-[1600px] rounded-[28px] bg-slate-50 px-6 py-20 ring-1 ring-slate-200/70 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div {...reveal()}>
            <SectionTitle className="text-center">How we work</SectionTitle>
          </motion.div>

          <div className="relative mt-14">
            {/* The line that joins the three steps on wide screens. */}
            <div
              aria-hidden="true"
              className="absolute left-[16.67%] right-[16.67%] top-7 hidden h-px bg-gradient-to-r from-indigo-200 via-violet-300 to-indigo-200 md:block"
            />
            <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
              {howWeWork.map((step, i) => (
                <motion.li key={step} {...reveal(0.05 + i * 0.1)} className="relative text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-display text-xl font-bold text-white shadow-lg shadow-indigo-600/25 ring-8 ring-slate-50">
                    {i + 1}
                  </span>
                  <p className="mx-auto mt-6 max-w-xs text-balance font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">
                    {step}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          <motion.p {...reveal(0.1)} className="mx-auto mt-16 max-w-3xl text-balance text-center text-slate-600">
            <span className="font-semibold text-slate-900">Markets we know well:</span> {markets}.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

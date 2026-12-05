import { motion } from 'framer-motion';
import { hero } from '../content/home';
import { TalkButton } from './ui';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/**
 * The message and the one action. The example account that follows overlaps the bottom of this panel, so the
 * panel leaves room for it.
 */
export default function Hero() {
  return (
    <section id="top" className="scroll-mt-20 px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[color:var(--hero-bg)] px-6 pb-44 pt-16 text-center ring-1 ring-indigo-200/70 sm:px-10 sm:pb-56 sm:pt-24">
        {/* One soft light and a faint dot grid: a calm backdrop that leaves the words to do the work. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-[-30%] h-[120%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0.35)_55%,transparent)]" />
          <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(67,56,202,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_65%)]" />
        </div>

        <motion.h1
          {...fadeUp(0.05)}
          className="mx-auto max-w-5xl text-[2.35rem] font-bold leading-[1.06] tracking-[-0.035em] text-slate-900 min-[400px]:text-[2.6rem] sm:text-6xl xl:text-7xl"
        >
          {hero.title}{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 bg-clip-text pb-[0.06em] text-transparent">
            {hero.titleEnd}
          </span>
        </motion.h1>
        <motion.p {...fadeUp(0.2)} className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-slate-600 sm:text-xl">
          {hero.lead}
        </motion.p>
        <motion.div {...fadeUp(0.35)} className="mt-10 flex justify-center">
          <TalkButton>{hero.cta}</TalkButton>
        </motion.div>
      </div>
    </section>
  );
}

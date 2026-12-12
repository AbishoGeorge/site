import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { brand, demoHref, demoLinkProps } from '../brand';
import { SERVICES_PATH } from '../content/services';
import { Aurora } from './ui/fx';

const ease = [0.22, 1, 0.36, 1] as const;
const lines = ['Your next customers', 'are already', 'showing signals.'];

/** The last word on the home page: a light aurora band with one big line and the two ways forward. */
export default function FinalCTA() {
  return (
    <section id="contact" className="scroll-mt-24 px-2 py-10 sm:px-4 sm:py-14">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#f4f3fb] px-6 py-20 ring-1 ring-indigo-200/70 sm:px-10 sm:py-28 lg:px-16">
        <Aurora light />
        <div className="mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* The heading starts the reveal, not each line: a line hidden below its mask never counts as in view. */}
          <motion.h2
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: '-60px' }}
            className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.045em] text-slate-900 sm:text-7xl xl:text-[5.5rem]"
          >
            {lines.map((line, i) => (
              <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.16em]">
                <motion.span
                  variants={{ hidden: { y: '110%' }, shown: { y: 0 } }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease }}
                  className={`block ${
                    i === lines.length - 1
                      ? 'w-fit pb-[0.12em] bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 bg-clip-text text-transparent'
                      : ''
                  }`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="lg:pb-3"
          >
            <p className="text-lg leading-relaxed text-slate-700">
              Tell us what you sell. On a short call we will show you the accounts in your market that are ready to buy,
              and which of our services fits.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={demoHref}
                {...demoLinkProps}
                className="group inline-flex items-center justify-between gap-4 rounded-full bg-slate-900 py-1.5 pl-6 pr-1.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Book a demo
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
              <a
                href={SERVICES_PATH}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/70 px-6 py-3.5 font-semibold text-slate-800 shadow-sm ring-1 ring-indigo-200 backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white hover:ring-indigo-300"
              >
                Explore our services
                <ArrowRight className="h-4 w-4 text-indigo-600 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
            <a
              href={`mailto:${brand.email}`}
              className="mt-8 flex items-center gap-3 border-t border-slate-900/10 pt-6 text-sm text-slate-600 hover:text-slate-900"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80 ring-1 ring-indigo-200">
                <Mail className="h-4 w-4 text-indigo-600" />
              </span>
              <span>
                Or email us at <span className="font-semibold text-slate-900">{brand.email}</span>
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

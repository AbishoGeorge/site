import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { serviceGroups, services, type ServiceId, type ServiceLine } from '../content/services';
import { pathToService } from './services/links';
import { serviceStyle } from './services/serviceStyle';
import { ease } from './services/presets';
import { SectionLabel, Spotlight } from './ui/fx';
import { MiniAccountMap, MiniBrand, MiniCustom, MiniExecutive, MiniMarketEntry } from './services/visuals/MiniVisuals';

const minis: Record<ServiceId, { visual: ComponentType; bg: string }> = {
  'account-map': { visual: MiniAccountMap, bg: 'bg-slate-50' },
  'market-entry-program': { visual: MiniMarketEntry, bg: 'bg-slate-50' },
  'executive-company-content': { visual: MiniExecutive, bg: 'bg-slate-50' },
  'brand-social-presence': { visual: MiniBrand, bg: 'bg-slate-50' },
  'custom-engagement': { visual: MiniCustom, bg: 'bg-slate-50' },
};

/**
 * The service lines, grouped as Intelligence, Brand and Tailored: right after the hero on the home page, and on
 * /services/ under the page's own header (`bare`, without the section heading).
 */
export default function Services({ bare }: { bare?: boolean }) {
  return (
    <section id="services" className="scroll-mt-24 pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!bare && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease }}
          >
            <SectionLabel index="01" label="Our services" />
            <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
              <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-slate-900 sm:text-6xl">
                Find the right buyers.{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 bg-clip-text text-transparent">
                  Earn their attention.
                </span>
              </h2>
              <p className="text-lg leading-relaxed text-slate-600">
                Four focused services with clear scopes, and a custom option when you need something different. Use one,
                or combine them under one plan. We work with B2B teams worldwide.
              </p>
            </div>
          </motion.div>
        )}

        <div className={`space-y-12 sm:space-y-16 ${bare ? '' : 'mt-14'}`}>
          {serviceGroups.map(({ group, description }) => {
            const list = services.filter((s) => s.group === group);
            return (
              <div key={group} className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-10">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease }}
                  className="lg:pt-4"
                >
                  <div className="flex items-center gap-3 lg:block">
                    <h3 className="font-display text-2xl font-bold text-slate-900">{group}</h3>
                    <span className="h-px flex-1 bg-slate-200 lg:mt-3 lg:block lg:w-12 lg:bg-indigo-300" />
                  </div>
                  <p className="mt-2 text-slate-600 lg:mt-3">{description}</p>
                </motion.div>
                <div className={`grid gap-5 ${list.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {list.map((s, i) => (
                    <ServiceCard key={s.id} service={s} delay={i * 0.08} wide={list.length === 1} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, delay, wide }: { service: ServiceLine; delay: number; wide: boolean }) {
  const st = serviceStyle[service.id];
  const Icon = st.icon;
  const { visual: Visual, bg } = minis[service.id];
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease }}
      className="h-full"
    >
      <Spotlight className="h-full rounded-[28px] transition-transform duration-500 hover:-translate-y-1.5">
      <a
        href={pathToService(service.id)}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-55px_rgba(49,46,129,0.6)] ring-1 ring-slate-200 transition-all duration-500 hover:shadow-[0_40px_90px_-45px_rgba(49,46,129,0.55)] hover:ring-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 ${
          wide ? 'md:flex-row-reverse' : ''
        }`}
      >
        <div
          aria-hidden="true"
          className={`relative h-48 shrink-0 overflow-hidden sm:h-52 ${bg} ${wide ? 'md:h-auto md:w-[44%]' : ''}`}
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <Visual />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex items-center gap-3.5">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-500  ${st.tile}`}
            >
              <Icon className="h-6 w-6" />
            </span>
            <h4 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">{service.name}</h4>
          </div>
          <p className="mt-5 font-display text-lg font-semibold leading-snug tracking-tight text-slate-900 sm:text-xl">
            {service.tagline}
          </p>
          <ul className="mt-4 space-y-2.5">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-slate-700">
                <Check className={`mt-1 h-4 w-4 shrink-0 ${st.text}`} strokeWidth={3} />
                {h}
              </li>
            ))}
          </ul>
          <span className="mt-auto flex items-center justify-between gap-4 pt-8">
            <span className="flex items-center gap-1.5 font-semibold text-slate-900">
              Explore {service.name}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </div>
      </a>
      </Spotlight>
    </motion.div>
  );
}

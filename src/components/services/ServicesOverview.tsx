import { ENGINE_PATH } from '../../content/engine';
import { SERVICES_PATH, coreServices } from '../../content/services';
import { FlagshipCard, MoreLink, Reveal, SectionHeading, ServiceCard } from './parts';

/** The home page's Services section: the flagship program, then the four services, each linking to its own page. */
export default function ServicesOverview() {
  return (
    <section id="services" className="scroll-mt-24 pt-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          center
          eyebrow="Services"
          title="From one Sprint to a full program"
          text="Every service runs on the same engine and ends the same way: accounts that are ready to buy, the evidence, the right people and a first message. We work with B2B teams in the UK and India."
        />

        <Reveal className="mt-12">
          <FlagshipCard />
        </Reveal>

        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={i * 0.06} className="h-full">
                <ServiceCard service={s} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <MoreLink href={`${SERVICES_PATH}#compare`}>Not sure where to start? Compare services</MoreLink>
          <MoreLink href={ENGINE_PATH}>How we find signals</MoreLink>
        </div>
      </div>
    </section>
  );
}

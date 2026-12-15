import { ChevronRight } from 'lucide-react';
import { groupImage } from '../../content/images';
import { SERVICES_PATH, serviceGroups, servicePath, servicesInGroup } from '../../content/services';
import PaperArt from '../ui/PaperArt';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { TextLink } from '../ui/Button';
import { focusRing } from '../ui/surfaces';

/**
 * "Where does your team need support?" (spec section 8, home section 2; deck slide 3). Three white cards, one per
 * deck group, each with its paper-craft art and a linked row per service. The service numbers appear only here on
 * the home page.
 */
export default function ServicesCompact() {
  return (
    <Section id="services" surface="paper" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        title="Where does your team"
        emphasis="need support?"
        support="We help sales and marketing teams find the right buyers, write about what matters to them and turn website visits into enquiries."
        action={<TextLink href={SERVICES_PATH}>Compare all services</TextLink>}
      />
      <ul className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {serviceGroups.map(({ group }, i) => (
          <Reveal as="li" key={group} index={i} className="flex">
            <article className="flex w-full flex-col rounded-3xl border border-line bg-white p-6 lg:p-7">
              <div className="flex items-center gap-4 lg:block">
                <PaperArt image={groupImage[group].sm} size={96} surface="bare" className="-ml-2 -mt-1 lg:-ml-3" />
                <h3 className="font-display text-h3 text-ink lg:mt-4">{group}</h3>
              </div>
              <ul className="mt-5 border-t border-line">
                {servicesInGroup(group).map((s) => (
                  <li key={s.id} className="border-b border-line last:border-b-0">
                    <a
                      href={servicePath(s.id)}
                      className={`group -mx-3 flex items-center gap-4 rounded-xl px-3 py-4 transition-colors duration-150 hover:bg-paper ${focusRing(
                        'light'
                      )}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[1.0625rem] font-semibold leading-snug text-berry-700">{s.name}</span>
                        <span className="mt-1 block text-[15px] leading-snug text-ink-muted">{s.line}</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-berry-700/60 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:text-berry-700"
                        strokeWidth={2}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

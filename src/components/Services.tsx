import { serviceGroups, servicesInGroup, type ServiceGroupName } from '../content/services';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import type { Surface } from './ui/surfaces';
import { BlockHeading, GroupArt, ServiceCard } from './services/ServiceParts';

/** Each deck group's heading on the services overview, split around its emphasised word. */
const groupHeading: Record<ServiceGroupName, { title: string; emphasis: string }> = {
  'Find buyers': { title: 'Find', emphasis: 'buyers.' },
  'Build your brand': { title: 'Build your', emphasis: 'brand.' },
  'Plan a custom project': { title: 'Plan a', emphasis: 'custom project.' },
};

const surfaces: Surface[] = ['paper', 'sand', 'paper'];

const slug = (g: string) => g.toLowerCase().replace(/[^a-z]+/g, '-');

/**
 * The services overview's three deck group bands (slide 3: Find buyers, Build your brand, Plan a custom project),
 * on paper, sand and paper. Each band has the group heading with its paper-craft art on the left and a wide
 * horizontal white card per service on the right.
 */
export default function Services() {
  return (
    <>
      {serviceGroups.map((g, gi) => {
        const id = slug(g.group);
        return (
          <Section key={g.group} id={id} surface={surfaces[gi]} size="compact" labelledBy={`${id}-title`}>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <GroupArt group={g.group} />
                <BlockHeading
                  id={`${id}-title`}
                  title={groupHeading[g.group].title}
                  emphasis={groupHeading[g.group].emphasis}
                  support={g.description}
                  className="mt-4"
                />
              </div>
              <ul className="grid gap-4 md:gap-6 lg:col-span-8">
                {servicesInGroup(g.group).map((s, i) => (
                  <Reveal as="li" key={s.id} index={i}>
                    <ServiceCard service={s} />
                  </Reveal>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}
    </>
  );
}

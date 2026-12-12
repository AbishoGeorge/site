import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import PaperArt from '../../ui/PaperArt';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Steps from '../../ui/Steps';
import { BlockHeading } from '../ServiceParts';

const d = serviceDetails['custom-engagement'];
const partImage = { findBuyers: images.findBuyersSm, people: images.peopleSm, brandProfile: images.brandProfileSm } as const;

/** Custom Engagement (deck slide 9): three parts in one plan, and from call to scope in 3 working days. */
export default function CustomEngagementPage() {
  return (
    <>
      <Section surface="paper" labelledBy="ce-parts-title">
        <SectionHeading
          id="ce-parts-title"
          title={d.parts.heading.title}
          emphasis={d.parts.heading.emphasis}
        />
        <ul className="grid gap-4 sm:grid-cols-3 md:gap-6">
          {d.parts.items.map((p, i) => (
            <Reveal as="li" key={p.title} index={i}>
              <div className="flex h-full flex-col items-start rounded-3xl border border-line bg-white p-6 lg:p-8">
                <PaperArt image={partImage[p.image]} size={96} surface="bare" className="-ml-2 -mt-2" />
                <h3 className="mt-5 font-display text-[1.375rem] font-extrabold leading-tight tracking-[-0.02em] text-ink lg:text-[1.5rem]">
                  {p.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section surface="ink-glow" size="compact" labelledBy="ce-steps-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <BlockHeading
            id="ce-steps-title"
            tone="dark"
            title={d.steps.heading.title}
            emphasis={d.steps.heading.emphasis}
            className="lg:col-span-5"
          />
          <Steps items={d.steps.items} tone="dark" className="lg:col-span-6 lg:col-start-7" />
        </div>
      </Section>
    </>
  );
}

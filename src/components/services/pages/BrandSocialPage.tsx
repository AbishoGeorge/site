import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Steps from '../../ui/Steps';
import { BlockHeading, ChipList, FeatureCard, SamplePostCard } from '../ServiceParts';

const d = serviceDetails['brand-social-presence'];

/** Brand & Social Presence (deck slide 8): page setup, the monthly cycle, the sample post and the optional extras. */
export default function BrandSocialPage() {
  return (
    <Section surface="paper" labelledBy="bs-title">
      <SectionHeading
        id="bs-title"
        title="Built from"
        emphasis="buyer questions."
        action={<SamplePostCard label={d.samplePost.label} text={d.samplePost.text} className="lg:max-w-[24rem]" />}
        className="lg:!items-start"
      />
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <FeatureCard
          index={0}
          image={images.brandProfileSm}
          title={d.setup.heading.title}
          emphasis={d.setup.heading.emphasis}
          text={d.setup.text}
        />
        <FeatureCard index={1} image={images.calendarCheckSm} title={d.monthly.heading.title} emphasis={d.monthly.heading.emphasis}>
          <Steps items={d.monthly.steps.map((st) => ({ title: st.title }))} size="sm" reveal={false} className="mt-4" />
        </FeatureCard>
      </div>

      <Reveal className="mt-4 md:mt-6">
        <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
          <BlockHeading
            as="h3"
            size="card"
            title={d.optional.heading.title}
            emphasis={d.optional.heading.emphasis}
            swash={false}
            reveal={false}
            className="shrink-0"
          />
          <p className="text-body text-ink-soft lg:shrink-0 lg:whitespace-nowrap">These are optional:</p>
          <ChipList items={d.optional.items} check={false} />
        </div>
      </Reveal>
    </Section>
  );
}

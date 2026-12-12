import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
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
          <ol className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
            {d.monthly.steps.map((s, i) => (
              <li key={s.title} className="flex items-center gap-3 text-body font-semibold text-ink">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-berry-50 font-display text-base font-extrabold tabular-nums text-berry-700"
                >
                  {i + 1}
                </span>
                {s.title}
              </li>
            ))}
          </ol>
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

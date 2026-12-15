import { brand } from '../../brand';
import { CAREERS_PATH } from '../../content/careers';
import { atAGlance } from '../../content/company';
import { images } from '../../content/images';
import Photo from '../ui/Photo';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { TextLink } from '../ui/Button';

/**
 * "Researchers who check. Writers who listen." (spec section 8, home section 5; deck slide 2, About). The Bengaluru
 * pop-up book illustration (a yellow auto on its way to Vidhana Soudha), the canonical one-sentence description, and
 * "Databery at a glance": the company's plain facts in one block (content/company.ts), also given in llms.txt.
 */
export default function WhoWeAre() {
  return (
    <Section id="about" surface="paper" size="compact" labelledBy="about-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <Photo
            image={images.scene01Bengaluru}
            aspect="1/1"
            sizes="(min-width: 1024px) 420px, 360px"
            className="mx-auto max-w-[360px] lg:mx-0 lg:max-w-[420px]"
          />
        </Reveal>
        <div className="lg:col-span-7">
          <SectionHeading
            id="about-title"
            title={
              <>
                Researchers who check.
                <br className="hidden sm:block" />
              </>
            }
            emphasis="Writers who listen."
            className="mb-6 lg:!block lg:mb-6"
          />
          <Reveal index={1}>
            {/* The canonical description (brand.description), as everywhere else, then the facts in one place. */}
            <p className="max-w-[58ch] text-body text-ink-soft">{brand.description.replace(brand.name, brand.tm)}</p>
            <div className="mt-6 rounded-3xl border border-line bg-white p-6 sm:p-7">
              <h3 className="font-display text-h3 text-ink">{brand.tm} at a glance</h3>
              <dl className="mt-4 divide-y divide-line">
                {atAGlance.map((f) => (
                  <div key={f.label} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                    <dt className="text-small font-semibold text-ink">{f.label}</dt>
                    <dd className="text-small text-ink-soft">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
              <TextLink href={brand.linkedin} external>
                Follow us on LinkedIn
              </TextLink>
              <TextLink href={CAREERS_PATH}>We&apos;re hiring</TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

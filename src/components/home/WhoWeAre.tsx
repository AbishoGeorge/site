import { brand } from '../../brand';
import { CAREERS_PATH } from '../../content/careers';
import { images } from '../../content/images';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { TextLink } from '../ui/Button';

/**
 * "Researchers who check. Writers who listen." (spec section 8, home section 5; deck slide 2, About). The Bengaluru
 * pop-up book on a white tile and the deck's About copy, word for word.
 */
export default function WhoWeAre() {
  const img = images.bengaluruBook;
  return (
    <Section id="about" surface="paper" size="compact" labelledBy="about-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <div className="mx-auto max-w-[320px] overflow-hidden rounded-3xl bg-white p-5 ring-1 ring-black/5 lg:mx-0 lg:max-w-[400px]">
            <img
              src={img.src}
              width={img.width}
              height={img.height}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className="block aspect-square h-auto w-full object-cover object-[center_62%] mix-blend-multiply"
            />
          </div>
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
            <p className="max-w-[58ch] text-body text-ink-soft">
              {brand.tm} is a Bengaluru-based market intelligence and content firm working with B2B companies in India.
              Our researchers verify every signal, source and contact, and our writers turn your expertise into posts
              in your voice.
            </p>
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

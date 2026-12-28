import { Check } from 'lucide-react';
import { images, type ImageRecord } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import Photo from '../../ui/Photo';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Steps from '../../ui/Steps';
import { BlockHeading, SamplePostCard } from '../ServiceParts';

const d = serviceDetails['brand-linkedin-content'];

/** The illustration beside each part. */
const partImage: Record<(typeof d.parts.items)[number]['id'], { image: ImageRecord; aspect: '4/5' | '3/2'; position?: string }> = {
  'company-page-posts': { image: images.scene07ProductDemo, aspect: '4/5', position: 'center 45%' },
  'executive-posts': { image: images.scene15ExecutiveVoice, aspect: '3/2' },
  'banners-profiles': { image: images.scene09EditorialReview, aspect: '3/2' },
  'look-and-feel': { image: images.scene11WritersDesk, aspect: '3/2' },
};

/**
 * Brand & LinkedIn Content: where every part starts (what is changing for your buyers), the four parts you can pick
 * from, the one-month pilot and three-month term, and the approval promise.
 */
export default function BrandLinkedInPage() {
  return (
    <>
      <Section surface="paper" labelledBy="bl-buyers-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:pr-6">
            <BlockHeading
              id="bl-buyers-title"
              title={d.buyers.heading.title}
              emphasis={d.buyers.heading.emphasis}
              support={d.buyers.support}
            />
          </div>
          <Reveal index={1} className="space-y-4 lg:col-span-5">
            <figure className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <figcaption className="text-label text-berry-700">{d.buyers.quoteLabel}</figcaption>
              <blockquote className="mt-2 font-display text-[1.5rem] font-bold leading-[1.2] tracking-[-0.015em] text-ink lg:text-[1.75rem]">
                &ldquo;{d.buyers.quote}&rdquo;
              </blockquote>
            </figure>
            <SamplePostCard label={d.buyers.samplePost.label} text={d.buyers.samplePost.text} />
          </Reveal>
        </div>
      </Section>

      <Section id="whats-included" surface="sand" labelledBy="bl-parts-title">
        <SectionHeading
          id="bl-parts-title"
          title={d.parts.heading.title}
          emphasis={d.parts.heading.emphasis}
          support={d.parts.support}
        />
        <ul className="mb-8 flex flex-wrap gap-2 md:mb-10">
          {d.parts.items.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="inline-flex items-center rounded-full border border-line bg-white px-4 py-2 text-small font-semibold text-berry-700 transition-colors duration-150 hover:border-berry-700/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500"
              >
                {p.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-6 md:space-y-8">
          {d.parts.items.map((p, i) => {
            const art = partImage[p.id];
            const flip = i % 2 === 1;
            return (
              <Reveal key={p.id}>
                <article
                  id={p.id}
                  aria-labelledby={`${p.id}-title`}
                  className="grid scroll-mt-28 items-center gap-8 rounded-3xl border border-line bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
                >
                  <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                    <p className="text-small font-semibold text-berry-700">{p.name}</p>
                    <BlockHeading
                      as="h3"
                      size="card"
                      id={`${p.id}-title`}
                      title={p.heading.title}
                      emphasis={p.heading.emphasis}
                      swash={false}
                      reveal={false}
                      className="mt-2"
                    />
                    <p className="mt-4 max-w-[60ch] text-body text-ink-soft">{p.text}</p>
                    <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                      {p.points.map((pt) => (
                        <li key={pt.title} className="flex gap-3">
                          <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 h-4 w-4 shrink-0 text-verify" />
                          <span>
                            <span className="block font-semibold text-ink">{pt.title}</span>
                            <span className="mt-0.5 block text-small text-ink-soft">{pt.text}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                    <Photo
                      image={art.image}
                      aspect={art.aspect}
                      position={art.position}
                      className={art.aspect === '4/5' ? 'max-lg:aspect-[16/10]' : ''}
                      sizes="(min-width: 1280px) 440px, (min-width: 1024px) 36vw, 100vw"
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section id="pilot" surface="paper" labelledBy="bl-steps-title">
        <SectionHeading
          id="bl-steps-title"
          title={d.steps.heading.title}
          emphasis={d.steps.heading.emphasis}
          support={d.steps.support}
        />
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <Steps items={d.steps.items} className="lg:col-span-7" />
          <Reveal className="lg:col-span-5">
            <article className="rounded-3xl border border-line bg-white p-6 sm:p-8 lg:p-10">
              <h3 className="font-display text-h3 text-ink">{d.terms.title}</h3>
              <ul className="mt-5 space-y-3">
                {d.terms.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-body text-ink-soft">
                    <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 h-4 w-4 shrink-0 text-verify" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </Section>

      <Section surface="ink-glow" labelledBy="bl-approval-title">
        <SectionHeading
          id="bl-approval-title"
          tone="dark"
          title={d.approval.heading.title}
          emphasis={d.approval.heading.emphasis}
          support={d.approval.support}
        />
        <Steps items={d.approval.steps} layout="columns" tone="dark" />
      </Section>
    </>
  );
}

import { images } from '../../content/images';
import { servicePath } from '../../content/services';
import Photo from '../ui/Photo';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { TextLink } from '../ui/Button';

/**
 * "Be the name they already know." (spec section 8, home section 3; deck slides 7 and 8). The interview illustration with
 * the deck's sample question overlapping it, the content promise, and the deck's sample post.
 */
export default function BrandContent() {
  return (
    <Section id="brand-content" surface="sand" labelledBy="brand-content-title">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative mx-auto w-full max-w-[400px] pb-10 pr-6 sm:pr-10 lg:col-span-5 lg:mx-0 lg:max-w-[380px] lg:pb-12 lg:pr-0">
          <Photo
            image={images.scene06Interview}
            aspect="4/5"
            position="center 28%"
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 400px, 90vw"
          />
          <figure className="absolute bottom-0 right-0 w-[78%] max-w-[300px] rounded-2xl bg-white p-5 shadow-[0_24px_48px_-24px_rgba(18,22,51,.35)] ring-1 ring-black/5 lg:-right-12 lg:p-6">
            <figcaption className="text-label text-berry-700">Sample interview question</figcaption>
            <blockquote className="mt-2 font-display text-[1.375rem] font-bold leading-[1.2] tracking-[-0.015em] text-berry-700 lg:text-2xl">
              &ldquo;What did a customer ask you this week?&rdquo;
            </blockquote>
          </figure>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-8 xl:pl-12">
          <SectionHeading
            id="brand-content-title"
            title={
              <>
                Be the name they
                <br className="hidden sm:block" />
              </>
            }
            emphasis="already know."
            className="mb-6 lg:!block lg:mb-6"
          />
          <Reveal index={1}>
            <p className="max-w-[56ch] text-body text-ink-soft">
              We interview you for 45 to 60 minutes, then turn your answers into LinkedIn posts in your voice. For
              your company&apos;s social pages, we turn buyer questions and product demos into posts.
            </p>

            <div className="mt-8 flex max-w-[460px] items-center gap-4 rounded-2xl border border-line bg-white p-4 pr-6">
              <img
                src={images.scene07ProductDemoSquare.src}
                width={images.scene07ProductDemoSquare.width}
                height={images.scene07ProductDemoSquare.height}
                alt={images.scene07ProductDemoSquare.alt}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 shrink-0 rounded-xl bg-paper-sand object-cover"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-medium leading-snug text-ink-muted">Sample post for an automation supplier</p>
                <p className="mt-1 font-semibold leading-snug text-ink">Can one robot handle three box sizes?</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
              <TextLink href={servicePath('executive-company-content')}>Executive &amp; Company Content</TextLink>
              <TextLink href={servicePath('brand-social-presence')}>Brand &amp; Social Presence</TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

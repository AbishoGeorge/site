import { brand, cta, demoHref, demoLinkProps } from '../brand';
import { images } from '../content/images';
import Logo from './Logo';
import { ArrowRight } from 'lucide-react';
import { TextLink } from './ui/Button';
import Container from './ui/Container';
import Reveal from './ui/Reveal';
import VenomButton from './ui/VenomButton';

/**
 * The closing call to action on every page (deck slide 10, spec home section 7): a paper section holding a
 * rounded photo panel (the coffee table, cups at the corners) with "Let's talk." centred in its empty middle.
 * Keeps id="contact" so existing #contact links still land here. The button is the living venom button, the one place
 * on each page that uses it: with a mouse, strands reach for the cursor and reel it in.
 */
export default function FinalCTA() {
  const bg = images.coffeeTable;
  const small = images.coffeeTableSmall;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-paper py-16 md:py-20 lg:py-24">
      <Container>
        {/* From md up the photo covers the panel, cups at the corners. On phones a centre crop would lose both cups,
            so the panel takes the table's colour and the photo is anchored bottom right at a fixed width, showing the
            right-hand cup under the text; a mask fades its top edge into the panel. */}
        <div className="relative isolate flex flex-col items-center overflow-hidden rounded-[32px] bg-[#F3E2CA] px-6 pb-[13.5rem] pt-14 ring-1 ring-black/5 md:min-h-[480px] md:justify-center md:bg-[#EFE6D8] md:py-16">
          <img
            src={bg.src}
            srcSet={`${small.src} ${small.width}w, ${bg.src} ${bg.width}w`}
            sizes="(min-width: 1200px) 1136px, (min-width: 768px) 100vw, 760px"
            width={bg.width}
            height={bg.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 right-0 -z-10 h-auto w-[760px] max-w-none [-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_45%)] [mask-image:linear-gradient(to_bottom,transparent,#000_45%)] md:inset-0 md:h-full md:w-full md:max-w-full md:object-cover md:object-center md:[-webkit-mask-image:none] md:[mask-image:none]"
          />
          <Reveal className="mx-auto max-w-[34rem] text-center">
            <Logo variant="dark" className="text-[15px]" />
            {/* Not a heading: the same closing panel sits on every page, and a repeated "Let's talk." heading would add
                nothing to each page's outline. The section is still named by this text (aria-labelledby). */}
            <p id="contact-title" className="mt-6 text-balance font-display text-display text-ink">
              Let&apos;s talk.
            </p>
            <p className="mx-auto mt-4 max-w-[40ch] text-lead text-ink-soft">
              Tell us what you sell and who you want to reach. We&apos;ll help you decide where to start.
            </p>
            <div className="mt-9 flex flex-col items-center gap-7">
              <VenomButton href={demoHref} {...demoLinkProps}>
                <span className="sm:hidden">{cta.short}</span>
                <span className="hidden sm:inline">{cta.long}</span>
                <ArrowRight aria-hidden="true" className="h-5 w-5 text-marigold-300" strokeWidth={2.5} />
              </VenomButton>
              <TextLink href={`mailto:${brand.email}`} arrow={false}>
                {brand.email}
              </TextLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

import { brand, cta, demoHref, demoLinkProps } from '../brand';
import { images } from '../content/images';
import Logo from './Logo';
import { Button, TextLink } from './ui/Button';
import Container from './ui/Container';
import Reveal from './ui/Reveal';

/**
 * The closing call to action on every page (deck slide 10, spec home section 7): a paper section holding a
 * rounded photo panel (the coffee table, cups at the corners) with "Let's talk." centred in its empty middle.
 * Keeps id="contact" so existing #contact links still land here.
 */
export default function FinalCTA() {
  const bg = images.coffeeTable;
  const small = images.coffeeTableSmall;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-paper py-16 md:py-20 lg:py-24">
      <Container>
        <div className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden rounded-[32px] bg-[#EFE6D8] px-6 py-16 ring-1 ring-black/5 md:min-h-[480px]">
          <img
            src={bg.src}
            srcSet={`${small.src} ${small.width}w, ${bg.src} ${bg.width}w`}
            sizes="(min-width: 1200px) 1136px, 100vw"
            width={bg.width}
            height={bg.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
          />
          <Reveal className="mx-auto max-w-[34rem] text-center">
            <Logo variant="dark" className="text-[15px]" />
            <h2 id="contact-title" className="mt-6 font-display text-display text-ink">
              Let&apos;s talk.
            </h2>
            <p className="mx-auto mt-4 max-w-[40ch] text-lead text-ink-soft">
              Tell us what you sell and who you want to reach. We&apos;ll help you decide where to start.
            </p>
            <div className="mt-8 flex flex-col items-center gap-5">
              <Button href={demoHref} {...demoLinkProps}>
                {cta.long}
              </Button>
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

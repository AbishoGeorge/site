import { cta, demoHref, demoLinkProps } from '../../brand';
import { engineSteps, verification } from '../../content/engine';
import { images } from '../../content/images';
import { servicePath } from '../../content/services';
import FinalCTA from '../FinalCTA';
import HowItStarts from '../HowItStarts';
import { Button, TextLink } from '../ui/Button';
import Container from '../ui/Container';
import Photo from '../ui/Photo';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import Steps from '../ui/Steps';
import { BlockHeading } from './ServiceParts';

/** "Every signal, source and contact, verified." (deck slide 2 wording) split for the heading. */
const verifyHeading = { title: 'Every signal, source and contact,', emphasis: 'verified.' };

/**
 * /how-it-works/ (spec section 9): how we find buyers worth calling. The hero carries the five numbered steps on a
 * static spine, then the verification promise, "How it starts" and the FinalCTA. No scroll effects.
 */
export default function EnginePage() {
  return (
    <>
      <section aria-labelledby="engine-title" className="bg-paper-halo pb-16 pt-10 md:pt-12 lg:pb-24 lg:pt-16">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <BlockHeading
              as="h1"
              size="display"
              id="engine-title"
              reveal={false}
              title="How we find buyers"
              emphasis="worth calling."
            />
            <p className="hero-in hero-in-lead mt-6 max-w-[42ch] text-lead text-ink-soft">
              Every account starts with a recent buying signal, a dated source and a verified contact.
            </p>
            <div className="hero-in hero-in-actions mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={demoHref} {...demoLinkProps}>
                {cta.long}
              </Button>
              <TextLink href={servicePath('account-map')}>See Account Map</TextLink>
            </div>
          </div>
          <div className="hero-in hero-in-card lg:col-span-6 lg:col-start-7">
            <h2 className="sr-only">The five steps</h2>
            <Steps
              reveal={false}
              className="rounded-3xl border border-line bg-white px-4 py-3 sm:px-8 sm:py-5"
              items={engineSteps.map((s) => ({ id: s.id, title: s.title, text: s.text }))}
            />
          </div>
        </Container>
      </section>

      <Section surface="sand" labelledBy="verify-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Layers of cut paper narrowing to one yellow dot: many signals checked down to the one worth acting on. */}
          <Reveal className="lg:col-span-5">
            <Photo
              image={images.scene08Verification}
              aspect="3/2"
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
              className="mx-auto max-w-[560px] lg:max-w-none"
            />
          </Reveal>
          <div className="lg:col-span-7">
            <BlockHeading id="verify-title" title={verifyHeading.title} emphasis={verifyHeading.emphasis} support={verification.text} />
          </div>
        </div>
      </Section>

      <HowItStarts />
      <FinalCTA />
    </>
  );
}

import { cta, demoHref, demoLinkProps } from '../../brand';
import { servicesFaqs } from '../../content/faqs';
import { images } from '../../content/images';
import FinalCTA from '../FinalCTA';
import HowItStarts from '../HowItStarts';
import Services from '../Services';
import { Button } from '../ui/Button';
import Container from '../ui/Container';
import Section from '../ui/Section';
import FAQ from '../FAQ';
import { BlockHeading } from './ServiceParts';

/**
 * /services/ (spec section 9, services overview): ink hero, the three deck group bands, "How it starts", the full
 * FAQ (anchor #faq) and the FinalCTA.
 */
export default function ServicesPage() {
  return (
    <>
      <section aria-labelledby="services-title" className="bg-ink-glow pb-16 pt-10 text-white md:pt-12 lg:pb-20 lg:pt-16">
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <BlockHeading
              as="h1"
              size="display"
              id="services-title"
              tone="dark"
              reveal={false}
              title="Where does your team"
              emphasis="need support?"
            />
            <p className="hero-in hero-in-lead mt-6 max-w-[48ch] text-lead text-mist">
              We help sales and marketing teams find the right buyers and write about what matters to them.
            </p>
            <div className="hero-in hero-in-actions mt-8 flex flex-wrap gap-3">
              <Button href={demoHref} {...demoLinkProps} tone="dark">
                {cta.long}
              </Button>
              <Button href="#find-buyers" variant="secondary-dark" arrow={false}>
                Compare the services
              </Button>
            </div>
          </div>
          {/* The Bengaluru pop-up book on a white tile (paper-craft art never sits directly on ink). The purple pop-up
              city is Custom Engagement's own image, on its card below and its page. */}
          <div className="hero-in hero-in-card mx-auto w-full max-w-[22rem] lg:col-span-5 lg:max-w-[26rem] lg:justify-self-end">
            <div className="overflow-hidden rounded-3xl bg-white p-4 ring-1 ring-white/10">
              <img
                src={images.bengaluruBook.src}
                width={images.bengaluruBook.width}
                height={images.bengaluruBook.height}
                alt={images.bengaluruBook.alt}
                decoding="async"
                className="block aspect-[6/5] h-auto w-full object-cover object-[center_62%] mix-blend-multiply"
              />
            </div>
          </div>
        </Container>
      </section>

      <Services />

      <HowItStarts />

      <Section id="faq" surface="sand" size="compact" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <BlockHeading
            id="faq-title"
            title="Before you"
            emphasis="book a call."
            support="Short answers to what buyers ask first."
            className="lg:col-span-4"
          />
          <div className="lg:col-span-8">
            <FAQ items={servicesFaqs} />
          </div>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}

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
import Photo from '../ui/Photo';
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
          {/* The paper city under the magnifying glass. Its own dark navy edges sit on the ink hero, so it needs no
              white tile. On phones the frame is cropped a little and stays centred on the yellow building. */}
          <div className="hero-in hero-in-card mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-[30rem] lg:justify-self-end">
            <Photo
              image={images.scene02Services}
              aspect="6/5"
              eager
              position="42% 42%"
              rounded="rounded-3xl"
              sizes="(min-width: 1024px) 480px, (min-width: 448px) 416px, 92vw"
              className="!bg-ink !ring-white/10"
            />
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

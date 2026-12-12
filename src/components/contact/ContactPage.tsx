import { Linkedin, Mail } from 'lucide-react';
import { brand } from '../../brand';
import { nextSteps } from '../../content/contact';
import { images } from '../../content/images';
import Container from '../ui/Container';
import IconTile from '../ui/IconTile';
import Photo from '../ui/Photo';
import SectionHeading from '../ui/SectionHeading';
import Steps from '../ui/Steps';
import ContactForm from './ContactForm';

/**
 * /contact/ (spec section 9): one paper section, grid 5/7. Left: "Let's talk.", the deck line, three steps to a
 * plan and the email and LinkedIn rows. Right: the form card. Everything is above the fold on desktop, so nothing
 * here uses the reveal system.
 */
export default function ContactPage() {
  return (
    <section aria-labelledby="contact-page-title" className="bg-paper-halo pb-16 pt-12 md:pb-20 lg:pb-28 lg:pt-20">
      <Container>
        {/* On phones the form comes straight after the heading; from lg up it sits on the right across both rows. */}
        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-0">
          <div className="lg:col-span-5 lg:row-start-1 lg:pr-6">
            <SectionHeading
              id="contact-page-title"
              as="h1"
              reveal={false}
              title="Let's"
              emphasis="talk."
              support="Tell us what you sell and who you want to reach. We'll help you decide where to start."
              className="mb-0 lg:mb-0 [&>div]:lg:col-span-12"
            />
          </div>

          <div className="hero-in hero-in-card lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:pr-6">
            <Photo
              image={images.scene10FirstConversation}
              aspect="16/10"
              eager
              priority={false}
              sizes="(min-width: 1280px) 440px, (min-width: 1024px) 36vw, 100vw"
              className="hero-in hero-in-lead"
            />
            <div className="hero-in hero-in-lead mt-10 lg:mt-8">
              <h2 className="font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">
                Three steps <span className="text-berry-700">to a plan.</span>
              </h2>
              <Steps items={nextSteps} size="sm" reveal={false} className="mt-3" />
            </div>

            <ul className="hero-in hero-in-actions mt-10 lg:mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4 transition-[border-color] duration-150 hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <IconTile icon={Mail} />
                  <span className="min-w-0">
                    <span className="block text-small text-ink-muted">Email</span>
                    <span className="block truncate font-semibold text-ink">{brand.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={brand.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4 transition-[border-color] duration-150 hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <IconTile icon={Linkedin} />
                  <span className="min-w-0">
                    <span className="block text-small text-ink-muted">LinkedIn</span>
                    <span className="block font-semibold text-ink">Follow {brand.tm}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

        </div>
      </Container>
    </section>
  );
}

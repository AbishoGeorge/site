import { Linkedin, Mail } from 'lucide-react';
import { brand } from '../../brand';
import { nextSteps } from '../../content/contact';
import Container from '../ui/Container';
import IconTile from '../ui/IconTile';
import SectionHeading from '../ui/SectionHeading';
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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pr-6">
            <SectionHeading
              id="contact-page-title"
              as="h1"
              reveal={false}
              title="Let's"
              emphasis="talk."
              support="Tell us what you sell and who you want to reach. We'll help you decide where to start."
              className="mb-0 lg:mb-0 [&>div]:lg:col-span-12"
            />

            <div className="hero-in hero-in-lead mt-10 lg:mt-12">
              <h2 className="font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">
                Three steps <span className="text-berry-700">to a plan.</span>
              </h2>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-950 font-display text-base font-extrabold text-marigold-400"
                    >
                      {i + 1}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="text-body font-semibold text-ink">
                        <span className="sr-only">Step {i + 1}: </span>
                        {s.title}
                      </h3>
                      <p className="mt-0.5 text-small text-ink-soft">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="hero-in hero-in-actions mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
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

          <div className="hero-in hero-in-card lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

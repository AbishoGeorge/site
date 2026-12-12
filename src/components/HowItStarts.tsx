import { cta, demoHref, demoLinkProps } from '../brand';
import { Button } from './ui/Button';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

/** How every project starts (deck slides 9 and 10). Shared by home, services, How it works and service pages. */
const startSteps = [
  { title: 'Free 30-minute call', text: 'Tell us your goal, audience and deadline.' },
  {
    title: 'Written scope in 3 working days',
    text: 'If we can help, you get a fixed price, delivery dates and milestones.',
  },
  { title: 'You decide', text: 'Nothing starts until you agree to the scope and price.' },
];

/**
 * "Know the price before you commit." An ink-glow band with three numbered steps and the primary CTA (spec home
 * section 4). Drop it into any page between content and the FinalCTA. Never place it next to another dark band.
 *
 * - id: section id (default "how-it-starts").
 * - button: show the CTA button (default true).
 */
export default function HowItStarts({ id = 'how-it-starts', button = true }: { id?: string; button?: boolean }) {
  return (
    <Section id={id} surface="ink-glow" labelledBy={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        tone="dark"
        title="Know the price"
        emphasis="before you commit."
        support="Every project starts with a free call and a written scope."
      />
      <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
        {startSteps.map((s, i) => (
          <Reveal as="li" key={s.title} index={i}>
            <div className="flex items-center">
              <span className="font-display text-stat tabular-nums text-marigold-400" aria-hidden="true">
                {i + 1}
              </span>
              {i < startSteps.length - 1 && (
                <span aria-hidden="true" className="ml-5 hidden h-px flex-1 bg-line-ink md:block" />
              )}
            </div>
            <h3 className="mt-5 font-display text-h3 text-white">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-2 max-w-[34ch] text-body text-mist">{s.text}</p>
          </Reveal>
        ))}
      </ol>
      {button && (
        <div className="mt-12 lg:mt-14">
          <Button href={demoHref} {...demoLinkProps} tone="dark">
            {cta.long}
          </Button>
        </div>
      )}
    </Section>
  );
}

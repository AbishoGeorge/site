import { cta, demoHref, demoLinkProps } from '../brand';
import { Button } from './ui/Button';
import Section from './ui/Section';
import { BlockHeading } from './services/ServiceParts';
import Steps from './ui/Steps';

/** How every project starts (deck slide 9, word for word: a free call, then a written scope). */
const startSteps = [
  { title: 'Free 30-minute call', text: 'Tell us your goal, audience and deadline.' },
  {
    title: 'Written scope in 3 working days',
    text: 'If we can help, you get a fixed price, delivery dates and milestones.',
  },
];

/**
 * "Know the price before you commit." An ink-glow band with the deck's two steps and the primary CTA (spec home
 * section 4). Drop it into any page between content and the FinalCTA. Never place it next to another dark band.
 *
 * - id: section id (default "how-it-starts").
 * - button: show the CTA button (default true).
 */
export default function HowItStarts({ id = 'how-it-starts', button = true }: { id?: string; button?: boolean }) {
  return (
    <Section id={id} surface="ink-glow" labelledBy={`${id}-title`}>
      <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-5">
          <BlockHeading
            id={`${id}-title`}
            tone="dark"
            title="Know the price"
            emphasis="before you commit."
            support="Every project starts with a free call and a written scope."
          />
          {button && (
            <div className="mt-8">
              <Button href={demoHref} {...demoLinkProps} tone="dark">
                {cta.long}
              </Button>
            </div>
          )}
        </div>
        <Steps items={startSteps} layout="columns" tone="dark" className="lg:col-span-7" />
      </div>
    </Section>
  );
}

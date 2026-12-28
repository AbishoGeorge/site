import { Check } from 'lucide-react';
import { bookServiceHref, cta, demoLinkProps } from '../../brand';
import { serviceById, servicePath } from '../../content/services';
import AccountCard from '../AccountCard';
import { BlockHeading } from '../services/ServiceParts';
import { Button, TextLink } from '../ui/Button';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

const service = serviceById('account-map')!;

/** The two headline figures: how many accounts, and how many verified contacts at each. */
const figures = service.facts.slice(0, 2);

/** What else every account comes with (deck slide 4). The lead above already covers the source and the score. */
const extras = [
  'A suggested topic for each contact, based on the signal',
  'Optional monthly refresh: 25 to 50 new accounts and a weekly update',
];

/**
 * "Know which accounts to call, and why now." Account Map, the main service line, highlighted on the home page
 * straight after the services overview and before the brand content: an ink band with its two headline figures,
 * what else every account comes with, and the deck's fictional ABC Ltd example. Sized to fit one laptop screen
 * below the navbar (from 1280 x 720), so the whole section is seen at once.
 */
export default function AccountMapFeature() {
  return (
    <Section id="account-map" surface="ink-glow" size="none" className="py-14 md:py-16 lg:py-8" labelledBy="account-map-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:pr-4">
          <p className="text-small font-semibold text-marigold-300">{service.name}</p>
          <BlockHeading
            id="account-map-title"
            tone="dark"
            title="Know which accounts to call,"
            emphasis="and why now."
            support={service.outcome}
            className="mt-2"
          />

          <Reveal index={1}>
            {/* Phones: one figure per row, beside its caption. From sm: two columns, figure above. */}
            <dl className="mt-6 grid gap-4 border-y border-line-ink py-4 sm:grid-cols-2 sm:gap-6">
              {figures.map((f) => (
                <div
                  key={f.label}
                  className="grid grid-cols-[8.25rem_1fr] items-baseline gap-3 sm:flex sm:flex-col-reverse sm:justify-end sm:gap-0"
                >
                  <dt className="text-small text-mist sm:mt-1.5">{f.label}</dt>
                  <dd className="order-first whitespace-nowrap font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.02em] text-marigold-400 sm:order-none sm:text-[2.25rem]">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-4 space-y-2">
              {extras.map((p) => (
                <li key={p} className="flex items-start gap-3 text-body text-mist">
                  <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 h-4 w-4 shrink-0 text-verify" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <Button href={bookServiceHref(service.id)} {...demoLinkProps} tone="dark" className="justify-center">
                {cta.long}
              </Button>
              <TextLink href={servicePath(service.id)} tone="dark">
                See what&apos;s in an Account Map
              </TextLink>
            </div>
          </Reveal>
        </div>

        <Reveal index={2} className="lg:col-span-6">
          <figure className="flex flex-col items-center lg:items-end">
            <AccountCard compact />
            <figcaption className="mt-3 text-center text-small text-mist lg:text-right">
              A fictional example of one account in an Account Map.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

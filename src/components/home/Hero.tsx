import { cta, demoHref, demoLinkProps } from '../../brand';
import { SERVICES_PATH } from '../../content/services';
import AccountCard from '../AccountCard';
import { Button } from '../ui/Button';
import Chip from '../ui/Chip';
import Container from '../ui/Container';
import Swash from '../ui/Swash';

// Two chips, so they sit on one row at every width. "Posts in your voice" is the brand content section's job.
const proof = ['Every signal dated', 'Verified contacts'];

/**
 * Home hero (spec section 8, home section 1). Ink glow band, copy on the left and the deck's worked example on
 * the right. Everything is in the prerendered HTML and visible without JS: the h1 is static (its swash draws on
 * load) and the rest uses the CSS-only .hero-in entrance. No framer, no filters, nothing loops.
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink-glow text-white">
      <Container className="grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-6 xl:col-span-6">
          <h1 id="hero-title" className="font-display text-display text-white xl:text-[3.75rem]">
            Know who to reach.{' '}
            <span className="relative inline-block text-berry-300 sm:whitespace-nowrap">
              Know what to say.
              <Swash tone="dark" auto />
            </span>
          </h1>
          <p className="hero-in hero-in-lead mt-6 max-w-[46ch] text-lead text-mist">
            Market intelligence and brand content from Bengaluru. Find the accounts with a recent reason to buy, and
            the right people to talk to.
          </p>
          <div className="hero-in hero-in-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={demoHref} {...demoLinkProps} tone="dark" className="justify-center">
              {cta.long}
            </Button>
            <Button href={SERVICES_PATH} variant="secondary-dark" className="justify-center">
              See our services
            </Button>
          </div>
          <ul aria-label="What you get" className="hero-in hero-in-chips mt-8 flex flex-wrap gap-2">
            {proof.map((c) => (
              <li key={c}>
                <Chip tone="dark">{c}</Chip>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6 lg:justify-self-end">
          {/* A soft static berry glow behind the card: a radial gradient, no filter, no animation. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-16 bg-[radial-gradient(closest-side,rgba(124,58,237,.42),rgba(124,58,237,.12)_55%,transparent)] sm:-inset-x-20"
          />
          <div className="hero-in hero-in-card relative">
            <AccountCard animate />
          </div>
        </div>
      </Container>
    </section>
  );
}

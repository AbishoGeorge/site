import { useEffect, type MouseEvent, type ReactNode } from 'react';
import { ArrowRight, Building2, Check, Info } from 'lucide-react';
import { USE_CASE_SERVICE, stories, type Story } from '../../content/stories';
import { cta, demoHref, demoLinkProps } from '../../brand';
import { USE_CASES_PATH, useRoute } from '../../route';
import { HOME_TITLE, pages } from '../../seo';
import { pathToService } from '../services/links';
import OverlayShell from '../overlay/OverlayShell';
import { useHashOverlay } from '../overlay/useHashOverlay';
import { Button } from '../ui/Button';
import Chip from '../ui/Chip';
import IconTile from '../ui/IconTile';
import Photo from '../ui/Photo';
import { industryIcon } from './industryIcon';
import { industryImage } from './industryImage';
import { USE_CASE_HASH, openUseCase, pathToUseCase } from './links';

/**
 * A use case opens two ways: as a panel over the page from the URL hash (links inside the site), or as its own
 * page at /use-cases/<id>/ (what search engines, AI tools and shared links load). The page is the same panel, open
 * from the first render, so it is in the HTML that is built for that address. Closing a use case's own page goes
 * to the use cases index.
 */
export default function UseCasePage() {
  const hash = useHashOverlay(USE_CASE_HASH);
  const route = useRoute();
  const routeId = route.useCase;
  const id = hash.open ? hash.param : routeId;
  const story = stories.find((s) => s.id === id);
  const next = story ? stories[(stories.indexOf(story) + 1) % stories.length] : undefined;
  const asPage = !hash.open && !!routeId;
  const { go } = route;

  // If a panel opens from the hash on a use case's own page, the address moves to the use cases index, so closing
  // the panel lands there.
  useEffect(() => {
    if (hash.open && routeId) go(USE_CASES_PATH + window.location.hash);
  }, [hash.open, routeId, go]);

  const goTo = (path: string) => {
    go(path);
    document.title = pages.find((p) => p.path === path)?.title ?? HOME_TITLE;
  };

  // "Next example" swaps use cases in place, so Back still leaves in one step. On a use case's own page it moves to
  // the next one's page; in the panel it changes the hash.
  const openNext = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!next) return;
    if (!asPage) return openUseCase(e, next.id, true);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    goTo(pathToUseCase(next.id));
  };

  return (
    <OverlayShell
      open={!!story}
      onClose={asPage ? () => goTo(USE_CASES_PATH) : hash.close}
      backLabel={asPage ? 'Use cases' : 'Back'}
      label={story ? story.useCase.title : 'Use case'}
      scrollKey={id}
      appear={!asPage}
    >
      {story && next && (
        <UseCase key={story.id} story={story} next={next} onNext={openNext} headingLevel={asPage ? 1 : 2} />
      )}
    </OverlayShell>
  );
}

/** One illustrative example, read top to bottom: the problem, how an Account Map helps, what the team gets. */
function UseCase({
  story: item,
  next,
  onNext,
  headingLevel,
}: {
  story: Story;
  next: Story;
  onNext: (e: MouseEvent<HTMLAnchorElement>) => void;
  headingLevel: 1 | 2;
}) {
  const Title = headingLevel === 1 ? 'h1' : 'h2';
  const Sub = headingLevel === 1 ? 'h2' : 'h3';
  const Icon = industryIcon[item.icon];
  const NextIcon = industryIcon[next.icon];
  const story = item.useCase;
  const scene = industryImage[item.id];

  return (
    <article className="mx-auto max-w-3xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
      <header>
        <div className="flex flex-wrap items-center gap-3">
          <IconTile icon={Icon} />
          <span className="text-small font-semibold text-ink">{item.tag}</span>
          <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-marigold-100 px-3 text-[13px] font-medium text-marigold-700">
            <Info aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
            Illustrative example
          </span>
        </div>
        <Title className="mt-5 font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink [text-wrap:balance]">
          {story.title}
        </Title>
        {scene && (
          <Photo
            image={scene}
            aspect="3/2"
            eager={headingLevel === 1}
            sizes="(min-width: 768px) 704px, 100vw"
            className="mt-6"
          />
        )}
        <p className="mt-5 flex items-start gap-3 rounded-2xl border border-line bg-white p-4 text-body text-ink-soft">
          <Building2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-berry-700" strokeWidth={1.75} />
          <span>
            <span className="font-semibold text-ink">The company: </span>
            {story.company}
          </span>
        </p>
      </header>

      <div className="mt-12 space-y-12">
        <Block heading={Sub} title="The" emphasis="problem.">
          <p>{story.problem}</p>
        </Block>

        <Block heading={Sub} title={`How an ${USE_CASE_SERVICE}`} emphasis="helps.">
          <p>{story.solution}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Signals in this example">
            {story.signals.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
        </Block>

        <Block heading={Sub} title="What your team" emphasis="gets.">
          <ul className="space-y-3 rounded-2xl border border-line bg-white p-5 sm:p-6">
            {story.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-3">
                <Check aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-verify" strokeWidth={2.5} />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>

      <div className="bg-ink-glow mt-14 overflow-hidden rounded-3xl p-7 text-white sm:p-9">
        <Sub className="font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[2rem]">
          Find the accounts <span className="text-berry-300">in your market.</span>
        </Sub>
        <p className="mt-3 max-w-[52ch] text-lead text-mist">
          Tell us what you sell and who you want to reach. We&apos;ll help you decide where to start.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={demoHref} {...demoLinkProps} tone="dark">
            {cta.long}
          </Button>
          <Button href={pathToService('account-map')} variant="secondary-dark" arrow={false}>
            About {USE_CASE_SERVICE}
          </Button>
        </div>
      </div>

      <a
        href={pathToUseCase(next.id)}
        onClick={onNext}
        className="group mt-4 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(18,22,51,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:p-5"
      >
        <IconTile icon={NextIcon} />
        <span className="min-w-0 flex-1">
          <span className="block text-small text-ink-muted">Next example: {next.tag}</span>
          <span className="block truncate font-semibold text-ink">{next.useCase.title}</span>
        </span>
        <ArrowRight
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-berry-700 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      </a>
    </article>
  );
}

function Block({
  heading: Heading,
  title,
  emphasis,
  children,
}: {
  heading: 'h2' | 'h3';
  title: string;
  emphasis: string;
  children: ReactNode;
}) {
  return (
    <section>
      <Heading className="font-display text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[1.875rem]">
        {title} <span className="text-berry-700">{emphasis}</span>
      </Heading>
      <div className="mt-4 text-[1.0625rem] leading-[1.75] text-ink-soft">{children}</div>
    </section>
  );
}

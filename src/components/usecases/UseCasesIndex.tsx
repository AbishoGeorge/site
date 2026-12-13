import { ArrowRight, Info } from 'lucide-react';
import { images } from '../../content/images';
import { USE_CASE_SERVICE, stories } from '../../content/stories';
import FinalCTA from '../FinalCTA';
import { pathToService } from '../services/links';
import { TextLink } from '../ui/Button';
import Container from '../ui/Container';
import IconTile from '../ui/IconTile';
import PaperArt from '../ui/PaperArt';
import Photo from '../ui/Photo';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { industryIcon } from './industryIcon';
import { industryImage } from './industryImage';
import { openUseCase, pathToUseCase } from './links';

/** What every example comes back to: the Account Map deliverable, in deck words (slide 4). */
const parts = [
  {
    title: 'A dated signal',
    text: 'We link each signal to a dated source, so you can check it yourself.',
    image: images.calendarCheckSm,
  },
  {
    title: 'A fit and timing score',
    text: 'We score every account for fit and timing, so you know where to start.',
    image: images.barChartSm,
  },
  {
    title: 'Who to contact',
    text: 'You get 3 to 5 verified contacts per account and a suggested topic based on the signal.',
    image: images.chatBubblesSm,
  },
];

/**
 * The use cases index at /use-cases/: nine illustrative industry examples as linked cards, then what every example
 * has in common, then the FinalCTA. A plain click on a card opens the use case as a panel over this page; the link
 * itself is the use case's own page, for crawlers and new tabs.
 *
 * - behindOverlay (images): its pictures stay as sand frames while the use case covers it, and load once the
 *   panel is closed and this index is the page.
 * - behindOverlay: on a use case's own page (/use-cases/<id>/) this index renders behind the open use case, which
 *   carries the page's h1, so the index heading drops to h2.
 */
export default function UseCasesIndex({ behindOverlay = false }: { behindOverlay?: boolean }) {
  const CardHeading = behindOverlay ? 'h3' : 'h2';
  return (
    <>
      <section aria-labelledby="use-cases-title" className="bg-paper-halo pb-16 pt-12 md:pb-20 lg:pb-28 lg:pt-20">
        <Container>
          {/* Phones: the banner sits under the introduction. From lg up it moves beside the heading, so the fictional
              note and the first row of examples stay in the first screen. */}
          <div className="mb-6 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <SectionHeading
              id="use-cases-title"
              as={behindOverlay ? 'h2' : 'h1'}
              size="display"
              reveal={false}
              title="Example buying signals,"
              emphasis="by industry."
              support={`How an ${USE_CASE_SERVICE} could find accounts with recent buying signals, in nine industries.`}
              className="!mb-0 lg:col-span-7 [&>div]:lg:col-span-12"
            />
            <Photo
              image={images.scene12Industries}
              aspect="2/1"
              eager={!behindOverlay}
              deferred={behindOverlay}
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
              className="hero-in hero-in-lead lg:col-span-5"
            />
          </div>
          <p className="hero-in hero-in-lead mb-10 inline-flex max-w-full items-start gap-2.5 rounded-2xl bg-marigold-100 px-4 py-3 text-small text-marigold-700 lg:mb-14">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
            <span>
              <strong className="font-semibold">Illustrative examples.</strong> The companies and situations are
              fictional, and none of them are our clients.
            </span>
          </p>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {stories.map((s, i) => {
              const Icon = industryIcon[s.icon];
              const scene = industryImage[s.id];
              return (
                <Reveal as="li" key={s.id} index={i % 3}>
                  <a
                    href={pathToUseCase(s.id)}
                    onClick={(e) => openUseCase(e, s.id)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(18,22,51,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                  >
                    {scene && (
                      <Photo
                        image={scene}
                        aspect="3/2"
                        alt=""
                        rounded="rounded-xl"
                        sizes="(min-width: 1280px) 384px, (min-width: 768px) 46vw, 100vw"
                        deferred={behindOverlay}
                        className="m-2"
                      />
                    )}
                    <div className="flex flex-1 flex-col px-6 pb-6 pt-4 lg:px-7 lg:pb-7">
                      <span className="flex items-center gap-3">
                        <IconTile icon={Icon} />
                        <span className="text-label text-berry-700">{s.tag}</span>
                      </span>
                      <CardHeading className="mt-5 font-display text-h3 text-ink [text-wrap:balance]">
                        {s.useCase.title}
                      </CardHeading>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-semibold text-berry-700">
                        Read the example
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <Section surface="sand" labelledBy="use-cases-common">
        <SectionHeading
          id="use-cases-common"
          title="Every example,"
          emphasis="one deliverable."
          support={`Whatever the industry, an ${USE_CASE_SERVICE} gives you 25 to 50 accounts with recent buying signals.`}
          action={<TextLink href={pathToService('account-map')}>See what&apos;s included</TextLink>}
        />
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {parts.map((p, i) => (
            <Reveal as="li" key={p.title} index={i}>
              <div className="flex h-full gap-5 rounded-2xl border border-line bg-white p-6 lg:p-7">
                <PaperArt image={p.image} size={72} surface="bare" className="-ml-1 -mt-1" />
                <div>
                  <h3 className="font-display text-h3 text-ink">{p.title}</h3>
                  <p className="mt-2 text-body text-ink-soft">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FinalCTA />
    </>
  );
}

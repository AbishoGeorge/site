import { ArrowRight } from 'lucide-react';
import { USE_CASE_SERVICE, stories, type Story } from '../../content/stories';
import { pathToService } from '../services/links';
import { IndustryArt } from './IndustryArt';
import { industryIcon } from './industryStyle';
import { openUseCase, pathToUseCase } from './links';
import { SectionLabel } from '../ui/fx';

/** Use case cards running on a loop. Hovering or focusing a card pauses the strip. */
export default function UseCases() {
  const list = stories;
  // Short lists repeat so the strip is always wider than the screen; the second half repeats the first so the loop
  // has no seam.
  const half = Array.from({ length: Math.max(1, Math.ceil(8 / list.length)) }, () => list).flat();
  const loop = [...half, ...half];

  return (
    <section id="use-cases" className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="05" label="Use cases" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-10 gap-y-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-5xl">See how it works for teams like yours</h2>
          <p className="mt-3 text-slate-600">
            Each story follows one company through one specific problem, and how an {USE_CASE_SERVICE} solves it.
          </p>
        </div>
        <a
          href={pathToService('account-map')}
          className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 transition-colors hover:ring-slate-300"
        >
          About the {USE_CASE_SERVICE}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      <div className="group/strip relative mt-10 overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
        {/* Each card carries its own right padding (no flex gap) so the duplicated half lines up exactly. */}
        <ul
          style={{ animationDuration: `${half.length * 10}s` }}
          className="flex w-max max-w-none animate-[marquee_linear_infinite] py-3 pl-3 group-hover/strip:[animation-play-state:paused] group-focus-within/strip:[animation-play-state:paused]"
        >
          {loop.map((story, i) => {
            const copy = i >= list.length;
            return (
              <li key={`${story.id}-${i}`} className="pr-5 sm:pr-6" aria-hidden={copy || undefined}>
                <UseCaseCard story={story} tabIndex={copy ? -1 : undefined} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function UseCaseCard({ story, tabIndex }: { story: Story; tabIndex?: number }) {
  const Icon = industryIcon[story.icon];
  return (
    <a
      href={pathToUseCase(story.id)}
      onClick={(e) => openUseCase(e, story.id)}
      tabIndex={tabIndex}
      className="group relative block h-[420px] w-[290px] overflow-hidden rounded-[28px] bg-slate-900 text-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.7)] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 sm:h-[480px] sm:w-[360px]"
    >
      <IndustryArt
        visual={story.visual}
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
        <span className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20 backdrop-blur">
            <Icon className="h-[18px] w-[18px]" />
          </span>
          <span className="text-sm font-semibold text-white/90">{story.tag}</span>
        </span>
        <div>
          <p className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-[1.65rem]">
            {story.useCase.title}
          </p>
          <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-white/70 transition-all duration-300 group-hover:gap-2.5 group-hover:text-white">
            Read the use case
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </a>
  );
}

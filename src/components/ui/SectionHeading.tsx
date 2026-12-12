import type { ReactNode } from 'react';
import { useReveal } from './useReveal';
import Swash from './Swash';
import type { Tone } from './surfaces';

/**
 * The one heading pattern for every section on the site (spec section 4). It replaces every eyebrow, kicker and
 * section label: there are no small uppercase labels above headings anywhere.
 *
 * Renders: `{title} {emphasis}{after}` where the emphasis is in berry (berry-300 on dark) with the marigold swash
 * under it, an optional support line (lead size, max 52ch) and an optional action (usually a <TextLink>) that sits
 * to the right on desktop.
 *
 * Props:
 * - title, emphasis: the heading split around its one highlighted phrase, e.g. title="Where does your team"
 *   emphasis="need support?". Sentence case, about 8 words at most.
 * - after: optional text after the emphasis (rarely needed).
 * - support: optional line under the heading.
 * - action: optional node shown at the end of the row on desktop (below on mobile).
 * - tone: 'light' (default) or 'dark' for ink surfaces.
 * - align: 'left' (default) or 'center'.
 * - as: 'h2' (default) or 'h1'. h1 uses the display size, h2 the h2 size; override with `size`.
 * - swash: false to leave the swash off (e.g. h1s on inner pages that carry a photo). Use it on at most one
 *   heading per section.
 * - reveal: true (default) fades the header in on scroll and draws the swash then. Pass false above the fold
 *   (heroes): the heading is then static and the swash draws on load.
 * - The emphasis does not wrap from sm up (an inline-block that wraps would stretch the swash to the full column),
 *   so keep it to about 3 words.
 * - id: id for the heading element (for aria-labelledby on the section).
 * - className: extra classes on the header (for example `mb-0` to remove the built-in bottom margin).
 */
export default function SectionHeading({
  title,
  emphasis,
  after,
  support,
  action,
  tone = 'light',
  align = 'left',
  as: Tag = 'h2',
  size,
  swash = true,
  reveal = true,
  id,
  className = '',
}: {
  title: ReactNode;
  emphasis?: ReactNode;
  after?: ReactNode;
  support?: ReactNode;
  action?: ReactNode;
  tone?: Tone;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  size?: 'display' | 'h2';
  swash?: boolean;
  reveal?: boolean;
  id?: string;
  className?: string;
}) {
  const r = useReveal<HTMLElement>();
  const revealProps = reveal ? r : {};
  const dark = tone === 'dark';
  const center = align === 'center';
  const textSize = (size ?? (Tag === 'h1' ? 'display' : 'h2')) === 'display' ? 'text-display' : 'text-h2';

  return (
    <header
      {...revealProps}
      className={`mb-10 grid gap-5 lg:mb-14 ${center ? 'justify-items-center text-center' : 'lg:grid-cols-12 lg:items-end'} ${className}`}
    >
      <div className={center ? 'max-w-3xl' : 'lg:col-span-8'}>
        <Tag id={id} className={`font-display ${textSize} [text-wrap:balance] ${dark ? 'text-white' : 'text-ink'}`}>
          {title}
          {emphasis != null && (
            <>
              {' '}
              <span className={`relative inline-block sm:whitespace-nowrap ${dark ? 'text-berry-300' : 'text-berry-700'}`}>
                {emphasis}
                {swash && <Swash tone={tone} auto={!reveal} />}
              </span>
            </>
          )}
          {after}
        </Tag>
        {support && (
          <p className={`mt-4 max-w-[52ch] text-lead ${dark ? 'text-mist' : 'text-ink-soft'} ${center ? 'mx-auto' : ''}`}>
            {support}
          </p>
        )}
      </div>
      {action && <div className={center ? '' : 'lg:col-span-4 lg:justify-self-end'}>{action}</div>}
    </header>
  );
}

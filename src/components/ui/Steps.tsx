import Reveal from './Reveal';
import type { Tone } from './surfaces';

export interface Step {
  id?: string;
  title: string;
  text?: string;
}

/**
 * <Steps items layout tone size />: the site's two numbered-step styles (spec sections 8 and 9). Use this for every
 * numbered list of steps so they look the same on every page.
 *
 * - layout 'columns': steps side by side (stacked on phones), each with a large numeral joined to the next by a
 *   1 px rule. Marigold numerals on dark bands, berry on light. For short sequences in their own band
 *   (How it starts, the hiring steps).
 * - layout 'rows' (default): steps stacked, each with a berry (marigold on dark) numeral on a static hairline spine.
 *   For steps inside a column or card. size 'sm' is the compact version (no spine) for cards and side columns.
 * - Pass `id` on an item to make its row an anchor.
 *
 * Everything is static HTML; each step fades in with the shared reveal system (pass reveal={false} above the fold).
 */
export default function Steps({
  items,
  layout = 'rows',
  tone = 'light',
  size = 'md',
  reveal = true,
  className = '',
}: {
  items: readonly Step[];
  layout?: 'rows' | 'columns';
  tone?: Tone;
  size?: 'md' | 'sm';
  reveal?: boolean;
  className?: string;
}) {
  const dark = tone === 'dark';
  const numeral = dark ? 'text-marigold-400' : 'text-berry-700';
  const titleColor = dark ? 'text-white' : 'text-ink';
  const textColor = dark ? 'text-mist' : 'text-ink-soft';
  const rule = dark ? 'bg-line-ink' : 'bg-line-strong';

  if (layout === 'columns') {
    const cols =
      items.length === 2 ? 'md:grid-cols-2' : items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';
    // The rule to the next step shows only when the steps sit in one row.
    const ruleBp = items.length === 4 ? 'lg:block' : 'md:block';
    return (
      <ol className={`grid gap-10 md:gap-8 ${cols} ${className}`}>
        {items.map((s, i) => (
          <Reveal as="li" key={s.title} id={s.id} index={Math.min(i, 2)} disabled={!reveal}>
            <div className="flex items-center">
              <span aria-hidden="true" className={`font-display text-stat tabular-nums ${numeral}`}>
                {i + 1}
              </span>
              {i < items.length - 1 && <span aria-hidden="true" className={`ml-5 hidden h-px flex-1 ${rule} ${ruleBp}`} />}
            </div>
            <h3 className={`mt-4 font-display text-h3 ${titleColor}`}>
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            {s.text && <p className={`mt-2 max-w-[34ch] text-body ${textColor}`}>{s.text}</p>}
          </Reveal>
        ))}
      </ol>
    );
  }

  const sm = size === 'sm';
  return (
    <ol className={className}>
      {items.map((s, i) => (
        <Reveal
          as="li"
          key={s.title}
          id={s.id}
          index={Math.min(i, 2)}
          disabled={!reveal}
          className={`relative flex ${sm ? 'gap-4 py-2.5' : 'gap-5 py-4 sm:gap-7'}`}
        >
          {/* The spine joins the numerals; the compact rows are too close together to need one. */}
          {!sm && i < items.length - 1 && (
            <span
              aria-hidden="true"
              className={`absolute -bottom-2 left-[1.375rem] top-[4.25rem] w-px sm:left-7 sm:top-[5rem] ${rule}`}
            />
          )}
          <span
            aria-hidden="true"
            className={`relative flex shrink-0 items-center justify-center font-display font-extrabold tabular-nums ${numeral} ${
              sm ? 'h-9 w-9 text-[1.5rem]' : 'h-11 w-11 text-[1.75rem] sm:h-14 sm:w-14 sm:text-stat'
            }`}
          >
            {i + 1}
          </span>
          <div className={`min-w-0 ${sm ? 'pt-1' : 'pt-1.5 sm:pt-2.5'}`}>
            <h3 className={sm ? `text-body font-semibold ${titleColor}` : `font-display text-h3 ${titleColor}`}>
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            {s.text && (
              <p className={`max-w-[56ch] ${sm ? 'mt-0.5 text-small' : 'mt-1.5 text-body'} ${textColor}`}>{s.text}</p>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

import BerryMark from './BerryMark';

/** The deck wordmark draws each A as an open chevron (Λ). Sized to Manrope's cap height. */
function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 12"
      className="inline-block h-[0.72em] w-[0.66em] align-baseline"
      style={{ marginBottom: '-0.01em' }}
    >
      <path d="M1 12 L5 0.9 L9 12" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="miter" />
    </svg>
  );
}

/**
 * The Databery logo: the static berry mark and the DΛTΛBERY wordmark with ™. Static markup only (no canvas).
 *
 * - variant 'light' (default): for dark surfaces (navbar, footer, ink bands): "DATA" white, "BERY" berry-300.
 * - variant 'dark': for light surfaces: "DATA" ink, "BERY" berry-700.
 * - mark: show the berry mark before the wordmark (default true).
 * - className: size it with a text size class (the wordmark is 1em; the mark is 1.9em), e.g. text-[18px].
 * Its text is "Databery™" (visually hidden), so a link around it is named by its content: add any extra words,
 * such as " home", as sr-only text in the link rather than an aria-label.
 */
export default function Logo({
  variant = 'light',
  mark = true,
  className = '',
}: {
  variant?: 'light' | 'dark';
  mark?: boolean;
  className?: string;
}) {
  const light = variant === 'light';
  return (
    <span className={`inline-flex items-center gap-[0.5em] text-[18px] leading-none ${className}`}>
      {mark && <BerryMark tone={light ? 'dark' : 'light'} className="h-[1.9em] w-[1.9em] shrink-0 -translate-y-[0.06em]" />}
      {/* The visible letters are CSS generated content (and SVG chevrons), so page text, copy and paste, crawlers
          and screen readers all get the real name from the visually hidden "Databery™" instead of "DTBERY™". */}
      <span className="whitespace-nowrap font-display font-bold tracking-[0.12em]">
        <span className="sr-only">Databery™</span>
        <span aria-hidden="true" className="select-none">
          <span className={light ? 'text-white' : 'text-ink'}>
            <span className="before:content-['D']" />
            <Chevron />
            <span className="before:content-['T']" />
            <Chevron />
          </span>
          <span className={`before:content-['BERY'] ${light ? 'text-berry-300' : 'text-berry-700'}`} />
          <sup
            className={`ml-[0.1em] align-super text-[0.5em] font-semibold tracking-normal before:content-['™'] ${light ? 'text-berry-300' : 'text-berry-700'}`}
          />
        </span>
      </span>
    </span>
  );
}

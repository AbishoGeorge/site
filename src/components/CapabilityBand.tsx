import { Marquee } from './ui/fx';

/** What we do, in big type: two strips drifting in opposite directions, right under the hero. */
const rows = [
  ['Account intelligence', 'Buying signals', 'Market entry', 'Verified contacts', 'Competitor analysis'],
  ['Executive content', 'Brand presence', 'LinkedIn thought leadership', 'Social pages', 'Custom programs'],
];

function Row({ words, outlineFirst }: { words: string[]; outlineFirst?: boolean }) {
  return (
    <>
      {words.map((w, i) => {
        const outline = (i % 2 === 0) === !!outlineFirst;
        return (
          <span key={w} className="flex items-center">
            <span
              className={`whitespace-nowrap px-5 font-display text-4xl font-bold tracking-[-0.03em] sm:px-8 sm:text-6xl lg:text-7xl ${
                outline ? 'text-transparent [-webkit-text-stroke:1.5px_rgb(148_163_184)]' : 'text-slate-900'
              }`}
            >
              {w}
            </span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-indigo-500 sm:h-7 sm:w-7">
              <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
            </svg>
          </span>
        );
      })}
    </>
  );
}

export default function CapabilityBand() {
  return (
    <section aria-label="What we do" className="relative overflow-hidden border-b border-slate-200 py-10 sm:py-14">
      <p className="sr-only">
        Account intelligence, buying signals, market entry, verified contacts and competitor analysis. Executive content,
        brand presence, LinkedIn thought leadership, social pages and custom programs.
      </p>
      <div aria-hidden="true" className="space-y-3 sm:space-y-5">
        <Marquee seconds={55}>
          <Row words={rows[0]} />
        </Marquee>
        <Marquee seconds={60} reverse>
          <Row words={rows[1]} outlineFirst />
        </Marquee>
      </div>
    </section>
  );
}

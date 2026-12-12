import { BadgeCheck } from 'lucide-react';
import { images } from '../content/images';
import PaperArt from './ui/PaperArt';

/** The deck's worked example (slide 5). Explicitly fictional: the card says so. */
const example = {
  title: 'Why call ABC Ltd this week?',
  context: 'You sell training software for new hires. 200 of 1,000 companies fit your target profile.',
  signals: [
    { image: images.barChartSm, title: 'New funding', source: 'Company announcement', date: '3 Dec' },
    { image: images.peopleSm, title: '40 job openings', source: 'ABC Ltd careers page', date: '5 Dec' },
  ],
  contact: {
    name: 'Priya Rao',
    role: 'Head of HR · First call',
    phone: '+91 XXXXX XXXXX',
    email: 'priya.rao@example.com',
    note: 'The CFO approves the budget.',
  },
  why: 'Call before HR chooses a training platform for the new hires.',
  // Non-breaking spaces keep the range on one line.
  opener: 'Suggested opener: How will you train 40 new hires over the next 2\u00a0to\u00a03\u00a0months?',
};

/**
 * The product card: one Account Map entry, as the deck's fictional "Why call ABC Ltd this week?" example (spec
 * section 6). Static HTML, reused on the home hero and the Account Map page.
 *
 * - heading: the element for the card title (default h3; use h2 if the card opens its own section).
 * - animate: stagger the two signal rows in with the CSS hero entrance (only in a hero, above the fold).
 * - compact: tighter padding and smaller title, for narrow columns.
 * - className: width and placement (the card is w-full, up to 540 px).
 */
export default function AccountCard({
  heading: Heading = 'h3',
  animate = false,
  compact = false,
  className = '',
}: {
  heading?: 'h2' | 'h3';
  animate?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const c = example.contact;
  return (
    <article
      aria-label="Fictional example of an Account Map entry"
      className={`w-full max-w-[540px] rounded-3xl bg-white text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,.55)] ring-1 ring-black/5 ${
        compact ? 'p-5' : 'p-6 lg:p-7'
      } ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <Heading className={`font-display font-extrabold tracking-[-0.02em] ${compact ? 'text-lg' : 'text-[1.375rem] leading-tight'}`}>
          {example.title}
        </Heading>
        <span className="inline-flex h-7 items-center rounded-full bg-marigold-100 px-3 text-[13px] font-semibold text-marigold-700">
          This week
        </span>
      </div>
      <p className="mt-1 text-[13px] text-ink-muted">Fictional example</p>
      <p className="mt-3 text-small text-ink-soft">{example.context}</p>

      <div className="mt-5 grid gap-5 border-t border-line pt-5 sm:grid-cols-[1.3fr_1fr] sm:gap-0">
        <div className="sm:pr-4">
          <p className="text-label text-berry-700">Last week&apos;s buying signals</p>
          <ul className="mt-3 space-y-3">
            {example.signals.map((s, i) => (
              <li
                key={s.title}
                className={`flex items-center gap-2.5 ${animate ? `hero-in ${i === 0 ? 'hero-in-row1' : 'hero-in-row2'}` : ''}`}
              >
                <PaperArt image={s.image} size={48} surface="bare" eager className="rounded-xl" />
                <span className="min-w-0">
                  <span className="block font-display text-base font-bold leading-snug">{s.title}</span>
                  <span className="block text-[13px] leading-snug text-ink-muted">
                    {s.source}, <span className="whitespace-nowrap">{s.date}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line pt-5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <p className="text-label text-berry-700">ABC Ltd, verified contact</p>
          <p className="mt-3 font-display text-lg font-bold leading-tight">{c.name}</p>
          <p className="mt-0.5 text-small font-semibold text-berry-700">{c.role}</p>
          <ul className="mt-3 space-y-1.5 text-small text-ink">
            {[c.phone, c.email].map((v) => (
              <li key={v} className="flex items-center gap-2">
                <BadgeCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-verify" strokeWidth={2} />
                <span className="min-w-0 break-all">{v}</span>
                <span className="sr-only">(verified)</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-small text-ink-soft">{c.note}</p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-berry-50 p-4">
        <p className="text-small font-bold text-ink">{example.why}</p>
        <p className="mt-1 text-small font-semibold text-berry-700">{example.opener}</p>
      </div>
    </article>
  );
}

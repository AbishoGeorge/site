import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import type { Faq } from '../content/faqs';
import { focusRing } from './ui/surfaces';

/**
 * <FAQ items />: the site's FAQ accordion (spec section 6). A white panel of rows split by hairlines. Every row
 * starts closed; each question is a real <button aria-expanded aria-controls>. The answer opens with the
 * grid-template-rows 0fr to 1fr transition (220 ms) and the plus turns 45 degrees (transform only). Answers are
 * always in the HTML: without JS (no `.js` class on <html>) they show open; with JS, closed answers are collapsed
 * and `visibility: hidden`, so assistive tech skips them until opened.
 *
 * Used by the home FAQ (src/components/home/HomeFAQ.tsx) and available for the full list on other pages:
 *   <FAQ items={faqs} />
 */
export default function FAQ({ items, className = '' }: { items: Faq[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className={`divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white ${className}`}>
      {items.map((f, i) => {
        const isOpen = open.has(i);
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          // The hover tint sits on the whole item, so an open item reads as one block (question and answer).
          <li key={f.q} className="transition-colors duration-150 has-[button:hover]:bg-paper">
            <h3 className="font-sans">
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className={`group flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-7 sm:py-6 ${focusRing(
                  'light'
                )} focus-visible:ring-inset focus-visible:ring-offset-0`}
              >
                <span className="font-sans text-[1.0625rem] font-semibold leading-snug text-ink [text-wrap:pretty]">{f.q}</span>
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-150 ${
                    isOpen ? 'bg-berry-700 text-white' : 'bg-berry-50 text-berry-700 group-hover:bg-berry-100'
                  }`}
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-[220ms] ease-brand ${isOpen ? 'rotate-45' : ''}`}
                    strokeWidth={2.25}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows,visibility] duration-[220ms] ease-brand ${
                isOpen ? 'visible grid-rows-[1fr]' : 'grid-rows-[1fr] [.js_&]:invisible [.js_&]:grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`-mt-1 max-w-[62ch] px-5 pb-6 text-body text-ink-soft transition-opacity duration-[220ms] sm:px-7 ${
                    isOpen ? 'opacity-100' : '[.js_&]:opacity-0'
                  }`}
                >
                  {f.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

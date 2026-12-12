import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

/*
 * The reveal system's JS half (the CSS half is in src/index.css, the inline head script in index.html).
 *
 * Elements render `data-reveal` on the server. When JS runs, `.js [data-reveal]:not([data-in])` hides them; this hook
 * adds `data-in` once the element scrolls into view (one shared IntersectionObserver for the whole page, and each
 * element is observed once), and the CSS transitions it in. Without JS nothing is hidden, and if hydration never
 * finishes the head script adds `.reveal-all` after 4 s.
 *
 * Use it on section headers and the first row of cards only (spec section 7). Stagger at most 3 items, 60 ms apart.
 */

type Callback = () => void;
const callbacks = new Map<Element, Callback>();
let observer: IntersectionObserver | null = null;

function shared() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        observer?.unobserve(e.target);
        callbacks.get(e.target)?.();
        callbacks.delete(e.target);
      }
    },
    // Trigger when the element's top passes 90% of the viewport height. A margin rather than a ratio threshold, so
    // elements taller than the viewport still reveal.
    { rootMargin: '0px 0px -10% 0px', threshold: 0 }
  );
  return observer;
}

/** Stagger step and cap (spec: 60 ms, at most 3 items). */
export const REVEAL_STEP_MS = 60;
const MAX_STAGGER = 3;

export interface RevealProps<T extends Element> {
  ref: RefObject<T>;
  'data-reveal': '';
  'data-in'?: '';
  style?: CSSProperties;
}

/**
 * Spread the result onto the element to reveal: `const r = useReveal<HTMLDivElement>(); <div {...r} />`.
 * `index` staggers siblings (0, 1, 2; values above 2 get the same delay as 2).
 * If you also need a style prop, merge it with `r.style`.
 */
export function useReveal<T extends Element = HTMLDivElement>(index = 0): RevealProps<T> {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = shared();
    callbacks.set(el, () => setShown(true));
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, [shown]);

  const step = Math.min(Math.max(index, 0), MAX_STAGGER - 1);
  return {
    ref,
    'data-reveal': '',
    'data-in': shown ? '' : undefined,
    style: step ? ({ '--d': `${step * REVEAL_STEP_MS}ms` } as CSSProperties) : undefined,
  };
}

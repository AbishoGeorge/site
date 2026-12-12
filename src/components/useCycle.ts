import { useEffect, useState, type RefObject } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/** Steps through 0..count-1 while the element is on screen; stays put for visitors who prefer less motion. */
export function useCycle(ref: RefObject<HTMLElement>, count: number, ms: number) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.3 });
  useEffect(() => {
    if (reduce || !inView || count < 2) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [count, ms, reduce, inView]);
  return i;
}

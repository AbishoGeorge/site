import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { ease } from './presets';

/** Fades and rises into place the first time it scrolls into view. */
export function Reveal({
  delay = 0,
  y = 22,
  children,
  ...rest
}: { delay?: number; y?: number; children: ReactNode } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.65, delay, ease }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Counts up to the number at the start of `value` (e.g. "25 to 50" counts to 25, then shows the full text) once it is
 * on screen. Text without a leading number is shown as is.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const m = /^(\d+)(.*)$/.exec(value);
  const target = m ? Number(m[1]) : 0;
  const counts = !!m;
  const [n, setN] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (!counts || !inView || reduce || started.current) return;
    started.current = true;
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      started.current = false;
      setN(target);
    };
  }, [inView, reduce, target, counts]);

  return (
    <span ref={ref} className={className}>
      {m ? `${n}${n === target ? m[2] : ''}` : value}
    </span>
  );
}

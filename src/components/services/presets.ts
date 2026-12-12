/** Shared easing and stagger settings for the service pages' animations. */
export const ease = [0.22, 1, 0.36, 1] as const;

/** Props for a list whose items rise in one after another. Pair with `staggerItem`. */
export const staggerList = (gap = 0.08, delay = 0) => ({
  initial: 'hidden',
  whileInView: 'shown',
  viewport: { once: true, margin: '-70px' },
  variants: { hidden: {}, shown: { transition: { staggerChildren: gap, delayChildren: delay } } },
});

export const staggerItem = {
  variants: {
    hidden: { opacity: 0, y: 18 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
  },
};

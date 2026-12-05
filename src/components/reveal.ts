const ease = [0.22, 1, 0.36, 1] as const;

/** Props for a block that fades up as it scrolls into view. Without JavaScript it is simply shown (index.html). */
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, delay, ease },
});

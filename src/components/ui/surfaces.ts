export type Surface = 'paper' | 'sand' | 'white' | 'ink' | 'ink-glow';

/** Background and default text colour for each surface. Never put two identical surfaces next to each other. */
export const surfaceClass: Record<Surface, string> = {
  paper: 'bg-paper text-ink',
  sand: 'bg-paper-sand text-ink',
  white: 'bg-white text-ink',
  ink: 'bg-ink-950 text-white',
  'ink-glow': 'bg-ink-glow text-white',
};

/** Whether a surface is dark, for picking `tone="dark"` on the content inside it. */
export const isDark = (s: Surface) => s === 'ink' || s === 'ink-glow';

/** Light or dark: the `tone` prop most primitives take, matching the surface they sit on. */
export type Tone = 'light' | 'dark';

/** The focus ring every interactive primitive uses; the offset colour matches the surface. */
export const focusRing = (tone: Tone = 'light') =>
  `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 ${
    tone === 'dark' ? 'focus-visible:ring-offset-ink-950' : 'focus-visible:ring-offset-paper'
  }`;

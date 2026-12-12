import plugin from 'tailwindcss/plugin';

/**
 * Design tokens for the "Clear proof, warm ink" system (see the design spec, sections 2 and 3).
 *
 * Colour roles, in short:
 * - paper (ivory) and paper-sand are the light surfaces; paper-white is for cards, forms and image tiles.
 * - ink-950 is every dark band (hero, How it starts, navbar, footer); ink is headings on light; ink-soft is body
 *   text on light; ink-muted is captions on ivory or white only (never on sand, where it fails AA).
 * - berry-700 is the heading highlight, links and service names on light; berry-300 is the same on ink.
 * - marigold means "the next step": primary buttons (marigold-400 with ink text), numerals on dark and the swash.
 *   Never use marigold-400 as text on light and never put white text on marigold. marigold-700 is the rare
 *   marigold text on light.
 * - mist / mist-dim are body and caption text on ink.
 * - verify is for verified ticks only (DEFAULT on light, light on dark).
 *
 * Do not override Tailwind's default slate or gray.
 */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#121633',
          950: '#0B1030',
          900: '#121633',
          800: '#1C2148',
          700: '#2A3060',
          soft: '#4A4F6A',
          muted: '#6B7089',
        },
        paper: { DEFAULT: '#FBF8F3', sand: '#F3EDE2', white: '#FFFFFF' },
        line: { DEFAULT: '#E6DFD2', strong: '#D9D0BF', ink: '#2A3060' },
        berry: {
          50: '#F4F0FD',
          100: '#EDE7FB',
          300: '#C4B5FD',
          500: '#7C3AED',
          700: '#5B2EA6',
          800: '#4A2390',
          900: '#2E1A5C',
        },
        marigold: { 100: '#FDEBC8', 300: '#FAD089', 400: '#F7B548', 500: '#F5A524', 700: '#8A4F06' },
        // Text on ink.
        mist: { DEFAULT: '#B7BCD6', dim: '#8E93B0' },
        // Verified ticks only (light surfaces / dark surfaces).
        verify: { DEFAULT: '#0F766E', light: '#34D399' },
      },
      fontFamily: {
        // Self-hosted variable fonts (@fontsource-variable), with metric-matched local fallbacks from index.css
        // so the swap barely moves text. Weights used: Manrope 700 and 800; Inter 400, 500 and 600.
        sans: ['"Inter Variable"', '"Inter Fallback"', 'system-ui', 'sans-serif'],
        display: ['"Manrope Variable"', '"Manrope Fallback"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // display, h2, h3 and stat go with font-display (stats add tabular-nums); the rest are Inter.
        display: ['clamp(2.5rem, 1.6rem + 3.6vw, 4.25rem)', { lineHeight: '1.04', letterSpacing: '-0.035em', fontWeight: '800' }], // 40 to 68
        h2: ['clamp(1.875rem, 1.4rem + 1.9vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: '800' }], // 30 to 44
        h3: ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '700' }],
        stat: ['clamp(2.25rem, 1.8rem + 1.5vw, 3rem)', { lineHeight: '1', letterSpacing: '-0.03em', fontWeight: '800' }],
        lead: ['clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem)', { lineHeight: '1.55' }], // 17 to 19
        body: ['1.0625rem', { lineHeight: '1.65' }], // 17
        small: ['0.875rem', { lineHeight: '1.5' }],
        label: ['0.8125rem', { lineHeight: '1.4', fontWeight: '600' }], // in-card labels only, sentence case
      },
      maxWidth: {
        container: '75rem', // 1200 px, see <Container>
      },
      borderRadius: {
        '4xl': '2rem',
      },
      transitionTimingFunction: {
        // The one easing curve for everything (spec section 7).
        brand: 'cubic-bezier(.2,.7,.2,1)',
      },
    },
  },
  plugins: [
    // tiny: very short viewports, such as small phones with the browser bars showing. A variant rather than a
    // screen, so the min-[...] breakpoints keep working.
    plugin(({ addVariant }) => addVariant('tiny', '@media (max-height: 600px)')),
  ],
};

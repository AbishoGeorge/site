import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

/**
 * Shared visual pieces for the marketing pages: numbered section labels, a marquee, cursor spotlight cards, an
 * aurora backdrop for dark bands and a scroll-lit statement. Calm by design: no bounce, no cartoon motion, and
 * everything settles when the visitor prefers reduced motion.
 */

/** "01 / Services" style label that opens a section, with a hairline after it. */
export function SectionLabel({
  index,
  label,
  light,
  center,
  className = '',
}: {
  index: string;
  label: string;
  light?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] ${
        light ? 'text-slate-400' : 'text-slate-500'
      } ${center ? 'justify-center' : ''} ${className}`}
    >
      <span className={light ? 'text-violet-300' : 'text-indigo-600'}>{index}</span>
      <span aria-hidden="true" className={`h-px w-8 ${light ? 'bg-white/20' : 'bg-slate-300'}`} />
      <span>{label}</span>
      {!center && <span aria-hidden="true" className={`hidden h-px flex-1 sm:block ${light ? 'bg-white/10' : 'bg-slate-200'}`} />}
    </div>
  );
}

/** An endless horizontal strip. The content is repeated twice so the loop is seamless; the copy is hidden from readers. */
export function Marquee({
  children,
  seconds = 40,
  reverse,
  className = '',
  fade = true,
}: {
  children: ReactNode;
  seconds?: number;
  reverse?: boolean;
  className?: string;
  /** Fades the strip out at both edges. */
  fade?: boolean;
}) {
  return (
    <div
      className={`group/marquee relative flex overflow-hidden ${
        fade ? '[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]' : ''
      } ${className}`}
    >
      <div
        className="flex w-max shrink-0 [animation:marquee_var(--marquee-s)_linear_infinite] group-hover/marquee:[animation-play-state:paused]"
        style={{ '--marquee-s': `${seconds}s`, animationDirection: reverse ? 'reverse' : 'normal' } as CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * A card with a soft light that follows the cursor, and a border that lights up near it. Both sit over the card's
 * own content, so they show on solid cards too. Pure CSS variables, so it
 * costs nothing until the pointer moves.
 */
export function Spotlight({
  children,
  className = '',
  dark,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  as?: 'div' | 'li' | 'article';
}) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Tag onMouseMove={onMove} className={`group/spot relative isolate ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: dark
            ? 'radial-gradient(420px circle at var(--mx) var(--my), rgba(139,92,246,0.18), transparent 45%)'
            : 'radial-gradient(420px circle at var(--mx) var(--my), rgba(99,102,241,0.09), transparent 45%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          padding: 1,
          background: dark
            ? 'radial-gradient(260px circle at var(--mx) var(--my), rgba(196,181,253,0.7), transparent 60%)'
            : 'radial-gradient(260px circle at var(--mx) var(--my), rgba(99,102,241,0.55), transparent 60%)',
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
    </Tag>
  );
}

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

/**
 * The backdrop for dark bands: slow drifting colour fields, a faint grid that fades out, and film grain. Sits behind
 * its parent's content (the parent needs `relative isolate overflow-hidden`).
 */
export function Aurora({
  grid = true,
  light,
  className = '',
}: {
  grid?: boolean;
  /** Pastel fields for a light band instead of deep ones for a dark band. */
  light?: boolean;
  className?: string;
}) {
  const fields = light
    ? ['bg-indigo-300/45', 'bg-violet-300/40', 'bg-fuchsia-200/45', 'bg-orange-200/50']
    : ['bg-indigo-600/35', 'bg-violet-600/30', 'bg-fuchsia-500/15', 'bg-orange-400/10'];
  const line = light ? 'rgba(49,46,129,0.9)' : 'rgba(255,255,255,0.9)';
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className={`absolute -left-[15%] -top-[35%] h-[85%] w-[65%] rounded-full blur-[110px] animate-[drift-a_22s_ease-in-out_infinite] ${fields[0]}`} />
      <div className={`absolute -right-[10%] top-[10%] h-[75%] w-[55%] rounded-full blur-[120px] animate-[drift-b_26s_ease-in-out_infinite] ${fields[1]}`} />
      <div className={`absolute -bottom-[40%] left-[25%] h-[70%] w-[50%] rounded-full blur-[120px] animate-[drift-c_30s_ease-in-out_infinite] ${fields[2]}`} />
      <div className={`absolute bottom-[-30%] right-[5%] h-[50%] w-[35%] rounded-full blur-[100px] animate-[drift-a_28s_ease-in-out_infinite] ${fields[3]}`} />
      {grid && (
        <div
          className="absolute inset-0 opacity-[0.07] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
          style={{ backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)` }}
        />
      )}
      <div className={`absolute inset-0 mix-blend-overlay ${light ? 'opacity-[0.18]' : 'opacity-[0.12]'}`} style={{ backgroundImage: grain }} />
    </div>
  );
}

/** A faint grid for light sections, fading out from the top. */
export function GridBackdrop({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)] ${className}`}
    />
  );
}

const accentText = 'bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 bg-clip-text text-transparent';

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={className}>
      {children}
    </motion.span>
  );
}

/**
 * A large statement whose words light up one by one as it scrolls through the screen. Words wrapped in *asterisks*
 * get the brand gradient. With reduced motion the text is simply shown.
 */
export function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((raw, i) => {
        const accent = raw.startsWith('*');
        const w = raw.replace(/\*/g, '');
        const start = i / words.length;
        const cls = accent ? accentText : undefined;
        return (
          <span key={i}>
            {i > 0 && ' '}
            {reduce ? (
              <span className={cls}>{w}</span>
            ) : (
              <Word progress={scrollYProgress} range={[start, start + 1 / words.length]} className={cls}>
                {w}
              </Word>
            )}
          </span>
        );
      })}
    </p>
  );
}

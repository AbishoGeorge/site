import type { ReactNode } from 'react';
import Container from './Container';
import { surfaceClass, type Surface } from './surfaces';

const sizeClass = {
  standard: 'py-16 md:py-20 lg:py-28', // 64 / 80 / 112
  compact: 'py-14 md:py-16 lg:py-20', // 56 / 64 / 80
  none: '',
};

/**
 * A full-bleed page band. Sections are separated by surface, never by rules.
 *
 * - surface: paper (ivory, the default page background), sand, white, ink (solid ink-950) or ink-glow (ink-950 with
 *   the static .bg-ink-glow texture; use for hero and "How it starts" style bands).
 * - size: standard (64/80/112 px vertical padding), compact (56/64/80) or none (you pad it yourself, e.g. heroes).
 * - container: wraps children in <Container> (default true). Pass false for full-bleed content.
 */
export default function Section({
  children,
  id,
  surface = 'paper',
  size = 'standard',
  container = true,
  className = '',
  labelledBy,
}: {
  children: ReactNode;
  id?: string;
  surface?: Surface;
  size?: keyof typeof sizeClass;
  container?: boolean;
  className?: string;
  /** id of the heading that names the section (sets aria-labelledby). */
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative ${surfaceClass[surface]} ${sizeClass[size]} ${className}`}
    >
      {container ? <Container>{children}</Container> : children}
    </section>
  );
}

import { createElement, type CSSProperties, type ReactNode } from 'react';
import { useReveal } from './useReveal';

/**
 * A wrapper that fades and lifts its children in (opacity and translateY 12 px, 450 ms) the first time it scrolls
 * into view. Visible in the prerendered HTML and without JS. See useReveal.ts for the details.
 *
 * - index: stagger position among siblings (0 to 2), 60 ms apart.
 * - as: the element to render (div by default). Put hover effects on a child, not on the Reveal itself.
 */
export default function Reveal({
  children,
  index = 0,
  as = 'div',
  className,
  style,
  id,
}: {
  children: ReactNode;
  index?: number;
  as?: 'div' | 'li' | 'header' | 'article' | 'section' | 'ul' | 'ol' | 'figure' | 'span';
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const r = useReveal<HTMLElement>(index);
  return createElement(as, { ...r, id, className, style: { ...r.style, ...style } }, children);
}

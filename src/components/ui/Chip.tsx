import type { ReactNode } from 'react';
import { Check } from 'lucide-react';

/**
 * <Chip tone check>text</Chip>: a small pill (at least 32 px tall, 13 px text). A long label wraps and the pill grows
 * with it instead of overflowing.
 * - tone 'light' (default): white with a line border and ink-soft text, for term chips on light surfaces.
 * - tone 'dark': translucent on ink with mist text.
 * - tone 'week': the marigold "This week" pill (no check).
 * - check: show the verify-green check icon (default true for light and dark).
 */
export default function Chip({
  children,
  tone = 'light',
  check,
  className = '',
}: {
  children: ReactNode;
  tone?: 'light' | 'dark' | 'week';
  check?: boolean;
  className?: string;
}) {
  const showCheck = check ?? tone !== 'week';
  const toneClass =
    tone === 'dark'
      ? 'bg-white/5 text-mist ring-1 ring-white/15'
      : tone === 'week'
        ? 'bg-marigold-100 text-marigold-700'
        : 'border border-line bg-white text-ink-soft';
  return (
    <span className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 py-1.5 text-left text-[13px] font-medium leading-snug ${toneClass} ${className}`}>
      {showCheck && (
        <Check
          aria-hidden="true"
          strokeWidth={2.25}
          className={`mt-px h-3.5 w-3.5 shrink-0 self-start ${tone === 'dark' ? 'text-verify-light' : 'text-verify'}`}
        />
      )}
      {children}
    </span>
  );
}

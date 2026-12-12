import type { ReactNode } from 'react';
import { Check } from 'lucide-react';

/**
 * <Chip tone check>text</Chip>: a small pill (32 px, 13 px text).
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
    <span className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium ${toneClass} ${className}`}>
      {showCheck && (
        <Check
          aria-hidden="true"
          strokeWidth={2.25}
          className={`h-3.5 w-3.5 shrink-0 ${tone === 'dark' ? 'text-verify-light' : 'text-verify'}`}
        />
      )}
      {children}
    </span>
  );
}

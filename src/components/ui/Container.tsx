import type { ReactNode } from 'react';

/**
 * The page column: 1200 px wide at most, with 20 px gutters on phones and 32 px from md up (spec section 5).
 * Use the 12-column grid inside it (`grid gap-6 lg:gap-8 lg:grid-cols-12`), typical splits 6/6 and 5/7.
 */
export default function Container({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'header' | 'footer' | 'nav';
}) {
  return <Tag className={`mx-auto w-full max-w-container px-5 md:px-8 ${className}`}>{children}</Tag>;
}

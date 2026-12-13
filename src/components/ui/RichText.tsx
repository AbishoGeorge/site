import type { ReactNode } from 'react';
import { INLINE_LINK } from '../../content/blog';

/** Text with inline [anchor text](/path/) links rendered as links (blog articles and the glossary). */
export default function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <a
        key={m.index}
        href={m[2]}
        className="font-semibold text-berry-700 underline decoration-berry-700/30 underline-offset-4 hover:decoration-berry-700"
      >
        {m[1]}
      </a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

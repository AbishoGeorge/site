import type { LucideIcon } from 'lucide-react';
import type { Tone } from './surfaces';

/**
 * <IconTile icon={Mail} tone />: a lucide icon (20 px, stroke 1.75) in a 40 px rounded tile. Berry on berry-50 on
 * light, berry-300 on a translucent tile on dark. Decorative by default; pass `label` if the icon alone carries
 * meaning. Use lucide only for UI and small concepts; deck concepts use <PaperArt>.
 */
export default function IconTile({
  icon: Icon,
  tone = 'light',
  label,
  className = '',
}: {
  icon: LucideIcon;
  tone?: Tone;
  label?: string;
  className?: string;
}) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
        tone === 'dark' ? 'bg-white/5 text-berry-300 ring-1 ring-white/10' : 'bg-berry-50 text-berry-700'
      } ${className}`}
    >
      <Icon className="h-5 w-5" strokeWidth={1.75} />
    </span>
  );
}

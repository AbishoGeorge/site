import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { focusRing, type Tone } from './surfaces';

/*
 * Buttons and text links (spec section 6). Every button is a real link (<a>): the site's actions all navigate.
 * Labels: the only CTA label is cta.long ("Book a free 30-minute call") or cta.short ("Book a free call") from
 * src/brand.ts; link them to demoHref with {...demoLinkProps}.
 */

export type ButtonVariant = 'primary' | 'secondary-light' | 'secondary-dark';

const variantClass: Record<ButtonVariant, string> = {
  // Marigold with ink text, on light and dark alike. Never white text on marigold.
  primary:
    'bg-marigold-400 text-ink shadow-[0_8px_20px_-10px_rgba(245,165,36,.6)] hover:-translate-y-px hover:bg-marigold-500',
  'secondary-light': 'bg-white text-ink ring-1 ring-ink/15 hover:ring-ink/30',
  'secondary-dark': 'bg-white/5 text-white ring-1 ring-white/25 hover:ring-white/45',
};

const sizeClass = {
  md: 'h-12 px-6 text-[15px]',
  sm: 'h-10 px-5 text-sm',
};

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>;

/**
 * <Button href variant size arrow tone external>label</Button>
 * - variant: 'primary' (marigold, default), 'secondary-light' (white with a hairline ring), 'secondary-dark'
 *   (translucent on ink).
 * - size: 'md' (48 px, default) or 'sm' (40 px, navbar).
 * - arrow: show the trailing ArrowRight (default true).
 * - tone: the surface it sits on, for the focus ring offset. Defaults to dark for secondary-dark, else light.
 * - external: opens in a new tab with rel="noopener noreferrer".
 * - fullWidth: stretches to the container (mobile sheets).
 * Any other <a> attribute (onClick, target, rel, aria-*) is passed through.
 */
export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  arrow = true,
  tone,
  external = false,
  fullWidth = false,
  className = '',
  ...rest
}: AnchorProps & {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: keyof typeof sizeClass;
  arrow?: boolean;
  tone?: Tone;
  external?: boolean;
  fullWidth?: boolean;
  className?: string;
}) {
  const ringTone = tone ?? (variant === 'secondary-dark' ? 'dark' : 'light');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
      className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-full font-sans font-semibold transition-[transform,background-color,box-shadow] duration-150 ease-brand ${
        fullWidth ? 'w-full justify-center' : ''
      } ${sizeClass[size]} ${variantClass[variant]} ${focusRing(ringTone)} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className={`${size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]'} shrink-0 transition-transform duration-150 group-hover:translate-x-0.5`}
        />
      )}
    </a>
  );
}

/**
 * <TextLink href tone arrow external>label</TextLink>: semibold berry link (berry-300 on dark) with a trailing
 * 16 px arrow; underlines on hover. 10 px of padding above and below, cancelled by negative margins, makes the tap
 * target 44 px tall without moving anything.
 */
export function TextLink({
  href,
  children,
  tone = 'light',
  arrow = true,
  external = false,
  className = '',
  ...rest
}: AnchorProps & {
  href: string;
  children: ReactNode;
  tone?: Tone;
  arrow?: boolean;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
      className={`group -my-2.5 inline-flex items-center gap-1.5 rounded-sm py-2.5 font-semibold underline-offset-4 hover:underline ${
        tone === 'dark' ? 'text-berry-300' : 'text-berry-700'
      } ${focusRing(tone)} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}

export default Button;

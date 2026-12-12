import { Blocks, Globe2, Megaphone, PenLine, Radar, type LucideIcon } from 'lucide-react';
import type { ServiceGroup, ServiceId } from '../../content/services';

/** Icon and color for each service. Full class names, so Tailwind can see them. */
export interface ServiceStyle {
  icon: LucideIcon;
  /** Gradient for icon tiles and buttons (use with bg-gradient-to-br). */
  tile: string;
  /** Gradient for headline text (use with bg-gradient-to-r bg-clip-text). */
  textGradient: string;
  text: string;
  soft: string;
  ring: string;
  /** Solid color for small marks, such as bullets and progress bars. */
  dot: string;
  /** For inline SVG and shadows. */
  hex: string;
  hex2: string;
  /** The hero panel's backdrop. */
  heroBg: string;
}

export const serviceStyle: Record<ServiceId, ServiceStyle> = {
  'account-map': {
    icon: Radar,
    tile: 'from-indigo-500 to-violet-600',
    textGradient: 'from-indigo-600 via-violet-600 to-fuchsia-500',
    text: 'text-indigo-600',
    soft: 'bg-indigo-50',
    ring: 'ring-indigo-200',
    dot: 'bg-indigo-500',
    hex: '#6366f1',
    hex2: '#8b5cf6',
    heroBg: '#dfe2f6',
  },
  'market-entry-program': {
    icon: Globe2,
    tile: 'from-emerald-500 to-teal-600',
    textGradient: 'from-emerald-600 via-teal-600 to-sky-600',
    text: 'text-teal-600',
    soft: 'bg-teal-50',
    ring: 'ring-teal-200',
    dot: 'bg-teal-500',
    hex: '#14b8a6',
    hex2: '#0ea5e9',
    heroBg: '#d9efec',
  },
  'executive-company-content': {
    icon: PenLine,
    tile: 'from-sky-500 to-blue-700',
    textGradient: 'from-sky-600 via-blue-600 to-indigo-600',
    text: 'text-blue-600',
    soft: 'bg-blue-50',
    ring: 'ring-blue-200',
    dot: 'bg-blue-600',
    hex: '#2563eb',
    hex2: '#0ea5e9',
    heroBg: '#dce8f7',
  },
  'brand-social-presence': {
    icon: Megaphone,
    tile: 'from-orange-500 to-rose-500',
    textGradient: 'from-orange-500 via-rose-500 to-fuchsia-600',
    text: 'text-orange-600',
    soft: 'bg-orange-50',
    ring: 'ring-orange-200',
    dot: 'bg-orange-500',
    hex: '#f97316',
    hex2: '#f43f5e',
    heroBg: '#f6e4dc',
  },
  'custom-engagement': {
    icon: Blocks,
    tile: 'from-violet-500 to-fuchsia-600',
    textGradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
    text: 'text-violet-600',
    soft: 'bg-violet-50',
    ring: 'ring-violet-200',
    dot: 'bg-violet-500',
    hex: '#8b5cf6',
    hex2: '#d946ef',
    heroBg: '#e9e0f6',
  },
};

export const groupStyle: Record<ServiceGroup, { chip: string }> = {
  Intelligence: { chip: 'bg-indigo-50 text-indigo-700 ring-indigo-100' },
  Brand: { chip: 'bg-orange-50 text-orange-700 ring-orange-100' },
  Tailored: { chip: 'bg-violet-50 text-violet-700 ring-violet-100' },
};

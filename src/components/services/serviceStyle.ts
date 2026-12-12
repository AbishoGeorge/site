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

/**
 * Every service shares the company palette: deep slate for icon tiles, indigo as the one accent. Services differ by
 * icon, not by color, so the pages read as one company.
 */
const shared = {
  tile: 'from-slate-900 to-slate-800',
  textGradient: 'from-slate-900 to-slate-900',
  text: 'text-indigo-600',
  soft: 'bg-indigo-50',
  ring: 'ring-indigo-200',
  dot: 'bg-indigo-500',
  hex: '#4f46e5',
  hex2: '#6366f1',
  heroBg: '#eceef6',
};

export const serviceStyle: Record<ServiceId, ServiceStyle> = {
  'account-map': { icon: Radar, ...shared },
  'market-entry-program': { icon: Globe2, ...shared },
  'executive-company-content': { icon: PenLine, ...shared },
  'brand-social-presence': { icon: Megaphone, ...shared },
  'custom-engagement': { icon: Blocks, ...shared },
};

export const groupStyle: Record<ServiceGroup, { chip: string }> = {
  Intelligence: { chip: 'bg-indigo-50 text-indigo-700 ring-indigo-100' },
  Brand: { chip: 'bg-slate-100 text-slate-700 ring-slate-200' },
  Tailored: { chip: 'bg-slate-100 text-slate-700 ring-slate-200' },
};

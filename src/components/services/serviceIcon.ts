import { BellRing, Compass, Crosshair, Radar, Rocket, type LucideIcon } from 'lucide-react';
import type { ServiceIcon, ServiceLine } from '../../content/services';
import { accentStyle } from '../usecases/industryStyle';

export const serviceIcon: Record<ServiceIcon, LucideIcon> = {
  program: Rocket,
  accounts: Radar,
  watch: BellRing,
  icp: Crosshair,
  market: Compass,
};

/** The gradient behind a service's icon. The flagship program wears the brand gradient. */
export const serviceTile = (s: ServiceLine) =>
  s.icon === 'program' ? 'from-indigo-500 via-violet-500 to-orange-400' : accentStyle[s.accent].tile;

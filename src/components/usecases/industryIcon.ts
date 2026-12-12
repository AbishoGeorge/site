import { CreditCard, Factory, HeartPulse, Layers, Server, ShieldCheck, Truck, Users, AppWindow, type LucideIcon } from 'lucide-react';
import type { IndustryIcon } from '../../content/industries';

/** The lucide icon for each industry, shown in a berry IconTile on the use case cards and pages. */
export const industryIcon: Record<IndustryIcon, LucideIcon> = {
  shield: ShieldCheck,
  software: AppWindow,
  server: Server,
  truck: Truck,
  card: CreditCard,
  people: Users,
  health: HeartPulse,
  factory: Factory,
  erp: Layers,
};

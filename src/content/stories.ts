import { industries, type Accent, type IndustryIcon, type IndustryVisual, type UseCase } from './industries';

/** One use case, as the Use cases strip and the use case pages show it: one per industry. */
export interface Story {
  id: string;
  /** The industry. */
  tag: string;
  icon: IndustryIcon;
  accent: Accent;
  visual: IndustryVisual;
  useCase: UseCase;
}

export const stories: Story[] = industries.map(({ id, name, icon, accent, visual, useCase }) => ({
  id,
  tag: name,
  icon,
  accent,
  visual,
  useCase,
}));

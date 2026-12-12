import { industries, type IndustryIcon, type UseCase } from './industries';

/** The service the use cases illustrate. */
export const USE_CASE_SERVICE = 'Account Map';

/** One illustrative use case, as /use-cases/ and the use case pages show it. */
export interface Story {
  id: string;
  /** The industry. */
  tag: string;
  icon: IndustryIcon;
  useCase: UseCase;
}

export const stories: Story[] = industries.map(({ id, name, icon, useCase }) => ({ id, tag: name, icon, useCase }));

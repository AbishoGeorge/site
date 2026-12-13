import { images, type ImageRecord } from './images';

/**
 * Each article's cover illustration (3:2): the top of its card and under the byline on the article, and the image in
 * its BlogPosting structured data. Articles without one show a category header and use the site's share image.
 */
export const postCover: Record<string, ImageRecord> = {
  'what-makes-a-buying-signal-worth-acting-on': images.scene13BuyingSignals,
  'questions-to-answer-before-entering-a-new-market': images.scene14NewMarket,
  'executive-linkedin-content-that-sounds-like-you': images.scene15ExecutiveVoice,
};

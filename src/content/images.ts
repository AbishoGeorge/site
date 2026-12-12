/**
 * Every deck image the site uses, exported to public/img/ as WebP (spec section 10). Import from here so the paths,
 * intrinsic sizes and alt text stay in one place. Always render with explicit width and height, and with
 * loading="lazy" decoding="async" unless the image is small and above the fold (see ui/PaperArt.tsx and
 * ui/Photo.tsx, which do this for you).
 *
 * Paper-craft art (white background, about #FEFEFE) must sit on white (a card or the white tile) or on ivory or
 * sand with mix-blend-multiply; never directly on ink. Each icon has a full-size record (512 or 418 px) for
 * feature sizes up to 140 px, and a `...Sm` record (192 px) for 40 to 96 px display.
 *
 * Alt text: paper-craft icons are usually decorative next to a heading that says the same thing; pass alt=""
 * in that case. The alt below is for when the image carries meaning on its own.
 */

export interface ImageRecord {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const img = (file: string, width: number, height: number, alt: string): ImageRecord => ({
  src: `/img/${file}`,
  width,
  height,
  alt,
});

export const images = {
  /* Paper-craft icons (deck slides 3 to 9). */
  findBuyers: img('find-buyers-magnifier.webp', 512, 512, 'Paper-craft magnifying glass over a folded city map'),
  findBuyersSm: img('find-buyers-magnifier-sm.webp', 192, 192, 'Paper-craft magnifying glass over a folded city map'),
  brandProfile: img('brand-profile-pen.webp', 512, 512, 'Paper-craft profile card with a fountain pen'),
  brandProfileSm: img('brand-profile-pen-sm.webp', 192, 192, 'Paper-craft profile card with a fountain pen'),
  customPuzzle: img('custom-puzzle.webp', 512, 512, 'Three interlocking paper puzzle pieces'),
  customPuzzleSm: img('custom-puzzle-sm.webp', 192, 192, 'Three interlocking paper puzzle pieces'),
  calendarCheck: img('calendar-check.webp', 418, 418, 'Felt desk calendar with a check mark'),
  calendarCheckSm: img('calendar-check-sm.webp', 192, 192, 'Felt desk calendar with a check mark'),
  chatBubbles: img('chat-bubbles.webp', 418, 418, 'Two felt chat bubbles'),
  chatBubblesSm: img('chat-bubbles-sm.webp', 192, 192, 'Two felt chat bubbles'),
  barChart: img('bar-chart.webp', 418, 418, 'Rising bar chart with an arrow'),
  barChartSm: img('bar-chart-sm.webp', 192, 192, 'Rising bar chart with an arrow'),
  people: img('people.webp', 418, 418, 'Three felt figures of people'),
  peopleSm: img('people-sm.webp', 192, 192, 'Three felt figures of people'),

  /* Photos and scenes. Portrait 4:5 unless noted. */
  analyst: img('analyst-account-map.webp', 960, 1200, 'An analyst at her desk reading printed research beside a laptop'),
  port: img('port-market-entry.webp', 720, 1200, 'A container port at dusk with cranes and a city skyline'),
  interview: img(
    'executive-interview.webp',
    800,
    1200,
    'An executive speaking in an interview, with an audio recorder on the table'
  ),
  robotArm: img('robot-arm-social.webp', 751, 1200, 'An orange robot arm placing a box on a conveyor while a phone films it'),
  robotArmThumb: img('robot-arm-thumb.webp', 160, 160, 'An orange robot arm placing a box on a conveyor'),
  popupCity: img('popup-city.webp', 960, 1200, 'A purple paper pop-up city rising from an open book'),
  bengaluruBook: img(
    'bengaluru-popup-book.webp',
    960,
    1200,
    "A paper pop-up book of Bengaluru's Vidhana Soudha with jacaranda trees and a fountain pen"
  ),
  /** Landscape 16:9, an empty centre with coffee cups at the corners: the FinalCTA panel background (decorative). */
  coffeeTable: img('coffee-table-1600.webp', 1600, 900, ''),
  coffeeTableSmall: img('coffee-table-800.webp', 800, 450, ''),
  /** Landscape 16:9 on near-black navy (#00031E): careers hero and 404. Not on home. */
  glassBerry: img('glass-berry.webp', 1200, 675, 'A glowing glass berry made of connected molecules'),
} satisfies Record<string, ImageRecord>;

export type ImageKey = keyof typeof images;

/** The paper-craft image for each deck service group (small and full size). */
export const groupImage = {
  'Find buyers': { sm: images.findBuyersSm, lg: images.findBuyers },
  'Build your brand': { sm: images.brandProfileSm, lg: images.brandProfile },
  'Plan a custom project': { sm: images.customPuzzleSm, lg: images.customPuzzle },
} as const;

/** The hero photo for each service page (spec section 9). */
export const serviceImage = {
  'account-map': images.analyst,
  'market-entry-program': images.port,
  'executive-company-content': images.interview,
  'brand-social-presence': images.robotArm,
  'custom-engagement': images.popupCity,
} as const;

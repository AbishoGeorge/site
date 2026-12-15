/**
 * Every deck image the site uses, exported to public/img/ as WebP (spec section 10). Import from here so the paths,
 * intrinsic sizes and alt text stay in one place. Always render with explicit width and height, and with
 * loading="lazy" decoding="async" unless the image is small and above the fold (see ui/PaperArt.tsx and
 * ui/Photo.tsx, which do this for you).
 *
 * Paper-craft art (white background, about #FEFEFE) must sit on white (a card or the white tile) or on ivory or
 * sand with mix-blend-multiply; never directly on ink. Each icon has a `...Sm` record (192 px) for 40 to 96 px
 * display; the unused full-size files were removed (re-export from the deck if a larger icon is ever needed).
 *
 * Alt text: paper-craft icons are usually decorative next to a heading that says the same thing; pass alt=""
 * in that case. The alt below is for when the image carries meaning on its own.
 */

export interface ImageRecord {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Optional half-size version for srcset (ui/Photo.tsx emits `srcSet` and `sizes` when present). */
  srcSm?: string;
  widthSm?: number;
}

const img = (file: string, width: number, height: number, alt: string): ImageRecord => ({
  src: `/img/${file}`,
  width,
  height,
  alt,
});

/**
 * A scene illustration in public/img/scenes/ with its "-sm" half-size twin (same aspect ratio), for srcset.
 * AI-generated illustrations: use them illustratively, never as staff photos or testimonials.
 */
const scene = (file: string, width: number, height: number, alt: string, widthSm = width / 2): ImageRecord => ({
  src: `/img/scenes/${file}.webp`,
  width,
  height,
  alt,
  srcSm: `/img/scenes/${file}-sm.webp`,
  widthSm,
});

export const images = {
  /* Paper-craft icons (deck slides 3 to 9). */
  findBuyersSm: img('find-buyers-magnifier-sm.webp', 192, 192, 'Paper-craft magnifying glass over a folded city map'),
  brandProfileSm: img('brand-profile-pen-sm.webp', 192, 192, 'Paper-craft profile card with a fountain pen'),
  customPuzzleSm: img('custom-puzzle-sm.webp', 192, 192, 'Three interlocking paper puzzle pieces'),
  calendarCheckSm: img('calendar-check-sm.webp', 192, 192, 'Felt desk calendar with a check mark'),
  chatBubblesSm: img('chat-bubbles-sm.webp', 192, 192, 'Two felt chat bubbles'),
  barChartSm: img('bar-chart-sm.webp', 192, 192, 'Rising bar chart with an arrow'),
  peopleSm: img('people-sm.webp', 192, 192, 'Three felt figures of people'),

  /* Scene illustrations (public/img/scenes/). Sizes: 01 square; 02 6:5; 03 to 07 portrait 4:5; 08 to 10 and 13 to 24 3:2; 11 and 12 2:1. */
  scene01Bengaluru: scene(
    '01-bengaluru',
    1000,
    1000,
    'A yellow auto passes beneath purple blossoms towards Vidhana Soudha in a pop-up book.',
    600
  ),
  scene02Services: scene('02-services', 1200, 1000, 'A magnifying glass singles out a yellow building in a paper city.'),
  scene03CombinedProject: scene(
    '03-combined-project',
    960,
    1200,
    'Strips of paper printed with a map, a grid and lines of copy form a single braid.'
  ),
  scene04AccountMap: scene(
    '04-account-map',
    960,
    1200,
    'A researcher compares a newspaper clipping with a report showing the same factory.'
  ),
  scene05MarketEntry: scene('05-market-entry', 960, 1200, 'A crane lifts a yellow container above stacks of freight at a port.'),
  scene06Interview: scene('06-interview', 960, 1200, 'A woman in an indigo blouse speaks to an interviewer beside a window.'),
  scene07ProductDemo: scene(
    '07-product-demo',
    960,
    1200,
    'A phone films an orange robotic arm gripping a carton on a packing line.'
  ),
  /** Square 320 px thumbnail of scene 07 for sample post cards (no srcset). */
  scene07ProductDemoSquare: img(
    'scenes/07-product-demo-square.webp',
    320,
    320,
    'A phone films an orange robotic arm gripping a carton on a packing line.'
  ),
  scene08Verification: scene(
    '08-verification',
    1200,
    800,
    'Circular cutouts in layers of violet paper frame a single yellow dot.'
  ),
  scene09EditorialReview: scene(
    '09-editorial-review',
    1200,
    800,
    'Two colleagues review a printed draft together by a studio window.'
  ),
  scene10FirstConversation: scene(
    '10-first-conversation',
    1200,
    800,
    'Two steel tumblers of filter coffee sit beside a notebook on a blue table.'
  ),
  scene11WritersDesk: scene(
    '11-writers-desk',
    1200,
    600,
    'Leaf shadows fall across an open notebook, glasses and a yellow pencil.'
  ),
  scene12Industries: scene(
    '12-industries',
    1200,
    600,
    'A bank, hospital, office building and factory share a tree-lined street.'
  ),
  scene13BuyingSignals: scene('13-buying-signals', 1200, 800, 'A yellow bird flies against the direction of an indigo flock.'),
  scene14NewMarket: scene('14-new-market', 1200, 800, 'A yellow route crosses a folded street map and leads to an arch.'),
  scene15ExecutiveVoice: scene(
    '15-executive-voice',
    1200,
    800,
    "A gold line connects a woman's spoken words to a fountain pen."
  ),
  scene16BankSecurity: scene(
    '16-bank-security',
    1200,
    800,
    'A narrow crescent of yellow light shines through a bank vault door.'
  ),
  scene17FinanceSoftware: scene(
    '17-finance-software',
    1200,
    800,
    'A long roll of squared paper curls over a desk and a yellow calculator.'
  ),
  scene18Acquisition: scene(
    '18-acquisition',
    1200,
    800,
    'A yellow skybridge links two office buildings with different facades.'
  ),
  scene19Warehouse: scene('19-warehouse', 1200, 800, 'A yellow lorry stands at one of several warehouse loading bays.'),
  scene20CrossBorder: scene(
    '20-cross-border',
    1200,
    800,
    "A parcel with yellow tape sits on a globe beneath a plane's flight path."
  ),
  scene21Hiring: scene('21-hiring', 1200, 800, 'A yellow chair stands apart from rows of empty blue office chairs.'),
  scene22DigitalHospital: scene(
    '22-digital-hospital',
    1200,
    800,
    "A hospital's upper windows turn into a trail of small squares."
  ),
  scene23PackagingLine: scene(
    '23-packaging-line',
    1200,
    800,
    'A yellow carton leads a row of pale boxes along a roller conveyor.'
  ),
  scene24ErpMigration: scene(
    '24-erp-migration',
    1200,
    800,
    'An arc of small tiles carries data between two stacks of servers.'
  ),
  /* Website & Search Optimisation: 25 and 26 portrait 4:5, 27 3:2, 28 square. */
  scene25WebsiteDoor: scene(
    '25-website-door',
    960,
    1200,
    'A buyer with a briefcase follows a yellow path up the steps and through the door of a paper website.'
  ),
  scene26WebsiteDevices: scene(
    '26-website-devices',
    960,
    1200,
    'A person holds a phone showing the same website that is open on the laptop in front of them.'
  ),
  scene27SearchMagnifier: scene(
    '27-search-magnifier',
    1200,
    800,
    "A paper magnifying glass hovers over a website's call-to-action button."
  ),
  scene28AnswerPlane: scene(
    '28-answer-plane',
    1000,
    1000,
    'A paper plane flies from a chat bubble through a search bar.'
  ),

  /** Landscape 16:9, an empty centre with coffee cups at the corners: the FinalCTA panel background (decorative). */
  coffeeTable: img('coffee-table-1600.webp', 1600, 900, ''),
  coffeeTableSmall: img('coffee-table-800.webp', 800, 450, ''),
  /** Landscape 16:9 on near-black navy (#00031E): careers hero and 404. Not on home. */
  glassBerry: img('glass-berry.webp', 1200, 675, 'A glowing glass berry made of connected molecules'),
} satisfies Record<string, ImageRecord>;

export type ImageKey = keyof typeof images;

/** srcSet and sizes for a record with a half-size twin (`srcSm`), or nothing. Spread onto any <img> (ui/Photo.tsx does this). */
export function srcSetProps(image: ImageRecord, sizes: string): { srcSet?: string; sizes?: string } {
  if (!image.srcSm || !image.widthSm) return {};
  return { srcSet: `${image.srcSm} ${image.widthSm}w, ${image.src} ${image.width}w`, sizes };
}

/** The paper-craft image for each deck service group (192 px). */
export const groupImage = {
  'Find buyers': { sm: images.findBuyersSm },
  'Build your brand': { sm: images.brandProfileSm },
  'Plan a custom project': { sm: images.customPuzzleSm },
} as const;

/** The hero illustration for each service page and its card on /services/ (portrait 4:5). */
export const serviceImage = {
  'account-map': images.scene04AccountMap,
  'market-entry-program': images.scene05MarketEntry,
  'executive-company-content': images.scene06Interview,
  'brand-social-presence': images.scene07ProductDemo,
  'website-search-optimisation': images.scene25WebsiteDoor,
  'custom-engagement': images.scene03CombinedProject,
} as const;

/**
 * Where to centre each service illustration when the 4:5 frame is cropped to a landscape (cards, phone heroes):
 * the subject of each scene (the clipping, the yellow container, the speaker's face, the robot arm, the braid).
 */
export const serviceImagePosition = {
  'account-map': 'center 50%',
  'market-entry-program': '55% 52%',
  'executive-company-content': 'center 28%',
  'brand-social-presence': 'center 45%',
  'website-search-optimisation': 'center 62%',
  'custom-engagement': 'center 50%',
} as const;

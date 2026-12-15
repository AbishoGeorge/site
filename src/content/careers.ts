import { brand } from '../brand';
import { images, type ImageRecord } from './images';

/** The careers page at /careers/: who works at Databery, the one open role and how hiring works. */
export const CAREERS_PATH = '/careers/';

/** The deck's About sentences (slide 2), used as the body of "A small team that checks its work." */
export const teamAbout = [
  `${brand.tm} is a Bengaluru-based market intelligence and content firm working with B2B companies in India.`,
  "Our researchers verify every signal, source and contact, and our writers turn a client's expertise into posts in their own voice.",
];

/** The kinds of people on the team, each with its paper-craft tile. Titles are also printed in llms.txt. */
export const people: { title: string; text: string; image: ImageRecord }[] = [
  {
    title: 'Researchers who check the source',
    text: 'They follow every signal back to a dated source and verify every contact before it reaches a client.',
    image: images.findBuyersSm,
  },
  {
    title: 'Writers who find the voice',
    text: 'They listen first, then turn an executive’s experience into posts that sound like that person.',
    image: images.brandProfileSm,
  },
];

/** What happens after someone applies. Kept simple and honest: no promised timelines or tasks. */
export const hiringSteps = [
  {
    title: 'Write to us',
    text: 'Send your CV or LinkedIn profile, a few examples of your work, and a few lines on the value you would add.',
  },
  {
    title: 'We read every application',
    text: 'A person on our team reads what you send and looks at the work you are proud of.',
  },
  {
    title: 'A conversation',
    text: 'If there is a fit, we set up a conversation to get to know each other and talk about the work.',
  },
  {
    title: 'Decision',
    text: 'We tell you where things stand. If it is a yes, we agree together on how you start.',
  },
];

/** The one open role. */
export const openRole = {
  id: 'creative-passionate-minds',
  title: 'Creative & Passionate Minds',
  kind: 'Open application',
  location: 'Bengaluru, India',
  /** Full-time only, hybrid: part of the week with the team in Bengaluru. */
  type: 'Full-time, hybrid',
  summary:
    'Research buyers for sales teams, write posts in an executive’s voice, or bring a skill we do not have yet. The role takes the shape of what you do best.',
  about: [
    'We help sales and marketing teams find the right buyers and write about what matters to them.',
    'This is not a role with a fixed job description. It is an invitation. Tell us what you are best at and how it would make our work better.',
  ],
  mightDo: [
    'Research companies, markets and buying signals, and link each one to a dated source',
    'Write LinkedIn posts that sound like a real person and speak to what buyers care about',
    'Compare competitors on pricing and positioning for clients entering a new market',
    'Bring an idea we have not thought of yet, and make it happen',
  ],
  lookFor: [
    'You are very good at something, and you can show it',
    'You care about the details, and about getting it right',
    'You are curious about how businesses buy, sell and grow',
    'You take ownership and finish what you start',
  ],
  offer: [
    'Work that clients put in front of their own buyers',
    'Ownership from day one, with room to shape what you do',
    'Hybrid working with a small Bengaluru team that trusts each other',
  ],
  apply: [
    'Your CV or LinkedIn profile',
    'A portfolio or examples of work you are proud of',
    `A few lines on the value you would add to ${brand.tm} and to our clients`,
  ],
  /** When the role was posted, for the JobPosting structured data. */
  posted: '2026-12-12',
  /**
   * When applications close: shown on the page and given as the JobPosting's validThrough, so the listing drops out
   * of job search instead of going stale. Set to 90 days after posting (DECISION for the owner: change or extend it
   * here when the role is filled or stays open).
   */
  closes: '2027-03-12',
};

/** The Apply link: an email to the team with the role in the subject line. */
export const applyHref = `mailto:${brand.email}?subject=${encodeURIComponent(`Application: ${openRole.title}`)}`;

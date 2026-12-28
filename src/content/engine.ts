import { serviceDetails, type ServiceId } from './services';

/**
 * /how-it-works/: how every service works, step by step, and how the services fit together. The Account Map
 * process (deck slides 4 and 5) keeps its five anchored steps, because blog posts link to it. Shown in full on the
 * page and summarised in the structured data (one HowTo per service) and llms.txt.
 *
 * SOURCE OF TRUTH: the finalised deck, plus the Website & Search Optimisation brief. Only facts stated there:
 * recent buying signals linked to a dated source, a fit and timing score, 3 to 5 verified contacts per account with
 * a suggested topic, the optional monthly refresh with a weekly update, free replacement of incorrect signals and
 * bounced emails, and each service's own numbers as content/services.ts states them.
 */

export const ENGINE_PATH = '/how-it-works/';
/** The page's name, in the navbar, its title and llms.txt. */
export const ENGINE_NAME = 'How it works';
/** The Account Map process, by its old name: the HowTo for it and the blog links use it. */
export const ACCOUNT_MAP_PROCESS = 'How we find buyers worth calling';

export type EngineStepId = 'profile' | 'signals' | 'scoring' | 'contacts' | 'delivery';

/** The five steps, in order. Each id is also the anchor of its row on /how-it-works/. */
export const engineSteps: { id: EngineStepId; title: string; text: string }[] = [
  { id: 'profile', title: 'Your target profile', text: 'Tell us what you sell and who you want to reach.' },
  {
    id: 'signals',
    title: 'Recent buying signals',
    text: 'Such as new funding or job openings, each linked to a dated source.',
  },
  { id: 'scoring', title: 'Fit and timing', text: 'We score every account.' },
  {
    id: 'contacts',
    title: '3 to 5 verified contacts per account',
    text: 'With a suggested topic based on the signal.',
  },
  { id: 'delivery', title: 'Delivered', text: 'With an optional monthly refresh and a weekly update.' },
];

export type SourceIcon = 'funding' | 'hiring';

/** The kinds of buying signal the deck's worked example shows, with the kind of dated source each links to. */
export const signalSources: { icon: SourceIcon; title: string; examples: string }[] = [
  { icon: 'funding', title: 'New funding', examples: 'Company announcements' },
  { icon: 'hiring', title: 'Job openings', examples: 'Company careers pages' },
];

/** What every account is scored on. */
export const scoring = {
  fit: 'How well the account fits your target profile.',
  timing: 'How recent its buying signals are.',
  rule: 'Every signal links to a dated source.',
};

/** The verification promise (deck slides 2 and 4). */
export const verification = {
  title: 'Every signal, source and contact, verified.',
  text: 'Our researchers check each one before it reaches you, and we replace incorrect signals and bounced emails free of charge.',
};

/**
 * Who you get at each account. Kept as a list for the structured data; the deck states the number of verified
 * contacts, not their job titles.
 */
export const buyingRoles = [
  { role: '3 to 5 verified contacts', text: 'Per account, with a suggested topic based on the signal.' },
];

/** What arrives, and the replacement promise. */
export const delivery = {
  refresh: 'Optional monthly refresh: 25 to 50 new accounts each month and a weekly update.',
  message: 'Each account includes a suggested topic based on its signal.',
  guarantee: 'We replace incorrect signals and bounced emails free of charge.',
};

/* ------------------------------------------------------------------------------------------------------------------
 * The whole page: principles, how the services fit together, and each service's process
 * ---------------------------------------------------------------------------------------------------------------- */

export type PrincipleIcon = 'buyers' | 'verified' | 'voice' | 'measured';

/** What every service has in common. */
export const principles: { icon: PrincipleIcon; title: string; text: string }[] = [
  {
    icon: 'buyers',
    title: 'Start from your buyers',
    text: 'Every service begins with what you sell and who you want to reach, not with a list we already had.',
  },
  {
    icon: 'verified',
    title: 'Verified, not guessed',
    text: 'Our researchers verify every signal, source and contact before it reaches you. We replace incorrect signals and bounced emails free of charge.',
  },
  {
    icon: 'voice',
    title: 'Written in your voice',
    text: 'We interview you and write from your answers. Every post gets one round of revisions, and nothing goes live without your approval.',
  },
  {
    icon: 'measured',
    title: 'Measured, not claimed',
    text: 'Company page posts come with a monthly performance report, and website work with before-and-after speed scores.',
  },
];

/**
 * How the services fit together: the moments between finding a buyer and talking to them, and the services that
 * cover each one. `services` link to that service's process further down the page.
 */
export const journey: { title: string; text: string; services: ServiceId[] }[] = [
  {
    title: 'Find the buyer',
    text: 'Accounts with recent buying signals, the people to contact, and the market they sit in.',
    services: ['account-map', 'market-entry-program'],
  },
  {
    title: 'Be the name they know',
    text: 'A credible LinkedIn presence and one look everywhere, so buyers recognise you before you reach out.',
    services: ['brand-linkedin-content'],
  },
  {
    title: 'Win the visit',
    text: 'A website that proves your expertise and makes it easy to get in touch.',
    services: ['website-search-optimisation'],
  },
  {
    title: 'Start the conversation',
    text: 'Your team reaches out with a reason, a verified contact and a suggested topic.',
    services: [],
  },
];

export interface ProcessStep {
  id: string;
  title: string;
  text: string;
}

export interface ServiceProcess {
  id: ServiceId;
  /** One or two sentences under the heading: what the process turns into. */
  lead: string;
  steps: ProcessStep[];
  /** Short facts shown as chips under the steps. */
  includes: string[];
}

const numbered = (id: ServiceId, steps: readonly { title: string; text: string }[]): ProcessStep[] =>
  steps.map((st, i) => ({ id: `${id}-step-${i + 1}`, ...st }));

const ms = serviceDetails['market-entry-program'];
const bl = serviceDetails['brand-linkedin-content'];
const ws = serviceDetails['website-search-optimisation'];

/** Each service's process, in the order of the deck groups (Find buyers, Build your brand, Plan a custom project). */
export const processes: ServiceProcess[] = [
  {
    id: 'account-map',
    lead: 'Every account starts with a recent buying signal, a dated source and a verified contact.',
    steps: engineSteps,
    includes: [
      '25 to 50 accounts with recent buying signals',
      '3 to 5 verified contacts per account',
      'Incorrect signals and bounced emails replaced free of charge',
    ],
  },
  {
    id: 'market-entry-program',
    lead: 'Who should you target in a new market? We work from demand to a plan, then hand you the accounts to start with.',
    steps: numbered('market-entry-program', [
      ...ms.plan.steps,
      { title: '50 target accounts', text: ms.accounts.text },
    ]),
    includes: ['Demand and barriers to entry', '5 to 8 competitors compared', 'Target segments, pricing and sales channels', '50 target accounts'],
  },
  {
    id: 'brand-linkedin-content',
    lead: "Choose the parts you need. Whatever you choose, we start with what's changing for your buyers, and nothing goes live without your approval.",
    steps: numbered('brand-linkedin-content', [
      { title: 'Pick your parts', text: 'Company page posts, executive posts, banners and profiles, or one look across your channels. One or several.' },
      {
        title: "Start from what's changing for your buyers",
        text: `Executives start with a 45 to 60-minute interview, built around questions like "${bl.buyers.quote}" Company page posts start from buyer questions and product demos.`,
      },
      { title: 'Draft, revise, approve', text: 'One round of revisions on every post. Nothing goes live until you approve it.' },
      { title: 'A one-month pilot', text: 'See the work for a month before you commit to more.' },
      { title: 'Then a three-month term', text: 'Continue on a three-month term, with a monthly performance report, and add more as you grow.' },
    ]),
    includes: [
      'Company page: 12 to 16 posts a month',
      'Executives: 8 to 12 posts each a month',
      'Banner and profile refreshes',
      'One-page brand guide',
      'One-month pilot, then a three-month term',
    ],
  },
  {
    id: 'website-search-optimisation',
    lead: 'We make sure every buyer who arrives from outreach, LinkedIn, Google or an AI assistant finds a site that proves your expertise.',
    steps: numbered('website-search-optimisation', ws.steps.items),
    includes: ['Website redesign', 'SEO for Google', 'AEO for AI assistants', 'Before-and-after speed scores'],
  },
  {
    id: 'custom-engagement',
    lead: 'Launching in a new market? We combine market research, a target account list and LinkedIn posts into one plan for your launch.',
    steps: numbered('custom-engagement', [
      { title: 'A free 30-minute call', text: 'Tell us your goal, audience and deadline.' },
      {
        title: 'A written scope within 3 working days',
        text: 'If we can help, you get a fixed price, delivery dates and milestones.',
      },
      {
        title: 'Research, accounts and posts',
        text: 'Market research, a target account list and LinkedIn posts, delivered against the dates in your scope.',
      },
    ]),
    includes: ['Free 30-minute call', 'Fixed price', 'Delivery dates and milestones'],
  },
];

/** The questions shown on /how-it-works/, by their exact wording in content/faqs.ts. */
export const engineFaqQuestions = [
  'Which service should I start with?',
  'How does a project start?',
  'Where do the signals come from?',
  'Who approves the posts?',
  'What is the difference between SEO and AEO?',
  'Do you guarantee replies, meetings or sales?',
];

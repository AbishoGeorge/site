/**
 * Databery's service lines. The home page Services section, the navbar menu, the footer, each service's own page at
 * /services/<id>/, the booking form and the structured data all read from this file, so the wording stays the same
 * everywhere.
 *
 * SOURCE OF TRUTH: the finalised deck (slides 3 to 9). Every claim here is a deck fact; do not add numbers,
 * deliverables or promises that the deck does not state.
 *
 * Layout of this file:
 * 1. `services`: one record per service (name, group, deck question, one-line row text, summary, facts).
 * 2. `serviceGroups`: the three deck groups in order, with their services.
 * 3. `serviceDetails`: the deck content for each service page, in the shape the new page template needs.
 */

export type ServiceId =
  | 'account-map'
  | 'market-entry-program'
  | 'executive-company-content'
  | 'brand-social-presence'
  | 'custom-engagement';

/** The deck's three group names (slide 3). */
export type ServiceGroupName = 'Find buyers' | 'Build your brand' | 'Plan a custom project';

export interface ServiceLine {
  id: ServiceId;
  name: string;
  group: ServiceGroupName;
  /** The deck headline or question for the service, e.g. "Who should you target in a new market?". */
  tagline: string;
  /**
   * The one line used in compact lists: the home services rows, the navbar menu and the services overview cards.
   * Spec section 8, home section 2.
   */
  line: string;
  /** The page lead (spec section 9, per service). */
  outcome: string;
  /** Two or three deck sentences for search results, structured data and llms.txt. */
  summary: string;
  /** Two or three short deck facts, for chips on the services overview and llms.txt. */
  highlights: string[];
  /** Key figures shown in the facts strip under the page hero (value in marigold, label in mist). */
  facts: { value: string; label: string }[];
}

export const services: ServiceLine[] = [
  {
    id: 'account-map',
    name: 'Account Map',
    group: 'Find buyers',
    tagline: '25 to 50 accounts with recent buying signals.',
    line: '25 to 50 accounts with recent buying signals.',
    outcome: '25 to 50 accounts with recent buying signals.',
    summary:
      '25 to 50 accounts with recent buying signals. We link each signal to a dated source and score the account for fit and timing, and you get 3 to 5 verified contacts per account with a suggested topic based on the signal.',
    highlights: [
      '25 to 50 accounts with recent buying signals',
      '3 to 5 verified contacts per account',
      'Incorrect signals and bounced emails replaced free of charge',
    ],
    facts: [
      { value: '25 to 50', label: 'accounts with recent buying signals' },
      { value: '3 to 5', label: 'verified contacts per account' },
      { value: 'Free', label: 'replacement of incorrect signals and bounced emails' },
    ],
  },
  {
    id: 'market-entry-program',
    name: 'Market Entry Program',
    group: 'Find buyers',
    tagline: 'Who should you target in a new market?',
    line: '5 to 8 competitors compared and 50 target accounts.',
    outcome: 'Who should you target in a new market?',
    summary:
      'We assess demand and barriers to entry, compare 5 to 8 competitors on pricing and positioning, then recommend target segments, pricing strategies and sales channels. You also get 50 target accounts, each with a buying signal, key contacts and a reason to reach out.',
    highlights: [
      'Demand and barriers to entry',
      '5 to 8 competitors: pricing and positioning compared',
      '50 target accounts',
    ],
    facts: [
      { value: '5 to 8', label: 'competitors compared on pricing and positioning' },
      { value: '50', label: 'target accounts' },
    ],
  },
  {
    id: 'executive-company-content',
    name: 'Executive & Company Content',
    group: 'Build your brand',
    tagline: 'LinkedIn posts in your voice.',
    line: '8 to 12 LinkedIn posts per executive each month.',
    outcome: 'We interview you for 45 to 60 minutes, then turn your answers into LinkedIn posts in your voice.',
    summary:
      'We interview you for 45 to 60 minutes, then turn your answers into LinkedIn posts in your voice: 8 to 12 posts per executive each month. Each post includes one round of revisions and needs your approval. The minimum term is three months, and you can add 12 to 15 company page posts per month.',
    highlights: [
      '8 to 12 LinkedIn posts per executive each month',
      '45 to 60 minute interview',
      'One round of revisions and your approval on every post',
    ],
    facts: [
      { value: '8 to 12', label: 'LinkedIn posts per executive each month' },
      { value: '45 to 60', label: 'minute interview' },
      { value: '3 months', label: 'minimum term' },
    ],
  },
  {
    id: 'brand-social-presence',
    name: 'Brand & Social Presence',
    group: 'Build your brand',
    tagline: "Posts for your company's social pages.",
    line: "12 to 16 posts per month for your company's social pages.",
    outcome: "We turn buyer questions and product demos into posts for your company's social pages.",
    summary:
      "We turn buyer questions and product demos into posts for your company's social pages. Page setup: we refresh your profile and cover image, then create a one-page brand guide. Each month: we plan, write and publish 12 to 16 posts, then send a performance report.",
    highlights: [
      '12 to 16 posts per month',
      'Profile and cover image refresh, and a one-page brand guide',
      'We plan, write and publish, then send a performance report',
    ],
    facts: [
      { value: '12 to 16', label: 'posts per month' },
      { value: '1', label: 'one-page brand guide' },
      { value: 'Monthly', label: 'performance report' },
    ],
  },
  {
    id: 'custom-engagement',
    name: 'Custom Engagement',
    group: 'Plan a custom project',
    tagline: 'Launching in a new market?',
    line: 'Research, target accounts and LinkedIn posts, combined for your launch.',
    outcome:
      'Launching in a new market? We can combine market research, a target account list and LinkedIn posts for your launch.',
    summary:
      "Launching in a new market? We can combine market research, a target account list and LinkedIn posts for your launch. Start with a free 30-minute call: tell us your goal, audience and deadline. Within 3 working days, if we can help, we'll send a written scope with a fixed price, delivery dates and milestones.",
    highlights: [
      'Free 30-minute call: your goal, audience and deadline',
      'Within 3 working days: a written scope with a fixed price',
      'Delivery dates and milestones agreed up front',
    ],
    facts: [
      { value: '30 min', label: 'free call' },
      { value: '3 working days', label: 'to a written scope with a fixed price' },
    ],
  },
];

/** The three deck groups, in deck order, with a short line each and their services. */
export const serviceGroups: { group: ServiceGroupName; description: string; ids: ServiceId[] }[] = [
  {
    group: 'Find buyers',
    description: 'Accounts and markets worth your time.',
    ids: ['account-map', 'market-entry-program'],
  },
  {
    group: 'Build your brand',
    description: 'Posts in your voice, on LinkedIn and your company pages.',
    ids: ['executive-company-content', 'brand-social-presence'],
  },
  {
    group: 'Plan a custom project',
    description: 'Research, accounts and content, scoped to one goal.',
    ids: ['custom-engagement'],
  },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);

/** The services in one group, in deck order. */
export const servicesInGroup = (group: ServiceGroupName) => services.filter((s) => s.group === group);

/* ------------------------------------------------------------------------------------------------------------------
 * Deck content for each service page (spec section 9, "Per service"). Headings are split into `title` and
 * `emphasis` for <SectionHeading>. Image keys refer to src/content/images.ts.
 * ---------------------------------------------------------------------------------------------------------------- */

export interface Heading {
  title: string;
  emphasis: string;
}

export const serviceDetails = {
  'account-map': {
    blocks: [
      {
        heading: { title: 'Why', emphasis: 'now?' },
        text: 'We link each signal to a dated source and score the account for fit and timing.',
        image: 'calendarCheck',
      },
      {
        heading: { title: 'Who should you', emphasis: 'contact?' },
        text: 'You get 3 to 5 verified contacts per account and a suggested topic based on the signal.',
        image: 'chatBubbles',
      },
    ],
    example: { title: 'Why call ABC Ltd', emphasis: 'this week?' },
    refresh: {
      heading: { title: 'Fresh accounts,', emphasis: 'every month.' },
      title: 'Optional monthly refresh',
      text: '25 to 50 new accounts each month and a weekly update.',
    },
    terms: ['Incorrect signals and bounced emails replaced free of charge', 'Not included: guaranteed replies'],
    related: ['market-entry-program', 'executive-company-content'] as ServiceId[],
  },
  'market-entry-program': {
    plan: {
      heading: { title: 'From demand to', emphasis: 'a plan.' },
      steps: [
        { title: 'Demand', text: 'We assess demand in the new market.' },
        { title: 'Barriers to entry', text: 'We assess the barriers to entry.' },
        {
          title: '5 to 8 competitors',
          text: 'Compare their pricing and positioning to see where you can compete.',
        },
        { title: 'Recommendation', text: 'Target segments, pricing strategies and sales channels.' },
      ],
    },
    accounts: {
      title: '50 target accounts',
      text: 'A buying signal, key contacts and a reason to reach out to each account.',
    },
    related: ['account-map', 'custom-engagement'] as ServiceId[],
  },
  'executive-company-content': {
    quote: { title: 'What did a customer ask you', emphasis: 'this week?' },
    quoteLabel: 'Sample interview question',
    steps: {
      heading: { title: 'How a post', emphasis: 'gets made.' },
      items: [
        { title: 'Interview', text: 'We interview you for 45 to 60 minutes.' },
        { title: 'Posts in your voice', text: 'We turn your answers into LinkedIn posts in your voice.' },
        { title: 'One round of revisions', text: 'Each post includes one round of revisions.' },
        { title: 'Your approval', text: 'Each post needs your approval.' },
      ],
    },
    companyPage: {
      heading: { title: 'Add your', emphasis: 'company page.' },
      text: 'You can add 12 to 15 company page posts per month.',
    },
    terms: ['8 to 12 LinkedIn posts per executive each month', 'Minimum term: three months'],
    related: ['brand-social-presence', 'account-map'] as ServiceId[],
  },
  'brand-social-presence': {
    setup: {
      heading: { title: 'Start with a', emphasis: 'sharper page.' },
      title: 'Page setup',
      text: 'We refresh your profile and cover image, then create a one-page brand guide.',
    },
    monthly: {
      heading: { title: 'Every month,', emphasis: 'handled.' },
      steps: [
        { title: 'Plan', text: 'We plan your posts.' },
        { title: 'Write', text: 'We write 12 to 16 posts from buyer questions and product demos.' },
        { title: 'Publish', text: "We publish them on your company's social pages." },
        { title: 'Performance report', text: 'Then we send a performance report.' },
      ],
    },
    samplePost: { label: 'Sample post for an automation supplier', text: 'Can one robot handle three box sizes?' },
    optional: {
      heading: { title: 'Need', emphasis: 'more?' },
      items: ['Logo and brand identity design', 'Community management', 'Customer replies'],
    },
    related: ['executive-company-content', 'custom-engagement'] as ServiceId[],
  },
  'custom-engagement': {
    parts: {
      heading: { title: 'Three parts,', emphasis: 'one plan.' },
      items: [
        { title: 'Market research', image: 'findBuyers' },
        { title: 'Target account list', image: 'people' },
        { title: 'LinkedIn posts', image: 'brandProfile' },
      ],
    },
    steps: {
      heading: { title: 'From call to scope in', emphasis: '3 working days.' },
      items: [
        { title: 'Free 30-minute call', text: 'Tell us your goal, audience and deadline.' },
        {
          title: 'Written scope in 3 working days',
          text: 'If we can help, a written scope with a fixed price, delivery dates and milestones.',
        },
      ],
    },
    related: ['market-entry-program', 'executive-company-content'] as ServiceId[],
  },
} as const;

/** The services overview, and each service's own page beneath it. */
export const SERVICES_PATH = '/services/';
export const servicePath = (id: ServiceId) => `${SERVICES_PATH}${id}/`;

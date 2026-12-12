/**
 * Databery's service lines. The homepage Services section, the navbar menu, the footer, each service's own page at
 * /services/<id>/, the booking form and the structured data all read from this file, so the wording stays the same
 * everywhere. The copy follows "Databery Final Services and Scopes".
 */

export type ServiceId =
  | 'account-map'
  | 'market-entry-program'
  | 'executive-company-content'
  | 'brand-social-presence'
  | 'custom-engagement';

export type ServiceGroup = 'Intelligence' | 'Brand' | 'Tailored';

export interface ServiceLine {
  id: ServiceId;
  name: string;
  group: ServiceGroup;
  /** The one-line promise under the name. */
  tagline: string;
  /** What changes for the client, written to the reader. */
  outcome: string;
  /** One or two sentences for cards, search results and llms.txt. */
  summary: string;
  /** Three short highlights for the homepage card. */
  highlights: string[];
  /** Key facts shown under the page hero. */
  facts: { value: string; label: string }[];
}

export const services: ServiceLine[] = [
  {
    id: 'account-map',
    name: 'Account Map',
    group: 'Intelligence',
    tagline: 'Find the right accounts, in the right window.',
    outcome: 'Your team knows who to contact now, why now, and what to say.',
    summary:
      '25 to 50 accounts in an active buying window, each with a dated, sourced buying signal, a fit and timing score, 3 to 5 verified contacts and an outreach angle, built on an ideal customer profile drawn from your past wins.',
    highlights: [
      'Ideal customer and buying triggers, from your past wins',
      '25 to 50 in-window accounts with dated, sourced signals',
      '3 to 5 verified contacts and an outreach angle for each',
    ],
    facts: [
      { value: '25 to 50', label: 'in-window accounts' },
      { value: '3 to 5', label: 'verified contacts per account' },
      { value: 'Every', label: 'signal dated and sourced' },
    ],
  },
  {
    id: 'market-entry-program',
    name: 'Market Entry Program',
    group: 'Intelligence',
    tagline: 'Know the market before you enter it, and arrive with a pipeline.',
    outcome: 'Enter a new region or segment with evidence, a clear strategy and your first targets.',
    summary:
      'A market overview, competitor analysis, buyer profile, entry conditions and an entry recommendation for a new region or segment, plus your first 50 target accounts with signals, contacts and a "why now" note.',
    highlights: [
      'Market size, structure, drivers and trends',
      '5 to 8 competitors analysed, plus buyer and entry conditions',
      'An entry recommendation and your first 50 target accounts',
    ],
    facts: [
      { value: '6', label: 'deliverables in one entry plan' },
      { value: '5 to 8', label: 'competitors analysed' },
      { value: '50', label: 'first target accounts' },
    ],
  },
  {
    id: 'executive-company-content',
    name: 'Executive & Company Content',
    group: 'Brand',
    tagline: 'Be the name your buyers already know.',
    outcome: 'A consistent, credible LinkedIn presence for your leaders and your company, speaking to the buyers you want.',
    summary:
      'LinkedIn content written in each executive’s own voice: a voice interview, positioning and topic pillars, then 8 to 12 posts a month per executive on the concerns your buyers actually have. Company page posts available as an add-on.',
    highlights: [
      'Voice interview, positioning and topic pillars',
      '8 to 12 LinkedIn posts a month in each executive’s voice',
      'Topics drawn from buyer concerns and market signals',
    ],
    facts: [
      { value: '8 to 12', label: 'posts a month per executive' },
      { value: '45 to 60', label: 'minute voice interview' },
      { value: '100%', label: 'of posts approved by you' },
    ],
  },
  {
    id: 'brand-social-presence',
    name: 'Brand & Social Presence',
    group: 'Brand',
    tagline: 'A page that looks like a real business and posts like one.',
    outcome: 'A professional, consistently active page for businesses with local or consumer reach.',
    summary:
      'A page audit and cleanup, profile and cover setup and a one-page brand guide, then 12 to 16 posts a month with captions and hashtags, scheduled and published for you, with a monthly performance summary.',
    highlights: [
      'Page audit, cleanup and a one-page brand guide',
      '12 to 16 posts a month with captions and hashtags',
      'Scheduling, publishing and a monthly summary',
    ],
    facts: [
      { value: '12 to 16', label: 'posts a month' },
      { value: '1-page', label: 'brand guide' },
      { value: 'Monthly', label: 'performance summary' },
    ],
  },
  {
    id: 'custom-engagement',
    name: 'Custom Engagement',
    group: 'Tailored',
    tagline: 'Tell us what you need. We build it around you.',
    outcome:
      'A project or program designed around your specific goal, using our expertise in research, account intelligence, market analysis and content.',
    summary:
      'A project or program scoped around your goal: a partner search, a competitor deep dive, research for a board or investor presentation, or a combination of our services under one plan, with a written scope and a fixed quote.',
    highlights: [
      'Free 30-minute discovery call',
      'Written scope and fixed quote within 3 working days',
      'Delivered in agreed milestones, with a check-in at each',
    ],
    facts: [
      { value: '30 min', label: 'free discovery call' },
      { value: '3 days', label: 'to a written scope and quote' },
      { value: 'Fixed', label: 'price, agreed up front' },
    ],
  },
];

export const serviceGroups: { group: ServiceGroup; description: string }[] = [
  { group: 'Intelligence', description: 'Find the accounts and markets worth your time.' },
  { group: 'Brand', description: 'Be known and trusted before the first conversation.' },
  { group: 'Tailored', description: 'A scope built around your goal.' },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);

/* ------------------------------------------------------------------------------------------------------------------
 * Page content, one block per service. Each service page lays its block out in its own way.
 * ---------------------------------------------------------------------------------------------------------------- */

export const accountMap = {
  icp: {
    title: 'Ideal customer and trigger definition',
    text: 'A one-page profile built from your past wins, with the buying triggers ranked.',
  },
  accounts: {
    title: '25 to 50 in-window accounts',
    text: 'Accounts that are in a buying window now. Each one arrives with:',
    parts: [
      { title: 'The buying signal', text: 'What happened, its date and a link to the source.' },
      { title: 'A "why now" note', text: 'Why this signal opens a window for you, in plain words.' },
      { title: 'A fit and timing score', text: 'How closely it matches your ideal customer, and how ready it is.' },
      {
        title: '3 to 5 contacts',
        text: 'The decision maker, champion and budget owner, with verified contact information.',
      },
      { title: 'An outreach angle', text: 'How to open the conversation, based on the signal.' },
    ],
  },
  delivery: {
    title: 'Delivered the way you work',
    text: 'As a CRM import, a shared sheet or by email, whichever you prefer.',
    formats: ['CRM import', 'Shared sheet', 'Email'],
  },
  refresh: {
    title: 'Optional monthly refresh',
    text: 'Keep the map current as your market moves.',
    items: ['25 to 50 new in-window accounts every month', 'A weekly digest of which accounts moved'],
  },
  promise: 'Every signal has a dated source. Wrong signals and bounced emails are replaced free.',
  notIncluded: ['Guaranteed replies, meetings or sales'],
};

export const marketEntry = {
  deliverables: [
    { title: 'Market overview', text: 'Size, structure, demand drivers, growth and key trends.' },
    {
      title: 'Competitor analysis',
      text: '5 to 8 competitors, covering positioning, pricing, strengths, gaps and customer signals.',
    },
    { title: 'Buyer profile', text: 'Who buys, how they decide, the buying cycle and the typical budget owners.' },
    { title: 'Entry conditions', text: 'Regulations, compliance, local requirements and barriers to entry.' },
    { title: 'Entry recommendation', text: 'Target segments, positioning, pricing approach and channel options.' },
    { title: 'First 50 target accounts', text: 'Each with its signal, key contacts and a "why now" note.' },
  ],
  addOns: [
    { title: '90-day review', text: 'Re-scoring of the account list and a check on what is working.' },
    { title: '3-month support retainer', text: 'Monthly updates and new accounts as you settle in.' },
    { title: 'Outreach drafts', text: 'First messages written for your top 10 accounts.' },
  ],
  notIncluded: [
    'Primary research such as surveys or paid expert interviews, unless scoped separately',
    'Legal, tax or regulatory advice',
  ],
  clientProvides: [
    'Details of your product or service',
    'Your current customers',
    'The target country or segment',
    'Your budget range and timing',
  ],
};

export const executiveContent = {
  setup: [
    { title: 'Voice interview', text: 'A 45 to 60 minute conversation with each executive.' },
    { title: 'Writing and talks review', text: 'We study what they have already written and said.' },
    { title: 'Positioning and topic pillars', text: 'What each leader stands for, and the themes they own.' },
    { title: 'Profile review', text: 'Specific, recommended changes to their LinkedIn profile.' },
  ],
  monthly: [
    { value: '8 to 12', title: 'LinkedIn posts', text: 'Written in their voice, every month.' },
    { value: '1', title: 'Round of revisions', text: 'On every post, before it is approved.' },
    { value: '1', title: 'Content calendar', text: 'The month’s posts, planned and visible in one place.' },
  ],
  companyPage: {
    title: 'Company page add-on',
    text: '12 to 15 company page posts a month.',
    mix: ['Product', 'Customers', 'Hiring', 'Industry'],
  },
  topics: 'Based on buyer concerns and market signals, not generic thought leadership.',
  addOns: [{ title: 'Comment and DM management', text: 'We handle replies and messages, so conversations keep moving.' }],
  rules: [
    { title: '3-month minimum term', text: 'A voice takes time to build. Every engagement runs at least three months.' },
    {
      title: 'A limited roster',
      text: 'We work with about four executive clients at a time, to protect the quality of every voice.',
    },
    { title: 'You approve every post', text: 'Nothing is published without your sign-off.' },
  ],
};

export const brandSocial = {
  setup: [
    { title: 'Page audit and cleanup', text: 'We review what is there today and fix what holds the page back.' },
    { title: 'Profile, cover, bio and contact details', text: 'Set up so the page looks complete and trustworthy.' },
    { title: 'One-page brand guide', text: 'Your tone of voice, colors and post styles, agreed and written down.' },
  ],
  monthly: [
    { value: '12 to 16', title: 'Posts a month', text: 'With captions and hashtags written for you.' },
    { value: '1', title: 'Content calendar', text: 'The month planned ahead, ready for your review.' },
    { value: '✓', title: 'Scheduling and publishing', text: 'We post on schedule, so the page never goes quiet.' },
    { value: '1', title: 'Performance summary', text: 'A short monthly read on what worked.' },
  ],
  addOns: [{ title: 'Community management', text: 'Replies to comments and customer messages on your behalf.' }],
};

export const customEngagement = {
  whenItFits: [
    {
      title: 'Your need isn’t a standard service',
      text: 'Such as a partner search, a competitor deep dive, or research for a board or investor presentation.',
    },
    {
      title: 'You want to combine services',
      text: 'Such as a market entry study, an account list for the new market and LinkedIn content for the launch.',
    },
    {
      title: 'You need a different shape',
      text: 'A different scope, volume or timeline from the standard packages.',
    },
  ],
  customize: [
    {
      title: 'Account and signal research',
      items: ['Custom signals', 'Industries and regions', 'Volumes', 'Monitoring cadence'],
    },
    {
      title: 'Market and competitor research',
      items: [
        'A single competitor deep dive',
        'Partner or distributor mapping',
        'Territory planning',
        'Pricing or positioning review',
      ],
    },
    {
      title: 'Content and brand',
      items: ['Programs for multiple executives', 'Launch content', 'A brand voice guide'],
    },
    {
      title: 'Combined programs',
      items: ['A bundle of the above', 'One plan', 'One timeline'],
    },
  ],
  steps: [
    { title: 'Discovery call', meta: 'Free · 30 minutes', text: 'We understand the goal, the audience and the deadline.' },
    {
      title: 'Written scope and quote',
      meta: 'Within 3 working days',
      text: 'Deliverables, timeline, what is included and excluded, and a fixed price.',
    },
    { title: 'Delivery', meta: 'In agreed milestones', text: 'Work arrives in stages, with a check-in at each one.' },
    {
      title: 'Review',
      meta: 'Final walkthrough',
      text: 'We walk you through the result, with the option to continue monthly.',
    },
  ],
  deliverables: {
    text: 'Defined in the written scope. Typical formats:',
    formats: ['A report', 'An account list', 'A content package', 'A shared dashboard or sheet'],
  },
  pricing: [
    { title: 'Fixed project fee', text: 'Set in the scope, before any work starts.' },
    { title: 'Monthly retainer', text: 'For ongoing work, with a defined monthly scope.' },
  ],
  pricingNote: 'Scope changes are quoted before the work starts.',
  notIncluded: [
    'Work outside our expertise, such as legal advice, software development, paid media management and design-heavy production, unless a specialist partner is named in the scope',
    'Guaranteed sales, meetings or growth numbers',
    'Open-ended "do whatever is needed" work. Every engagement has a written scope',
  ],
  clientProvides: [
    'A clear goal',
    'Relevant background material',
    'A named decision-maker',
    'Timely feedback at each milestone',
  ],
};

/** The services overview, and each service's own page beneath it. */
export const SERVICES_PATH = '/services/';
export const servicePath = (id: ServiceId) => `${SERVICES_PATH}${id}/`;

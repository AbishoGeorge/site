import type { Accent } from './industries';

/**
 * Databery's service lines. The home page's Services section, the /services/ overview, each service's own page at
 * /services/<id>/, the navbar menu, the footer, the structured data and llms.txt all read from this list.
 *
 * Every service runs on the same Account Intelligence Engine, described in engine.ts and on /how-it-works/.
 */

export type ServiceId =
  | 'ready-to-buy-program'
  | 'account-intelligence'
  | 'signal-watch'
  | 'icp-trigger-discovery'
  | 'market-entry-research';

export type ServiceIcon = 'program' | 'accounts' | 'watch' | 'icp' | 'market';

export interface Step {
  title: string;
  text: string;
}

/** One format a service comes in, such as the one-time Sprint or the monthly Retainer. */
export interface ServiceFormat {
  /** Anchor on the service's page, e.g. "sprint" for /services/account-intelligence/#sprint. */
  id: string;
  name: string;
  /** "One-time" or "Monthly". */
  badge: string;
  timeline: string;
  summary: string;
  /** Short line on when to pick this format. */
  pickIf: string;
  includes: string[];
  steps: Step[];
}

export interface ProgramPhase {
  name: string;
  when: string;
  text: string;
  /** The services (or formats) this phase is built from, so the page can link to them. */
  builtOn?: { service: ServiceId; format?: string; label: string }[];
}

export interface ProgramPlan {
  name: string;
  term: string;
  newAccounts: number;
  watched: number;
}

export interface ServiceLine {
  id: ServiceId;
  name: string;
  /** Short name for menus and tight spaces. */
  shortName: string;
  /** What kind of service this is, shown above the name: "Flagship program", "Add-on" and so on. */
  kicker: string;
  icon: ServiceIcon;
  accent: Accent;
  /** The promise in one line: the card title and the page's lead. */
  headline: string;
  /** What it is, in a sentence or two. */
  summary: string;
  /** One line for menus and small cards. */
  teaser: string;
  whoFor: string;
  /** How long it takes, or how often it delivers. */
  timeline: string;
  /** A shorter timeline for small badges, when `timeline` is long. */
  timelineShort?: string;
  /** "Program", "One-time or monthly", "Ongoing" and so on. */
  format: string;
  /** How the work reaches you. */
  delivery: string;
  /** "What you get", in the order a reader would care about it. */
  includes: string[];
  /** Overrides the "What you get" heading, e.g. "What you get for each account". */
  includesTitle?: string;
  steps: Step[];
  formats?: ServiceFormat[];
  phases?: ProgramPhase[];
  plans?: ProgramPlan[];
}

export const SERVICES_PATH = '/services/';
export const servicePath = (id: ServiceId) => `${SERVICES_PATH}${id}/`;

export const services: ServiceLine[] = [
  {
    id: 'ready-to-buy-program',
    name: 'The Ready-to-Buy Program',
    shortName: 'Ready-to-Buy Program',
    kicker: 'Flagship program',
    icon: 'program',
    accent: 'violet',
    headline: "Who to sell to, when they're ready, and what to say.",
    summary:
      "A complete go-to-market intelligence program. We define who you should sell to, find those accounts when they're ready to buy, watch your named target list, and give your team the evidence, the contacts and the first message for each.",
    teaser: 'Targeting, fresh accounts and monitoring, run for you as one program.',
    whoFor: 'B2B teams with 2–15 salespeople who do outbound and have no in-house research team.',
    timeline: '3 or 6 months',
    format: 'Program',
    delivery: 'Your CRM, your inbox or a shared sheet',
    includesTitle: 'What the program includes',
    includes: [
      'Your ICP, ranked buying triggers and a scoring model',
      'Your first 25 in-window accounts, delivered as an Account Sprint',
      'New in-window accounts every Monday',
      'A Thursday digest of which named accounts moved',
      'A monthly review that tunes triggers and scoring',
    ],
    steps: [],
    phases: [
      {
        name: 'Foundation',
        when: 'Weeks 1–2',
        text: 'ICP & Trigger Discovery: we study your past wins, define your ICP, rank the buying triggers and build the scoring model.',
        builtOn: [{ service: 'icp-trigger-discovery', label: 'ICP & Trigger Discovery' }],
      },
      {
        name: 'Launch',
        when: 'Weeks 3–4',
        text: 'Your first 25 accounts in a buying window, delivered as an Account Sprint.',
        builtOn: [{ service: 'account-intelligence', format: 'sprint', label: 'Account Sprint' }],
      },
      {
        name: 'Always-on',
        when: 'Month 2 onward',
        text: 'New in-window accounts every Monday, plus a Thursday digest of which named accounts moved.',
        builtOn: [
          { service: 'account-intelligence', format: 'retainer', label: 'Retainer' },
          { service: 'signal-watch', label: 'Signal Watch' },
        ],
      },
      {
        name: 'Tune',
        when: 'Monthly',
        text: 'A 30-minute review of what converted, then we adjust the triggers and scoring.',
      },
    ],
    plans: [
      { name: 'Launch', term: '3 months', newAccounts: 25, watched: 75 },
      { name: 'Scale', term: '6 months', newAccounts: 40, watched: 200 },
    ],
  },
  {
    id: 'account-intelligence',
    name: 'Account Intelligence',
    shortName: 'Account Intelligence',
    kicker: 'Core service',
    icon: 'accounts',
    accent: 'indigo',
    headline: 'Companies in a buying window right now, and the reason why.',
    summary:
      'Our core service: finding companies that are in a buying window right now, and showing why. It comes in two formats, a one-time Account Sprint or a monthly Retainer.',
    teaser: 'In-window accounts with evidence, contacts and a first message. One-time or monthly.',
    whoFor: 'Sales teams that want accounts ready for outreach, without doing the research themselves.',
    timeline: '7–10 days, or weekly',
    format: 'One-time Sprint or monthly Retainer',
    delivery: 'A shared sheet or a CRM import',
    includesTitle: 'What you get for each account',
    includes: [
      'The buying signal, with its source link and date',
      'A short "why now" note explaining the context and urgency',
      '2–3 mapped contacts (champion, decision maker, budget owner) with verified email and phone',
      'A first outreach draft built on the signal',
      'A relevance score from 1 to 5',
    ],
    steps: [],
    formats: [
      {
        id: 'sprint',
        name: 'Account Sprint',
        badge: 'One-time',
        timeline: '7–10 days',
        summary: "A single delivery of 25 in-window accounts, ready for outreach. It's the best way to try Databery.",
        pickIf: 'You want to judge the quality before you commit.',
        includes: ['25 in-window accounts', 'Every account in the format above', 'A 20-minute walkthrough call'],
        steps: [
          {
            title: 'Kickoff call',
            text: '30 minutes to capture what you sell, your ICP, your deal size and the markets you cover.',
          },
          { title: 'Account search', text: 'The signal engine finds accounts that match.' },
          { title: 'Verification', text: 'We confirm each signal from its source and check each contact.' },
          {
            title: 'Delivery',
            text: 'Everything arrives as a shared sheet or CRM import, followed by a 20-minute walkthrough call.',
          },
        ],
      },
      {
        id: 'retainer',
        name: 'Account Intelligence Retainer',
        badge: 'Monthly',
        timeline: 'Weekly drops',
        summary:
          'The Sprint, running continuously. New in-window accounts arrive every week, so your team never runs out of good reasons to reach out.',
        pickIf: 'You need a steady flow of fresh accounts every week.',
        includes: [
          '20–40 new accounts a month, in the same format as the Sprint',
          'Weekly drops, so signals are fresh when reps act on them',
          'No duplicates of accounts already in your CRM',
          'A monthly review of what converted, with signals re-tuned to match',
        ],
        steps: [
          { title: 'Ongoing monitoring', text: 'We watch your market for new signals all the time.' },
          { title: 'Weekly batch', text: "Each week's accounts are verified, then delivered." },
          { title: 'Monthly feedback loop', text: 'We review what converted and re-tune the signals.' },
        ],
      },
    ],
  },
  {
    id: 'signal-watch',
    name: 'Named-Account Signal Watch',
    shortName: 'Signal Watch',
    kicker: 'Monitoring',
    icon: 'watch',
    accent: 'orange',
    headline: 'Know the moment a target account becomes ready to buy.',
    summary:
      'Monitoring for a fixed list of accounts you already want to win. We tell you when an account becomes ready to buy.',
    teaser: 'We watch your target list and tell you which accounts just moved.',
    whoFor: 'ABM teams and enterprise sellers with 50–200 target accounts.',
    timeline: 'Weekly digest, monthly ranking',
    timelineShort: 'Weekly',
    format: 'Ongoing',
    delivery: 'Your inbox, your CRM or a shared sheet',
    includes: [
      'Continuous monitoring of every account on your list',
      'A weekly digest: which accounts moved, what changed, the evidence, the right contact and a suggested angle',
      'A monthly heat ranking of the whole list, hottest accounts first',
    ],
    steps: [
      { title: 'Share your list', text: 'You send us the accounts you want to win.' },
      {
        title: 'Set up tracking',
        text: 'We track each account across news, jobs, leadership, filings, funding and tenders.',
      },
      { title: 'Check every week', text: 'New signals are checked and verified each week.' },
      { title: 'Deliver', text: 'The digest arrives weekly, and the heat ranking is refreshed monthly.' },
    ],
  },
  {
    id: 'icp-trigger-discovery',
    name: 'ICP & Trigger Discovery',
    shortName: 'ICP & Trigger Discovery',
    kicker: 'Strategy project',
    icon: 'icp',
    accent: 'emerald',
    headline: 'Who actually buys from you, and what happens just before they do.',
    summary:
      'A short strategy project that answers two questions: who actually buys from you, and what happens just before they do.',
    teaser: 'Find out who really buys from you and what triggers the purchase.',
    whoFor:
      'Companies with vague targeting, teams entering a new segment, and anyone starting the Ready-to-Buy Program.',
    timeline: '2 weeks',
    format: 'One-time project',
    delivery: 'A findings report, presented on a call',
    includes: [
      'An ICP definition built on evidence: industry, size, region, tech stack and buying roles',
      '5–8 ranked buying triggers for your market',
      'An account scoring model you can reuse',
      'A short findings report with recommendations',
    ],
    steps: [
      { title: 'Collect deals', text: '10–20 recent won deals, plus a few lost ones if available.' },
      {
        title: 'Research each one',
        text: 'What each company looked like, and what changed in the 3–6 months before the deal.',
      },
      { title: 'Find the patterns', text: 'The shared patterns in firmographics and triggers.' },
      { title: 'Build and present', text: 'We build the scoring model and present the findings on a call.' },
    ],
  },
  {
    id: 'market-entry-research',
    name: 'Market Entry Research',
    shortName: 'Market Entry Research',
    kicker: 'Add-on',
    icon: 'market',
    accent: 'sky',
    headline: 'Enter a new country or region with a plan and a target list.',
    summary: 'Research for companies expanding into a new country or region.',
    teaser: 'The market, the competitors and your first 50 accounts in a new region.',
    whoFor: 'B2B companies expanding into a new country or region.',
    timeline: '3–4 weeks',
    format: 'One-time project',
    delivery: 'A final report, presented on a call',
    includes: [
      'Market size and structure',
      'A competitor landscape',
      'Local buying triggers and any regulations that create demand',
      'The first 50 target accounts, with contacts',
      'A recommended entry approach',
    ],
    steps: [
      { title: 'Desk research', text: 'Market size, structure and the regulations that shape demand.' },
      { title: 'Competitor mapping', text: 'The competitor landscape in your new market.' },
      { title: 'Account identification', text: 'Your first 50 target accounts, with contacts.' },
      { title: 'Report and call', text: 'A final report, presented on a call.' },
    ],
  },
];

export const serviceById = (id: ServiceId) => services.find((s) => s.id === id)!;

/** The name as it reads mid-sentence: "talk about the Ready-to-Buy Program". */
export const nameInSentence = (s: ServiceLine) => s.name.replace(/^The /, 'the ');
export const flagship = serviceById('ready-to-buy-program');
/** Every service except the flagship program, in order. */
export const coreServices = services.filter((s) => s.id !== 'ready-to-buy-program');

/** "Where to start": a situation, and the service (or format) that fits it. */
export const chooser: { situation: string; service: ServiceId; format?: string; label: string }[] = [
  {
    situation: 'You want targeting, fresh accounts and monitoring handled as one program',
    service: 'ready-to-buy-program',
    label: 'The Ready-to-Buy Program',
  },
  {
    situation: 'You want to try us with one batch of accounts first',
    service: 'account-intelligence',
    format: 'sprint',
    label: 'Account Sprint',
  },
  {
    situation: 'You need new in-window accounts every week',
    service: 'account-intelligence',
    format: 'retainer',
    label: 'Account Intelligence Retainer',
  },
  {
    situation: 'You already have a list of 50–200 target accounts',
    service: 'signal-watch',
    label: 'Named-Account Signal Watch',
  },
  {
    situation: "You're not sure who your best buyers are",
    service: 'icp-trigger-discovery',
    label: 'ICP & Trigger Discovery',
  },
  {
    situation: "You're expanding into a new country or region",
    service: 'market-entry-research',
    label: 'Market Entry Research',
  },
];

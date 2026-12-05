/**
 * The page's copy. The page itself, its structured data and llms.txt all read from here, so they always say the
 * same thing. House style: no en or em dashes anywhere.
 */

export const hero = {
  /** The h1. The last words are drawn in the brand gradient. */
  title: 'We tell you which companies are ready to buy,',
  titleEnd: 'and why.',
  lead: 'Every account comes with the evidence, the right people and a first message. Your team just sells.',
  cta: 'Talk to us',
};

/** One example account, the centerpiece of the page. The company and people are invented. */
export const exampleAccount = {
  company: 'Brightwell Pay',
  initials: 'BP',
  about: ['Fintech', '420 employees', 'London, UK'],
  /** Who the example was written for, since "why now" depends on what you sell. */
  forSeller: 'a team selling finance software',
  signals: [
    { text: 'Raised a $45M Series B to expand into Europe', source: 'Press release', when: '2 days ago' },
    { text: 'Hiring 12 finance roles in Amsterdam and Madrid', source: 'Job posts', when: 'This week' },
  ],
  whyNow:
    'Two new countries mean three sets of books to close every month instead of one, while the finance team doubles. Their month-end process will not stretch that far, and they will choose how to fix it in the next few months.',
  people: [
    { name: 'Priya S.', title: 'Head of Finance Operations', role: 'Champion' },
    { name: 'Marcus L.', title: 'VP of Finance', role: 'Decision maker' },
    { name: 'Helen T.', title: 'Chief Financial Officer', role: 'Budget owner' },
  ],
  message: {
    to: 'Priya S.',
    subject: 'Closing the books in three countries',
    body: 'Hi Priya, congratulations on the Series B. Opening in Amsterdam and Madrid usually turns one month-end close into three. We help finance teams keep it to a few days as they add countries. Worth 15 minutes before the new entities go live?',
  },
};

export const whatYouGet = [
  { id: 'accounts', title: 'The right accounts', text: 'Companies showing real buying signals right now.' },
  { id: 'proof', title: 'The proof', text: 'Every signal is linked to its source and dated.' },
  {
    id: 'people',
    title: 'The people and the words',
    text: 'The decision maker, champion and budget owner, plus a first message.',
  },
] as const;

export const howWeWork = [
  'We learn who buys from you and why.',
  'We watch your market every day.',
  'You get ready-to-work accounts every week.',
];

/** The markets we know, as one line under "How we work". */
export const markets =
  'cybersecurity, B2B software, IT services, logistics, fintech, HR and staffing, healthcare, manufacturing and ERP testing';

export const beliefs = [
  { title: 'Evidence over guesswork', text: "If we can't show where a signal came from, we don't send it." },
  { title: 'Timing over volume', text: 'Ten accounts ready to buy beat a thousand that might, someday.' },
  { title: 'People, not just companies', text: 'We find who to talk to and what to say.' },
];

export const contact = {
  title: 'Talk to us',
  line: "Tell us what you sell. We'll show you what's moving in your market.",
};

/**
 * The glossary at /glossary/: plain definitions of the terms used across the site and the blog. Each term has its
 * own anchor (/glossary/#<id>), which articles link to. Definitions are general; the "At Databery" line only states
 * what the site already says about our own work (content/services.ts, content/engine.ts). No figures beyond those.
 * Like the blog, a definition may hold inline links written as [anchor text](/path/).
 */
import { withoutBlogLinks } from './blog';

export const GLOSSARY_PATH = '/glossary/';

export interface GlossaryTerm {
  id: string;
  term: string;
  /** Other names people use for it. */
  aka?: string[];
  /** One to three sentences. The first sentence answers "what is X?" on its own. */
  definition: string;
  /** Optional: how the term shows up in our own services. Facts from the site only. */
  atDatabery?: string;
  /** Ids of related terms. */
  related?: string[];
}

const terms: GlossaryTerm[] = [
  {
    id: 'account-intelligence',
    term: 'Account intelligence',
    definition:
      'Account intelligence is research on specific companies that tells you whether they fit your target profile, what is changing there and who to contact. It differs from a lead database: instead of a large list of names, it explains why each company is worth contacting now.',
    atDatabery:
      'Our [Account Map](/services/account-map/) is account intelligence: 25 to 50 accounts with recent buying signals, each linked to a dated source and scored for fit and timing.',
    related: ['buying-signal', 'lead-database', 'fit-and-timing'],
  },
  {
    id: 'budget-owner',
    term: 'Budget owner',
    aka: ['Economic buyer'],
    definition:
      'The budget owner is the person who controls the money a purchase is paid from and approves the spend. In many B2B deals this is a finance leader or the head of the function buying, and they are often not the first person you speak to.',
    related: ['decision-maker', 'champion'],
  },
  {
    id: 'buying-signal',
    term: 'Buying signal',
    definition:
      'A buying signal is a public, dated event that suggests a company’s priorities, budget or team are changing in a way that makes your product more relevant. Examples include new funding, a leadership change, a wave of job openings or a new office. A signal is only useful if it is recent and you can check its source.',
    atDatabery:
      'Every account we deliver starts with a recent buying signal, linked to a dated source you can check. See [how it works](/how-it-works/#account-map).',
    related: ['trigger-event', 'dated-source', 'intent-data'],
  },
  {
    id: 'champion',
    term: 'Champion',
    definition:
      'A champion is a person inside the buying company who wants your product to be chosen and argues for it internally. They usually feel the problem most directly, and they help you reach the budget owner and other decision-makers.',
    related: ['budget-owner', 'decision-maker'],
  },
  {
    id: 'dated-source',
    term: 'Dated source',
    definition:
      'A dated source is the public record behind a signal, such as a company announcement, careers page, filing or news report, together with the date it was published. It lets anyone on your team check what happened and when before they get in touch.',
    atDatabery: 'We link every signal to a dated source, so you can check it yourself.',
    related: ['buying-signal', 'verified-contact'],
  },
  {
    id: 'decision-maker',
    term: 'Decision-maker',
    definition:
      'A decision-maker is anyone whose approval a purchase needs. Most B2B purchases involve several: the people who will use the product, the budget owner, and often IT, security, procurement or legal.',
    related: ['budget-owner', 'champion'],
  },
  {
    id: 'fit-and-timing',
    term: 'Fit and timing',
    definition:
      'Fit and timing are the two tests for whether an account is worth contacting now. Fit is how well the company matches your ideal customer profile; timing is how recent and relevant its buying signals are. An account needs both: a perfect fit with no reason to buy now can wait.',
    atDatabery: 'We score every account in an Account Map for fit and timing.',
    related: ['icp', 'buying-signal'],
  },
  {
    id: 'icp',
    term: 'Ideal customer profile (ICP)',
    aka: ['ICP', 'Target profile'],
    definition:
      'An ideal customer profile (ICP) describes the companies you serve best: their sector, size, location, the systems they use and the problems you solve for them. A good ICP comes from your past wins rather than from the customers you wish you had. See [how to build an ICP from your past wins](/blog/build-an-icp-from-past-wins/).',
    related: ['fit-and-timing', 'named-account-list'],
  },
  {
    id: 'intent-data',
    term: 'Intent data',
    definition:
      'Intent data is information about online research behaviour that suggests a company may be interested in a topic or product. First-party intent comes from your own website and channels; third-party intent is gathered across many sites and sold as scores. It is inferred interest, not a recorded event. See [signal-based selling vs intent data](/blog/signal-based-selling-vs-intent-data/).',
    related: ['buying-signal', 'signal-based-selling'],
  },
  {
    id: 'lead-database',
    term: 'Lead database',
    definition:
      'A lead database is a large, searchable collection of companies and contacts that you filter yourself, usually by industry, size, location and job title. It gives you volume; deciding who has a reason to buy now is left to your team.',
    related: ['account-intelligence', 'verified-contact'],
  },
  {
    id: 'named-account-list',
    term: 'Named account list',
    aka: ['Target account list'],
    definition:
      'A named account list is a fixed set of specific companies a sales team commits to pursuing, rather than working any lead that comes in. It keeps a small team focused, and it works best when each account on it has a clear reason to be there.',
    related: ['icp', 'fit-and-timing'],
  },
  {
    id: 'signal-based-selling',
    term: 'Signal-based selling',
    definition:
      'Signal-based selling is an outbound approach where you choose which accounts to contact, and what to say, based on recent buying signals. The signal sets the timing and gives the first message something specific to talk about.',
    related: ['buying-signal', 'intent-data', 'trigger-event'],
  },
  {
    id: 'trigger-event',
    term: 'Trigger event',
    definition:
      'A trigger event is a change at a company, such as a new leader, a funding round, an acquisition, a system migration or a new regulation, that often comes before a purchase. When a trigger event makes your product more relevant to that company, it becomes a buying signal for you. See [12 B2B trigger events](/blog/b2b-trigger-events/).',
    related: ['buying-signal', 'signal-based-selling'],
  },
  {
    id: 'verified-contact',
    term: 'Verified contact',
    definition:
      'A verified contact is a person whose name, current role and email address have been checked before they reach your team, so you are writing to someone who still holds the job. Unverified contacts lead to bounces, which can hurt how your emails are delivered.',
    atDatabery:
      'Account Map includes 3 to 5 verified contacts per account, and we replace bounced emails free of charge.',
    related: ['dated-source', 'account-intelligence'],
  },
];

export const termById = (id: string) => glossary.find((t) => t.id === id);

/** The terms, without links to blog articles while the blog is hidden (content/blog.ts, BLOG_VISIBLE). */
export const glossary: GlossaryTerm[] = terms.map((t) => ({ ...t, definition: withoutBlogLinks(t.definition) }));

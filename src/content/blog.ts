import type { ServiceId } from './services';
import type { Source } from './sources';
import whatAreBuyingSignals from './posts/what-are-buying-signals';
import b2bTriggerEvents from './posts/b2b-trigger-events';
import signalBasedSellingVsIntentData from './posts/signal-based-selling-vs-intent-data';
import buildAnIcpFromPastWins from './posts/build-an-icp-from-past-wins';
import nis2DoraSalesTriggers from './posts/nis2-dora-sales-triggers-cybersecurity';
import firstMessageFromABuyingSignal from './posts/first-message-from-a-buying-signal';
import choosingAnAccountIntelligenceProvider from './posts/choosing-an-account-intelligence-provider';
import howManyAccountsSmallOutboundTeam from './posts/how-many-accounts-small-outbound-team';

/**
 * The blog at /blog/, with each article at /blog/<slug>/. Articles are written as plain sections so they can be
 * rendered on the page, in structured data and in llms.txt from the same text. Newest first.
 */
/**
 * The blog is hidden for now. While this is false, /blog/ and every article are not built (their addresses show the
 * "page not found" page), the navbar, footer and 404 page do not link to them, links to articles elsewhere on the
 * site are left out, and the sitemap, llms.txt and RSS feed leave the blog out. Set it to true to bring it all back.
 */
export const BLOG_VISIBLE = false;

/** The articles, once the blog is visible again. */
export const visiblePosts = (): Post[] => (BLOG_VISIBLE ? posts : []);

/** While the blog is hidden, drops "See [an article](/blog/...)." sentences from text that links to an article. */
export const withoutBlogLinks = (text: string) =>
  BLOG_VISIBLE ? text : text.replace(/\s*See \[[^\]]+\]\(\/blog\/[^)]*\)\./g, '');

export const BLOG_PATH = '/blog/';
export const postPath = (slug: string) => `${BLOG_PATH}${slug}/`;

/**
 * Paragraphs and list items are plain text. A link is written inline as [anchor text](/path/) and rendered as an
 * <a> (components/blog/BlogPages.tsx); structured data and llms.txt get the anchor text only.
 */
export interface PostSection {
  heading?: string;
  paragraphs: string[];
  list?: string[];
}

export interface Post {
  slug: string;
  title: string;
  /** One or two sentences for the card and the meta description. */
  excerpt: string;
  category: 'Account intelligence' | 'Market entry' | 'Build your brand';
  /** ISO date. */
  date: string;
  /**
   * Shown on the article. TODO(owner): named authors with a short bio and LinkedIn link would strengthen articles;
   * until then every article is by "The Databery™ team" and its structured data names the organisation.
   */
  author: string;
  /** ISO date of the last substantive edit, if after `date`. Shown as "Updated" and used as dateModified. */
  updated?: string;
  /** A shorter title for the <title> tag when `title` is too long for 60 characters. */
  seoTitle?: string;
  /** Two to four one-line takeaways, shown as a TL;DR box above the article. */
  tldr?: string[];
  /** Slugs of the articles to show under "More from the blog", in order. Defaults to the newest others. */
  related?: string[];
  /** The service the article relates to, linked at its foot. */
  service: ServiceId;
  /**
   * Official sources the article relies on (exchanges, regulators, laws), listed under "Sources and further reading"
   * and given as `citation` in the article's structured data.
   */
  sources?: Source[];
  sections: PostSection[];
}

/** Articles kept in their own files under content/posts/, newest first. */
const filedPosts: Post[] = [
  whatAreBuyingSignals,
  b2bTriggerEvents,
  signalBasedSellingVsIntentData,
  buildAnIcpFromPastWins,
  nis2DoraSalesTriggers,
  firstMessageFromABuyingSignal,
  choosingAnAccountIntelligenceProvider,
  howManyAccountsSmallOutboundTeam,
];

export const posts: Post[] = [
  ...filedPosts,
  {
    slug: 'what-makes-a-buying-signal-worth-acting-on',
    title: 'What makes a buying signal worth acting on',
    excerpt:
      'Funding rounds, new hires and expansion news are everywhere. Here is how to tell the signals that point to a real reason to buy from the noise.',
    category: 'Account intelligence',
    date: '2026-12-12',
    updated: '2026-12-15',
    author: 'The Databery™ team',
    service: 'account-map',
    tldr: [
      'A buying signal is worth acting on when it connects to what you sell, not just to growth in general.',
      'Four tests: it is relevant, recent, verifiable from a dated source and backed by a second signal.',
      'Score fit and timing separately, then let the signal choose what you talk about.',
    ],
    related: ['what-are-buying-signals', 'b2b-trigger-events', 'first-message-from-a-buying-signal'],
    sections: [
      {
        paragraphs: [
          'A buying signal is worth acting on when it passes four tests: it is relevant to what you sell, recent, verifiable from a dated source and, ideally, backed by a second independent signal. Even then, timing matters as much as fit, and the signal should decide what you talk about.',
          'Most sales teams have more data than they can use. Lists of companies that match a filter are easy to buy. What is hard to find is the short list of accounts that have a reason to buy now, and the evidence to prove it.',
          'That is what a [buying signal](/glossary/#buying-signal) is for. A signal is a public event that suggests a company’s priorities, budget or team are changing in a way that makes your product more relevant. Not every signal is equal, though. Here is how we decide which ones are worth acting on.',
        ],
      },
      {
        heading: 'Start from your target profile, not a generic list',
        paragraphs: [
          'The best signals for your business are the ones that connect to what you sell. Start with your target profile: what you sell and who you want to reach. If you do not have one written down, [build it from your past wins](/blog/build-an-icp-from-past-wins/). Then ask what usually changes at a company before it needs you. A new leader? A round of funding? A wave of hiring in a particular team?',
          'Those changes, not a generic list of triggers, are what you should be watching for in your market. Our list of [12 B2B trigger events](/blog/b2b-trigger-events/) is a starting point to adapt.',
        ],
      },
      {
        heading: 'Four tests for a strong signal',
        paragraphs: ['Before an account goes on your list, its signal should pass four tests.'],
        list: [
          'It is relevant: the event connects to a problem your product solves, not just to growth in general.',
          'It is recent: a signal from last month means far more than one from last year. Buying windows close.',
          'It is verifiable: you can link to the original source and date it, a [dated source](/glossary/#dated-source). If you cannot show it, do not use it.',
          'It is corroborated: two or more independent signals pointing the same way are much stronger than one on its own.',
        ],
      },
      {
        heading: 'Timing matters as much as fit',
        paragraphs: [
          'A company can match your target profile perfectly and still have no reason to buy this quarter. That is why we score every account on two things, [fit and timing](/glossary/#fit-and-timing): fit, meaning how closely it matches your target profile, and timing, meaning how recent its signals are.',
          'An account with average fit and strong timing is often a better use of a salesperson’s week than a perfect-fit account with nothing happening.',
        ],
      },
      {
        heading: 'Let the signal choose the topic',
        paragraphs: [
          'A signal is only useful if it changes what you say. If a company has just announced 40 job openings, the conversation should be about how it will hire and train those people, not your standard pitch. That is why every account we deliver comes with a suggested topic based on its signal.',
          'Done well, the signal tells your team who to reach and what to say. That is the difference between a list and a plan. For worked examples, see [how to write a first message from a buying signal](/blog/first-message-from-a-buying-signal/).',
        ],
      },
    ],
  },
  {
    slug: 'questions-to-answer-before-entering-a-new-market',
    title: 'Six questions to answer before you enter a new market',
    excerpt:
      'A new region or segment can be the biggest growth move a business makes. These are the questions worth answering before the budget is spent.',
    category: 'Market entry',
    date: '2026-12-12',
    updated: '2026-12-15',
    author: 'The Databery™ team',
    service: 'market-entry-program',
    tldr: [
      'Size the part of the market you can realistically serve, not the headline figure.',
      'Map how buyers buy, who you compete with, what buyers care about and what it takes to enter.',
      'End with a named list of target accounts and contacts, so the team starts with a pipeline.',
    ],
    related: ['build-an-icp-from-past-wins', 'what-are-buying-signals', 'how-many-accounts-small-outbound-team'],
    sections: [
      {
        paragraphs: [
          'Before you enter a new market, answer six questions: how big the opportunity you can realistically serve is, how the market is structured, who you are up against, what buyers there care about, what it will take to enter, and who to talk to first. The last one, a named list of target accounts and contacts, is the one teams most often skip.',
          'Entering a new market is exciting, expensive and easy to get wrong. Teams often commit to a launch date, a hire or a campaign before they know who they will sell to, who they will compete with, and whether buyers there want what they offer.',
          'These six questions are worth answering before you enter a new region or segment. Answering them early saves months later.',
        ],
      },
      {
        heading: '1. How big is the opportunity, really?',
        paragraphs: [
          'Headline market size figures are a starting point, not an answer. What matters is the part of the market you can realistically serve: the companies that fit your offer, in the sectors and sizes you sell to, with a reason to buy in the next year or two.',
        ],
      },
      {
        heading: '2. How is the market structured?',
        paragraphs: [
          'Who buys, and how? In some markets decisions sit with a central team; in others they are spread across regions or sites. Some buy through partners or public tenders. Knowing the structure tells you which doors to knock on.',
        ],
      },
      {
        heading: '3. Who are you up against?',
        paragraphs: [
          'Map the competitors buyers already know, including local players you may never have heard of. Look at how they position themselves, what they charge where it is public, and where they are weak. That is where your opening is.',
        ],
      },
      {
        heading: '4. What do buyers there care about?',
        paragraphs: [
          'The same product can be bought for different reasons in different markets. Regulation, cost pressure, skills shortages and local expectations all change the message. Speak to the concern buyers have, not the one you are used to answering at home.',
        ],
      },
      {
        heading: '5. What will it take to enter?',
        paragraphs: [
          'Consider the practical conditions: legal and compliance requirements, language, pricing expectations, partners you may need and the time a typical sale takes. Some of these change the plan more than any amount of marketing.',
        ],
      },
      {
        heading: '6. Who should you talk to first?',
        paragraphs: [
          'The final step is the one teams most often skip. A good entry plan ends with a [named list of target accounts](/glossary/#named-account-list) and the people to contact at each, so your team arrives with a pipeline instead of a blank page.',
        ],
        list: [
          'Start with accounts that fit well and show recent [buying signals](/blog/what-are-buying-signals/)',
          'Find the key contacts at each account',
          'Give each account a reason to reach out',
        ],
      },
      {
        heading: 'Where does the Market Entry Program fit?',
        paragraphs: [
          'Databery’s [Market Entry Program](/services/market-entry-program/) answers these questions for one market: it assesses demand and barriers to entry, compares 5 to 8 competitors on pricing and positioning, recommends target segments, pricing and sales channels, and ends with 50 target accounts. [How it works](/how-it-works/#market-entry-program) shows each step.',
        ],
      },
    ],
  },
  {
    slug: 'executive-linkedin-content-that-sounds-like-you',
    title: 'LinkedIn content that sounds like your executive, not an agency',
    excerpt:
      'Buyers can tell when a post was written by committee. Here is how we write executive content that sounds like a real person and earns attention.',
    category: 'Build your brand',
    date: '2026-12-12',
    updated: '2026-12-28',
    author: 'The Databery™ team',
    service: 'brand-linkedin-content',
    tldr: [
      'Build posts from a 45 to 60-minute interview, not a template.',
      'Write about the problems buyers face, seen through the executive’s experience.',
      'A steady rhythm beats bursts, and nothing goes out without the executive’s approval.',
    ],
    related: ['questions-to-answer-before-entering-a-new-market', 'first-message-from-a-buying-signal', 'build-an-icp-from-past-wins'],
    sections: [
      {
        paragraphs: [
          'Executive LinkedIn content sounds like the executive when it is built from their own words. Start with an interview, write about what buyers worry about, post on a steady rhythm and let the executive approve every post.',
          'Long before a buyer replies to an email or takes a call, they look you up. For many B2B buyers, what they find on LinkedIn, especially from the people who lead your company, shapes whether your name feels familiar and credible.',
          'The problem is that a lot of executive content sounds the same: generic lessons, borrowed opinions and a tone no one would use in a real conversation. Here is how we approach it differently.',
        ],
      },
      {
        heading: 'Start with an interview, not a template',
        paragraphs: [
          'Every executive we write for starts with a 45 to 60-minute interview. We ask questions such as “What did a customer ask you this week?” and ask about the decisions they have made and the opinions they hold that others in their industry might not share. Their words, stories and phrases become the raw material for every post.',
        ],
      },
      {
        heading: 'Write about what buyers worry about',
        paragraphs: [
          'Good executive content is not about the executive. It is about the problems their buyers face, seen through the executive’s experience. We start from the questions buyers ask and from what is changing in the market, so each post is useful to the person reading it.',
        ],
        list: [
          'A specific lesson from a real situation, not a general principle',
          'A clear point of view, even if not everyone agrees',
          'Something a buyer can use, whether or not they ever get in touch',
        ],
      },
      {
        heading: 'Consistency beats volume',
        paragraphs: [
          'A steady rhythm of good posts does more than a burst of activity followed by silence. That is why, in our [Brand & LinkedIn Content](/services/brand-linkedin-content/) service, we write 8 to 12 LinkedIn posts per executive each month. It starts with a one-month pilot, then continues on a three-month term.',
        ],
      },
      {
        heading: 'The executive always has the final word',
        paragraphs: [
          'Nothing is published without approval. Each post includes one round of revisions and needs the executive’s approval.',
          'The result is content that reads like the person behind it, because it is built from what they actually think.',
        ],
      },
    ],
  },
];

export const postBySlug = (slug: string) => visiblePosts().find((p) => p.slug === slug);

/** Matches an inline link written as [anchor text](/path/). */
export const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Text with inline links reduced to their anchor text, for structured data, feeds and word counts. */
export const plainText = (text: string) => text.replace(INLINE_LINK, '$1');

/** Up to three articles to read next: the post's own `related` list, then the newest others. */
export const relatedPosts = (post: Post, count = 3) => {
  const picked = (post.related ?? []).map(postBySlug).filter((p): p is Post => !!p && p.slug !== post.slug);
  const rest = posts.filter((p) => p.slug !== post.slug && !picked.includes(p));
  return [...picked, ...rest].slice(0, count);
};

/** The id a section heading gets, for the table of contents. */
export const sectionId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** About 220 words a minute. */
export const readingMinutes = (p: Post) => {
  const words = p.sections
    .flatMap((s) => [s.heading ?? '', ...s.paragraphs, ...(s.list ?? [])])
    .map(plainText)
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

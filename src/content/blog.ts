import type { ServiceId } from './services';

/**
 * The blog at /blog/, with each article at /blog/<slug>/. Articles are written as plain sections so they can be
 * rendered on the page, in structured data and in llms.txt from the same text. Newest first.
 */
export const BLOG_PATH = '/blog/';
export const postPath = (slug: string) => `${BLOG_PATH}${slug}/`;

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
  category: 'Account intelligence' | 'Market entry' | 'Brand and content';
  /** ISO date. */
  date: string;
  author: string;
  /** The service the article relates to, linked at its foot. */
  service: ServiceId;
  sections: PostSection[];
}

export const posts: Post[] = [
  {
    slug: 'what-makes-a-buying-signal-worth-acting-on',
    title: 'What makes a buying signal worth acting on',
    excerpt:
      'Funding rounds, new hires and expansion news are everywhere. Here is how to tell the signals that point to a real buying window from the noise.',
    category: 'Account intelligence',
    date: '2026-12-12',
    author: 'The Databery team',
    service: 'account-map',
    sections: [
      {
        paragraphs: [
          'Most sales teams have more data than they can use. Lists of companies that match a filter are easy to buy. What is hard to find is the short list of accounts that have a reason to buy now, and the evidence to prove it.',
          'That is what a buying signal is for. A signal is a public event that suggests a company’s priorities, budget or team are changing in a way that makes your product more relevant. Not every signal is equal, though. Here is how we decide which ones are worth acting on.',
        ],
      },
      {
        heading: 'Start from your past wins, not a generic list',
        paragraphs: [
          'The best signals for your business are the ones that came before the deals you already won. Look back at your last ten or twenty customers and ask what was happening at each company in the months before they signed. A new leader? A round of funding? A compliance deadline? A wave of hiring in a particular team?',
          'Patterns usually appear quickly. Those patterns, not a generic list of triggers, are what you should be watching for in the rest of your market.',
        ],
      },
      {
        heading: 'Four tests for a strong signal',
        paragraphs: ['Before an account goes on your list, its signal should pass four tests.'],
        list: [
          'It is relevant: the event connects to a problem your product solves, not just to growth in general.',
          'It is recent: a signal from last month means far more than one from last year. Buying windows close.',
          'It is verifiable: you can link to the original source and date it. If you cannot show it, do not use it.',
          'It is corroborated: two or more independent signals pointing the same way are much stronger than one on its own.',
        ],
      },
      {
        heading: 'Timing matters as much as fit',
        paragraphs: [
          'A company can match your ideal customer profile perfectly and still have no reason to buy this quarter. That is why we score every account on two things: fit, meaning how closely it matches the customers you win, and timing, meaning how many fresh signals point to a buying window.',
          'An account with average fit and strong timing is often a better use of a salesperson’s week than a perfect-fit account with nothing happening.',
        ],
      },
      {
        heading: 'Turn the signal into the first message',
        paragraphs: [
          'A signal is only useful if it changes what you say. If a company has just appointed a new Chief Information Officer, the first message should speak to what new technology leaders focus on in their first months, not repeat your standard pitch.',
          'Done well, the signal tells your team who to contact, why now, and what to say. That is the difference between a list and a plan.',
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
    author: 'The Databery team',
    service: 'market-entry-program',
    sections: [
      {
        paragraphs: [
          'Entering a new market is exciting, expensive and easy to get wrong. Teams often commit to a launch date, a hire or a campaign before they know who they will sell to, who they will compete with, and whether buyers there want what they offer.',
          'These six questions are the ones we work through with clients before they enter a new region or segment. Answering them early saves months later.',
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
          'The final step is the one teams most often skip. A good entry plan ends with a named list of target accounts and the people to contact at each, so your team arrives with a pipeline instead of a blank page.',
        ],
        list: [
          'Start with accounts that fit well and show recent buying signals',
          'Map the decision maker, the champion and the budget owner',
          'Give each account a reason to talk now',
        ],
      },
    ],
  },
  {
    slug: 'executive-linkedin-content-that-sounds-like-you',
    title: 'LinkedIn content that sounds like your executive, not an agency',
    excerpt:
      'Buyers can tell when a post was written by committee. Here is how we write executive content that sounds like a real person and earns attention.',
    category: 'Brand and content',
    date: '2026-12-12',
    author: 'The Databery team',
    service: 'executive-company-content',
    sections: [
      {
        paragraphs: [
          'Long before a buyer replies to an email or takes a call, they look you up. For many B2B buyers, what they find on LinkedIn, especially from the people who lead your company, shapes whether your name feels familiar and credible.',
          'The problem is that a lot of executive content sounds the same: generic lessons, borrowed opinions and a tone no one would use in a real conversation. Here is how we approach it differently.',
        ],
      },
      {
        heading: 'Start with an interview, not a template',
        paragraphs: [
          'Every executive we write for starts with a voice interview. We ask about the decisions they have made, the mistakes they learned from and the opinions they hold that others in their industry might not share. Their words, stories and phrases become the raw material for everything that follows.',
        ],
      },
      {
        heading: 'Write about what buyers worry about',
        paragraphs: [
          'Good executive content is not about the executive. It is about the problems their buyers face, seen through the executive’s experience. We build topic pillars from the concerns buyers raise and from what is changing in the market, so each post is useful to the person reading it.',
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
          'Two good posts a week, every week, does more than a burst of activity followed by silence. A content calendar keeps the rhythm steady, and gives the executive a clear view of what is coming.',
        ],
      },
      {
        heading: 'The executive always has the final word',
        paragraphs: [
          'Nothing is published without approval. Each post goes to the executive for review, with a round of revisions if something does not sound right. Over time, drafts need fewer changes as the voice settles in.',
          'The result is content that reads like the person behind it, because it is built from what they actually think.',
        ],
      },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

/** About 220 words a minute. */
export const readingMinutes = (p: Post) => {
  const words = p.sections
    .flatMap((s) => [s.heading ?? '', ...s.paragraphs, ...(s.list ?? [])])
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

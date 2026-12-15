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
  | 'website-search-optimisation'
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
    outcome:
      'Accounts with recent buying signals, each with a dated source, a score for fit and timing, and the people to contact.',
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
      { value: '50', label: 'target accounts, each with a buying signal and key contacts' },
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
      '45 to 60-minute interview',
      'One round of revisions and your approval on every post',
    ],
    facts: [
      { value: '8 to 12', label: 'LinkedIn posts per executive each month' },
      { value: '1 round', label: 'of revisions on every post, then your approval' },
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
      { value: '1 page', label: 'brand guide' },
      { value: 'Monthly', label: 'performance report' },
    ],
  },
  {
    id: 'website-search-optimisation',
    name: 'Website & Search Optimisation',
    group: 'Build your brand',
    tagline: 'A website that turns visits into enquiries.',
    line: 'Website redesign, SEO, AEO and site speed.',
    outcome:
      'Every buyer who arrives from outreach, LinkedIn, Google or an AI assistant finds a site that proves your expertise and makes it easy to get in touch.',
    summary:
      'We restructure your website around how buyers choose a partner, help buyers find you on Google (SEO) and through AI assistants (AEO), and make every page load fast on every device. You get before-and-after speed scores, so the improvement can be measured.',
    highlights: [
      'Website redesign around how buyers choose',
      'Found on Google (SEO) and by AI assistants (AEO)',
      'Faster pages, with before-and-after speed scores',
    ],
    facts: [
      { value: '4 parts', label: 'website redesign, SEO, AEO and speed, together or on their own' },
      { value: 'Google + AI', label: 'found by buyers who search and by buyers who ask an assistant' },
      { value: 'Measured', label: 'before-and-after speed scores on every device' },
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
      'Delivery dates and milestones set out in the scope',
    ],
    facts: [
      { value: '30 min', label: 'free call about your goal, audience and deadline' },
      { value: '3 working days', label: 'to a written scope' },
      { value: 'Fixed', label: 'price, with delivery dates and milestones' },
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
    description: 'Posts in your voice, and a website that turns visits into enquiries.',
    ids: ['executive-company-content', 'brand-social-presence', 'website-search-optimisation'],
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
        text: 'Verified contacts at each account, and a suggested topic based on the signal.',
        image: 'chatBubbles',
      },
    ],
    example: { title: 'Why call ABC Ltd', emphasis: 'this week?' },
    refresh: {
      heading: { title: 'Want fresh accounts', emphasis: 'every month?' },
      title: 'Optional monthly refresh',
      text: '25 to 50 new accounts each month and a weekly update.',
    },
    related: ['market-entry-program', 'executive-company-content'] as ServiceId[],
  },
  'market-entry-program': {
    plan: {
      heading: { title: 'From demand to', emphasis: 'a plan.' },
      steps: [
        { title: 'Demand', text: 'We assess demand in the new market.' },
        { title: 'Barriers to entry', text: 'What stands between you and the first sale.' },
        {
          title: 'Competitors',
          text: 'We compare their pricing and positioning to show where you can compete.',
        },
        { title: 'Recommendation', text: 'Target segments, pricing strategies and sales channels.' },
      ],
    },
    accounts: {
      title: 'A reason to reach out',
      text: 'Every target account comes with a buying signal, key contacts and a reason to reach out.',
    },
    related: ['account-map', 'custom-engagement'] as ServiceId[],
  },
  'executive-company-content': {
    quote: { title: 'What did a customer ask you', emphasis: 'this week?' },
    quoteLabel: 'Sample interview question',
    steps: {
      heading: { title: 'How a post', emphasis: 'gets made.' },
      items: [
        { title: 'Interview', text: 'Built around questions like the one above.' },
        { title: 'Posts in your voice', text: 'We write each LinkedIn post from your answers.' },
        { title: 'Revisions, then your approval', text: 'Nothing is published until you approve it.' },
      ],
    },
    companyPage: {
      heading: { title: 'Add your', emphasis: 'company page.' },
      text: 'You can add 12 to 15 company page posts per month.',
    },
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
  'website-search-optimisation': {
    /** Where buyers come from before they land on your site, and what each needs to find there. */
    arrivals: {
      heading: { title: 'Every buyer checks', emphasis: 'your website.' },
      support: 'However they find you, the decision to get in touch is made on your site. Each route in needs something different from it.',
      items: [
        {
          icon: 'outreach',
          title: 'From an outreach email',
          text: 'They click your link to see if you are credible. They need the page for the service you mentioned, with proof.',
        },
        {
          icon: 'linkedin',
          title: 'From LinkedIn',
          text: 'They follow a post about your offer. They need a page that matches it, and an easy next step.',
        },
        {
          icon: 'search',
          title: 'From Google',
          text: 'They search for the service you sell. You need a page that ranks for that search.',
        },
        {
          icon: 'ai',
          title: 'From an AI assistant',
          text: 'They ask an assistant who to hire. You need content it can find, understand and recommend.',
        },
      ],
    },
    parts: {
      heading: { title: 'Four parts,', emphasis: 'one goal.' },
      support: 'More enquiries from the buyers you already reach. Take all four, or start with the part that matters most.',
      items: [
        {
          id: 'website-redesign',
          name: 'Website redesign',
          heading: { title: 'A site built around how', emphasis: 'buyers choose.' },
          text: 'Buyers rarely read a homepage from top to bottom. They look for the service they need, proof that you have done it before and an easy way to ask. We restructure the site around exactly that.',
          points: [
            {
              title: 'A page for every service',
              text: 'Each offering gets its own page with its own proof and call to action, instead of one long homepage.',
            },
            {
              title: 'Pages for each kind of buyer',
              text: 'Including partners, agencies and resellers if you sell through them, matching what you already promote on LinkedIn.',
            },
            {
              title: 'Proof-led content',
              text: 'Case studies with clear results, testimonials about the service you sell, and the same experience claims on every page.',
            },
            {
              title: 'Clear paths to enquire',
              text: 'Forms and calls to action matched to each type of buyer, so nobody has to hunt for the next step.',
            },
          ],
        },
        {
          id: 'seo',
          name: 'SEO (Search Engine Optimisation)',
          heading: { title: 'Found by buyers', emphasis: 'searching on Google.' },
          text: 'SEO puts your service pages in front of buyers who are already looking for what you do. We fix what stops search engines reading your site, then build pages around the searches your buyers make.',
          points: [
            {
              title: 'Technical fixes',
              text: 'Robots settings, page structure, internal linking, metadata and sitemaps, so every page can be found and indexed.',
            },
            {
              title: 'Keyword-led pages',
              text: 'Pages written for the searches your buyers make, so each service can rank on its own.',
            },
            {
              title: 'A content plan',
              text: 'Regular articles on the topics your buyers search for, building authority month by month.',
            },
          ],
        },
        {
          id: 'aeo',
          name: 'AEO (Answer Engine Optimisation)',
          heading: { title: 'Recommended when buyers', emphasis: 'ask AI.' },
          text: 'More buyers now ask AI assistants for recommendations, such as "suggest a partner for our next project". AEO makes you easy for these tools to find, understand and recommend.',
          points: [
            {
              title: 'Structured content',
              text: 'FAQs, schema markup and clear service definitions that AI tools can read and cite.',
            },
            {
              title: 'Evidence-backed claims',
              text: 'Specific case results, which AI answers prefer over general marketing language.',
            },
            {
              title: 'One consistent company profile',
              text: 'The same description on your website, LinkedIn, Clutch and directories, so AI tools describe you accurately.',
            },
          ],
        },
        {
          id: 'website-speed',
          name: 'Website speed and performance',
          heading: { title: 'Fast on', emphasis: 'every device.' },
          text: 'A slow page loses the buyer before they read a word, and search engines rank it lower. We make the site load fast on phones and desktops, and show you the difference.',
          points: [
            { title: 'Lighter pages', text: 'Image compression, caching and lighter page builds.' },
            { title: 'Mobile first', text: 'Mobile performance tuning and Core Web Vitals improvements.' },
            {
              title: 'Before-and-after scores',
              text: 'Speed scores before we start and after we finish, so the improvement can be measured.',
            },
          ],
          measured: ['Mobile speed score', 'Desktop speed score', 'Largest Contentful Paint', 'Interaction to Next Paint', 'Cumulative Layout Shift'],
        },
      ],
    },
    steps: {
      heading: { title: 'How it', emphasis: 'works.' },
      support: 'It starts with a review of your site, so the work goes where it makes the most difference.',
      items: [
        {
          title: 'Review',
          text: 'We go through your site the way buyers, search engines and AI assistants see it, and list what to fix first.',
        },
        {
          title: 'Plan',
          text: 'We agree the site structure, the pages to build, the searches to target and the content plan with you.',
        },
        {
          title: 'Build and fix',
          text: 'We redesign the pages, make the technical and speed fixes, add structured data and align your company profile.',
        },
        {
          title: 'Measure',
          text: 'You get before-and-after speed scores, and we track search positions, AI answers and enquiries.',
        },
      ],
    },
    deliverables: {
      title: 'What you get',
      items: [
        'A prioritised review of your website',
        'A page for every service, with its own proof',
        'Enquiry forms matched to each type of buyer',
        'Technical SEO fixes, metadata and sitemaps',
        'Keyword-led pages and a content plan',
        'FAQs and schema markup AI tools can cite',
        'One company profile across LinkedIn, Clutch and directories',
        'Before-and-after speed and Core Web Vitals scores',
      ],
    },
    together: {
      heading: { title: 'Your outreach gets the click. Your site', emphasis: 'wins the meeting.' },
      support:
        'The buyers we find for you visit your website before they reply. When the page they land on matches what you offered, shows proof and makes the next step obvious, more of those visits become conversations.',
      steps: [
        { title: 'We find the buyer', text: 'Account Map names the accounts to contact, and why now.' },
        { title: 'They visit your site', text: 'They land on the page for the service they need, with proof.' },
        { title: 'They get in touch', text: 'A clear next step, matched to who they are.' },
      ],
    },
    related: ['account-map', 'brand-social-presence'] as ServiceId[],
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
      heading: { title: 'How a custom project', emphasis: 'starts.' },
      items: [
        { title: 'A free call', text: 'Tell us your goal, audience and deadline.' },
        {
          title: 'A written scope',
          text: 'If we can help, you get a fixed price, delivery dates and milestones.',
        },
      ],
    },
    related: ['market-entry-program', 'executive-company-content'] as ServiceId[],
  },
} as const;

/** The services overview, and each service's own page beneath it. */
export const SERVICES_PATH = '/services/';
export const servicePath = (id: ServiceId) => `${SERVICES_PATH}${id}/`;

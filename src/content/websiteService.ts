/**
 * Website and search optimisation: the third service line. Its page (/services/website-and-search-optimisation/),
 * the Services card, the structured data and llms.txt all read from here.
 *
 * "What we often find" notes are typical problems, not any one client's site.
 */

export const websiteService = {
  name: 'Website and search optimisation',
  shortName: 'Website & search',
  /** One sentence for cards, structured data and llms.txt. */
  summary:
    'We make sure every buyer who arrives from outreach, LinkedIn, Google or an AI assistant finds a website that proves your expertise and makes it easy to get in touch.',
  pageTitle: 'Website, SEO and AEO for B2B services firms',
  pageDescription:
    'Website redesign, SEO, AEO (answer engine optimisation) and site speed for B2B services firms in the UK and India. Service pages that rank, content AI assistants can cite, and clear paths to enquire.',
};

/** Where buyers come from before they land on your site. */
export const arrivals = [
  { id: 'outreach', label: 'Outreach email', heading: 'From an outreach email', note: 'Clicks through to check you out' },
  { id: 'linkedin', label: 'LinkedIn', heading: 'From LinkedIn', note: 'Follows a post or a profile link' },
  { id: 'search', label: 'Google search', heading: 'From Google', note: 'Searches for what you offer' },
  { id: 'ai', label: 'AI assistant', heading: 'From an AI assistant', note: 'Asks for a recommendation' },
] as const;

export type PillarId = 'redesign' | 'seo' | 'aeo' | 'speed';

export interface Pillar {
  id: PillarId;
  name: string;
  /** Shown under the name: what the work is for. */
  promise: string;
  intro: string;
  points: { title: string; text: string }[];
  /** A typical problem we find when we start, written generally. */
  finding: string;
}

export const pillars: Pillar[] = [
  {
    id: 'redesign',
    name: 'Website redesign',
    promise: 'A site built around how buyers choose a partner.',
    intro:
      'Buyers rarely read a homepage top to bottom. They look for the service they need, proof you have done it before and an easy way to ask. We restructure the site around exactly that.',
    points: [
      {
        title: 'A page for every service',
        text: 'Each offering gets its own page with its own proof and call to action, instead of one long homepage.',
      },
      {
        title: 'A partner page, if you sell through others',
        text: 'For agencies, resellers and white-label partners, matching the offer you already promote on LinkedIn.',
      },
      {
        title: 'Proof-led content',
        text: 'Case studies with clear results, testimonials about the service you are selling, and the same experience claims on every page.',
      },
      {
        title: 'Clear paths to enquire',
        text: 'Forms and calls to action matched to each type of buyer, so nobody has to hunt for the next step.',
      },
    ],
    finding:
      'Every service links back to the same generic contact form, and half the testimonials praise work the company no longer leads with.',
  },
  {
    id: 'seo',
    name: 'SEO',
    promise: 'Found on Google by buyers searching for what you do.',
    intro:
      'Search Engine Optimisation puts your service pages in front of buyers who are already looking. We fix what stops search engines reading the site, then build pages around the searches your buyers make.',
    points: [
      {
        title: 'Technical fixes',
        text: 'Robots settings, page structure, internal linking, metadata and sitemaps, so every page can be found and indexed.',
      },
      {
        title: 'Keyword-led pages',
        text: 'Pages written for real buyer searches, such as "QA outsourcing India", "white-label testing partner" or "SaaS testing company".',
      },
      {
        title: 'A content plan',
        text: 'Regular articles on the topics your buyers search for, building authority month by month.',
      },
    ],
    finding:
      'The homepage tells search engines not to follow its links, and there are no service pages that could rank on their own.',
  },
  {
    id: 'aeo',
    name: 'AEO',
    promise: 'Recommended when buyers ask an AI assistant.',
    intro:
      'More buyers now ask ChatGPT, Gemini, Perplexity or Copilot questions like "suggest a QA partner for a SaaS company". Answer Engine Optimisation makes you easy for these tools to find, understand and recommend.',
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
        text: 'The same description across your website, LinkedIn, Clutch and directories, so AI tools describe you accurately.',
      },
    ],
    finding:
      'The website, LinkedIn page and directory listings each describe the company differently, so AI assistants either skip it or repeat an outdated summary.',
  },
  {
    id: 'speed',
    name: 'Speed and performance',
    promise: 'Fast on every device, measured before and after.',
    intro:
      'A slow page loses the buyer before they read a word, and search engines rank it lower. We make the site load fast on every device and show you the difference.',
    points: [
      {
        title: 'Lighter pages',
        text: 'Image compression, caching and lighter page builds.',
      },
      {
        title: 'Mobile first',
        text: 'Mobile performance tuning and Core Web Vitals improvements.',
      },
      {
        title: 'Measured results',
        text: 'Before-and-after speed scores, so the improvement can be checked, not just claimed.',
      },
    ],
    finding:
      'Full-size images and a heavy page builder make the site slow on phones, which is where most buyers open an outreach link.',
  },
];

/** How an engagement runs. */
export const steps = [
  {
    title: 'Review',
    text: 'We go through your site the way buyers, search engines and AI assistants see it, and give you a prioritised list of what to fix.',
  },
  {
    title: 'Plan',
    text: 'We agree the new site structure, the pages to build, the searches to target and the content plan with you.',
  },
  {
    title: 'Build and fix',
    text: 'We redesign the pages, make the technical and speed fixes, add structured data and align your company profile everywhere.',
  },
  {
    title: 'Measure',
    text: 'You get before-and-after speed scores, search positions, how AI assistants answer about you, and enquiries by channel.',
  },
];

/** What a client receives, as a checklist. */
export const deliverables = [
  'A prioritised review of your website',
  'A new site structure with a page per service',
  'Case study, testimonial and proof sections',
  'Enquiry forms matched to each type of buyer',
  'Technical SEO fixes, metadata and sitemaps',
  'Keyword-led service pages and a content plan',
  'FAQs and schema markup AI tools can cite',
  'A consistent profile on LinkedIn, Clutch and directories',
  'Before-and-after speed and Core Web Vitals scores',
];

/** Questions about this service, also published as FAQPage structured data on its page. */
export const websiteFaqs = [
  {
    q: 'Do you rebuild the whole website or improve the one we have?',
    a: 'Either. We start with a review and tell you which is the better route. Often the existing site can stay, with new service pages, technical fixes and speed work. When the structure itself is holding you back, we redesign it.',
  },
  {
    q: 'What is the difference between SEO and AEO?',
    a: 'SEO (Search Engine Optimisation) helps your pages rank when buyers search on Google. AEO (Answer Engine Optimisation) helps AI assistants such as ChatGPT, Gemini, Perplexity and Copilot find, understand and recommend you when a buyer asks them for a suggestion. Both need a technically sound site, but AEO leans more on structured content, specific evidence and a consistent company profile across the web.',
  },
  {
    q: 'How do you measure the results?',
    a: 'Before we change anything we record speed scores and Core Web Vitals, which pages are indexed, where you rank for your target searches and how AI assistants answer questions about your category. We measure the same things afterwards, along with enquiries by channel.',
  },
  {
    q: 'How soon will we see a difference?',
    a: 'Speed and technical fixes show as soon as they go live. Search rankings and AI answers build over the following months as new pages and articles are published and picked up.',
  },
  {
    q: 'Does it work alongside account intelligence and outreach?',
    a: 'Yes, and that is where it helps most. The buyers we find for you usually visit your website before they reply. A site with a page for the service they need, proof that you have done it and a clear way to get in touch turns more of those visits into conversations.',
  },
  {
    q: 'Can we use this service on its own?',
    a: 'Yes. Each part (redesign, SEO, AEO and speed) can be taken on its own or together, depending on what the review shows.',
  },
];

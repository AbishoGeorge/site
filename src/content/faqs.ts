import type { ServiceId } from './services';

export type Faq = {
  q: string;
  a: string;
  /** Shown in the five-question FAQ on the home page (spec section 8, home section 6). */
  home?: boolean;
  /**
   * Left out of the visible FAQ on /services/ (and its FAQPage data) because the service cards on that page already
   * say it. Still printed in llms.txt.
   */
  notOnServices?: boolean;
  /** Also shown on that service's own page (or pages), with FAQPage structured data there. */
  service?: ServiceId | ServiceId[];
};

/**
 * Every answer states deck facts only (deck/FACTS.md). The full list is published as FAQPage structured data on
 * the home page and can be shown in full on the services overview (#faq). The home page shows the five marked
 * `home`, in this order. The contact page picks some by their exact wording (content/contact.ts), so keep those
 * question texts stable.
 */
export const faqs: Faq[] = [
  {
    q: 'Which service should I start with?',
    a: "Need buyers now? Start with Account Map. Entering a new market? Start with Market Entry Program. Want buyers to know your name before you reach out? Add Brand & LinkedIn Content, starting with a one-month pilot. Want the buyers who visit your website to get in touch? Add Website & Search Optimisation. Not sure? Book a free 30-minute call and we'll help you decide where to start.",
    home: true,
  },
  {
    q: 'What happens if a signal is wrong or an email bounces?',
    service: 'account-map',
    a: 'We replace incorrect signals and bounced emails free of charge. Every signal links to a dated source, so you can check it yourself.',
    home: true,
  },
  {
    q: 'Can I get new accounts every month?',
    service: 'account-map',
    a: 'Yes. With the optional monthly refresh, you get 25 to 50 new accounts each month and a weekly update.',
    home: true,
  },
  {
    q: 'Who approves the posts?',
    service: 'brand-linkedin-content',
    a: 'You do. Nothing goes live without your approval, and each post includes one round of revisions.',
    home: true,
  },
  {
    q: "What if I need something that isn't listed?",
    service: 'custom-engagement',
    a: 'Ask for a Custom Engagement. For a launch in a new market, for example, we can combine market research, a target account list and LinkedIn posts.',
    home: true,
  },
  {
    q: 'What services does Databery™ offer?',
    notOnServices: true,
    a: "To find buyers: Account Map and Market Entry Program. To build your brand: Brand & LinkedIn Content (company page posts, executive posts, LinkedIn banners and profiles, and one look across your social channels) and Website & Search Optimisation (website redesign, SEO, AEO and site speed). To plan a custom project: Custom Engagement.",
  },
  {
    q: 'How does a project start?',
    service: ['custom-engagement', 'market-entry-program'],
    a: 'With a free 30-minute call: tell us your goal, audience and deadline. Within 3 working days, if we can help, we send a written scope with a fixed price, delivery dates and milestones.',
  },
  {
    q: 'How is an Account Map different from a lead database?',
    service: 'account-map',
    a: 'A lead database lists every company that matches a filter. An Account Map gives you 25 to 50 accounts with recent buying signals. We link each signal to a dated source, score each account for fit and timing, and give you 3 to 5 verified contacts per account with a suggested topic based on the signal.',
  },
  {
    q: 'Where do the signals come from?',
    service: 'account-map',
    a: 'Recent buying signals are events such as new funding or job openings. Each one links to a dated source, such as a company announcement or a careers page, and our researchers verify every signal, source and contact.',
  },
  {
    q: 'What does the Market Entry Program include?',
    service: 'market-entry-program',
    notOnServices: true,
    a: 'We assess demand and barriers to entry, compare 5 to 8 competitors on pricing and positioning, then recommend target segments, pricing strategies and sales channels. You also get 50 target accounts, each with a buying signal, key contacts and a reason to reach out.',
  },
  {
    q: 'How much of an executive’s time do executive posts take?',
    service: 'brand-linkedin-content',
    notOnServices: true,
    a: 'It starts with a 45 to 60-minute interview. After that, the executive reviews the posts written from it: each post includes one round of revisions and needs their approval before it is published.',
  },
  {
    q: 'What is included in Brand & LinkedIn Content?',
    service: 'brand-linkedin-content',
    a: 'Four parts, and you choose only what you need. LinkedIn posts for your company page: 12 to 16 a month, with a monthly performance report. Interview-led posts for your executives: 8 to 12 per executive each month. LinkedIn banners and profile refreshes for your company page and executives. A consistent look across your other social channels, from a one-page brand guide, with logo and brand identity design if you need it.',
  },
  {
    q: 'Do I have to commit for three months?',
    service: 'brand-linkedin-content',
    a: 'Not at first. Brand & LinkedIn Content starts with a one-month pilot, so you can judge the work before you commit. If it works for you, we continue on a three-month term, and you can add more parts as you grow.',
  },
  {
    q: 'What is included in Website & Search Optimisation?',
    service: 'website-search-optimisation',
    a: 'Four parts. Website redesign: a page for every service, proof-led content and clear paths to enquire. SEO: technical fixes, keyword-led pages and a content plan so buyers find you on Google. AEO: structured content, evidence-backed claims and one consistent company profile so AI assistants can find and recommend you. Speed: lighter, faster pages on every device, with before-and-after speed scores.',
  },
  {
    q: 'What is the difference between SEO and AEO?',
    service: 'website-search-optimisation',
    notOnServices: true,
    a: 'SEO (Search Engine Optimisation) helps your pages rank when buyers search on Google. AEO (Answer Engine Optimisation) helps AI assistants such as ChatGPT, Gemini, Perplexity and Copilot find, understand and recommend you when a buyer asks them for a suggestion. Both need a technically sound site; AEO leans more on structured content, specific evidence and a consistent company profile across the web.',
  },
  {
    q: 'Do you rebuild the whole website or improve the one we have?',
    service: 'website-search-optimisation',
    notOnServices: true,
    a: 'Either. We start with a review of your site and recommend the better route. Often the current site can stay, with new service pages, technical fixes and speed work. When the structure itself holds you back, we redesign it.',
  },
  {
    q: 'How do you measure the results?',
    service: 'website-search-optimisation',
    notOnServices: true,
    a: 'Before we change anything, we record your speed scores and Core Web Vitals on phones and desktops, which pages search engines index, where you rank for your target searches and how AI assistants answer questions about your field. We measure the same things afterwards, along with enquiries by channel.',
  },
  {
    q: 'Can I take only one part, such as SEO or speed?',
    service: 'website-search-optimisation',
    notOnServices: true,
    a: 'Yes. Website redesign, SEO, AEO and speed work together, but each can be taken on its own. The review shows which part will make the most difference first.',
  },
  {
    q: 'Do you guarantee replies, meetings or sales?',
    service: ['account-map', 'market-entry-program'],
    a: 'No. We replace incorrect signals and bounced emails free of charge, and every signal links to a dated source. Replies, meetings and sales depend on more than our research, so we do not promise them.',
  },
];

/** The five questions on the home page, in order. */
export const homeFaqs = faqs.filter((f) => f.home);

/** The questions shown on one service's own page. */
export const faqsForService = (id: ServiceId) =>
  faqs.filter((f) => (Array.isArray(f.service) ? f.service.includes(id) : f.service === id));

/** The questions shown on the services overview (#faq). */
export const servicesFaqs = faqs.filter((f) => !f.notOnServices);

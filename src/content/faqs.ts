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
    a: "Need buyers now? Start with Account Map. Entering a new market? Start with Market Entry Program. Want buyers to know your name before you reach out? Add Executive & Company Content or Brand & Social Presence. Not sure? Book a free 30-minute call and we'll help you decide where to start.",
    home: true,
  },
  {
    q: 'What happens if a signal is wrong or an email bounces?',
    a: 'We replace incorrect signals and bounced emails free of charge. Every signal links to a dated source, so you can check it yourself.',
    home: true,
  },
  {
    q: 'Can I get new accounts every month?',
    a: 'Yes. With the optional monthly refresh, you get 25 to 50 new accounts each month and a weekly update.',
    home: true,
  },
  {
    q: 'Who approves the posts?',
    a: 'You do. Each post includes one round of revisions and needs your approval. The minimum term for Executive & Company Content is three months.',
    home: true,
  },
  {
    q: "What if I need something that isn't listed?",
    a: 'Ask for a Custom Engagement. For a launch in a new market, for example, we can combine market research, a target account list and LinkedIn posts.',
    home: true,
  },
  {
    q: 'What services does Databery™ offer?',
    notOnServices: true,
    a: "To find buyers: Account Map and Market Entry Program. To build your brand: Executive & Company Content (LinkedIn posts in your executives' voice) and Brand & Social Presence (posts for your company's social pages). To plan a custom project: Custom Engagement.",
  },
  {
    q: 'How does a project start?',
    a: 'With a free 30-minute call: tell us your goal, audience and deadline. Within 3 working days, if we can help, we send a written scope with a fixed price, delivery dates and milestones.',
  },
  {
    q: 'How is an Account Map different from a lead database?',
    a: 'A lead database lists every company that matches a filter. An Account Map gives you 25 to 50 accounts with recent buying signals. We link each signal to a dated source, score each account for fit and timing, and give you 3 to 5 verified contacts per account with a suggested topic based on the signal.',
  },
  {
    q: 'Where do the signals come from?',
    a: 'Recent buying signals are events such as new funding or job openings. Each one links to a dated source, such as a company announcement or a careers page, and our researchers verify every signal, source and contact.',
  },
  {
    q: 'What does the Market Entry Program include?',
    notOnServices: true,
    a: 'We assess demand and barriers to entry, compare 5 to 8 competitors on pricing and positioning, then recommend target segments, pricing strategies and sales channels. You also get 50 target accounts, each with a buying signal, key contacts and a reason to reach out.',
  },
  {
    q: 'What is included in Brand & Social Presence?',
    a: 'We refresh your profile and cover image and create a one-page brand guide. Then, every month, we plan, write and publish 12 to 16 posts and send a performance report. Logo and brand identity design, community management and customer replies are optional.',
  },
  {
    q: 'Do you guarantee replies, meetings or sales?',
    a: 'No. We replace incorrect signals and bounced emails free of charge, and every signal links to a dated source. Replies, meetings and sales depend on more than our research, so we do not promise them.',
  },
];

/** The five questions on the home page, in order. */
export const homeFaqs = faqs.filter((f) => f.home);

/** The questions shown on the services overview (#faq). */
export const servicesFaqs = faqs.filter((f) => !f.notOnServices);

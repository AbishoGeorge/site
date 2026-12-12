/** The topics the home page FAQ can be filtered by. A question can sit under more than one. */
export const faqCategories = ['Services', 'Account intelligence', 'Brand & content', 'Working with us'] as const;
export type FaqCategory = (typeof faqCategories)[number];

export type Faq = { q: string; a: string; categories: readonly FaqCategory[] };

/** The FAQ, also published as FAQPage structured data on the homepage. The contact page shows some by their wording. */
export const faqs: Faq[] = [
  {
    q: 'What services does Databery offer?',
    a: 'Four focused services and a custom option. For intelligence: Account Map, which finds the accounts in a buying window now, and Market Entry Program, for entering a new region or segment. For brand: Executive & Company Content on LinkedIn, and Brand & Social Presence for Facebook and other pages. And Custom Engagement, when you need something built around a specific goal.',
    categories: ['Services', 'Brand & content'],
  },
  {
    q: 'Which service should I start with?',
    a: 'If you want to know which accounts to approach now, start with an Account Map. If you are planning a new region or segment, start with the Market Entry Program. If buyers need to recognise your name before they reply, add Executive & Company Content or Brand & Social Presence. Not sure? Book a call and we will tell you which one fits.',
    categories: ['Services', 'Brand & content'],
  },
  {
    q: "What if I need something that isn't listed?",
    a: "Book a free 30-minute call. We'll tell you whether it's within our expertise, and if it is, we'll send a written scope and a fixed quote within 3 working days.",
    categories: ['Services', 'Working with us'],
  },
  {
    q: 'How is an Account Map different from a lead database?',
    a: 'A database gives you every company that matches a filter. An Account Map gives you the 25 to 50 accounts showing buying signals right now, with the source and date for each signal, the people to contact and an outreach angle, so your team knows why to reach out and what to say.',
    categories: ['Account intelligence'],
  },
  {
    q: 'Which industries do you work with?',
    a: 'We work with B2B teams selling into cybersecurity, software, IT services, logistics, fintech, HR and staffing, healthcare, manufacturing and ERP testing. The signals we watch are tuned to each market, so a security vendor and an ERP testing company get very different lists.',
    categories: ['Account intelligence', 'Working with us'],
  },
  {
    q: 'Where do the signals come from?',
    a: 'Public sources only: job postings, funding and grant announcements, company news, regulatory filings, earnings calls, tenders and leadership changes. Every signal on an account links back to where it was found, with its date.',
    categories: ['Account intelligence'],
  },
  {
    q: 'How do you decide an account is ready to buy?',
    a: 'We start from the triggers that came before your past wins. Accounts are scored on how well they fit your ideal customer and on how many independent signals point to a buying window, and how recent they are.',
    categories: ['Account intelligence'],
  },
  {
    q: 'What happens if a signal is wrong or an email bounces?',
    a: "We replace it free. Every signal is checked against its original source and dated before it's sent, and every contact is verified before delivery. If a signal can't be shown, it isn't sent.",
    categories: ['Account intelligence', 'Working with us'],
  },
  {
    q: 'How do accounts reach my team?',
    a: 'In your CRM, in your inbox, or as a shared sheet. Each account comes with its evidence, a short "why now" note, the people to contact and an outreach angle based on the signal.',
    categories: ['Account intelligence', 'Working with us'],
  },
  {
    q: 'How often are accounts refreshed?',
    a: 'With the optional monthly refresh, you receive 25 to 50 new in-window accounts every month and a weekly digest of which accounts moved.',
    categories: ['Account intelligence'],
  },
  {
    q: 'Do you guarantee replies, meetings or sales?',
    a: 'No. We stand behind the quality of what we deliver: every signal has a dated source, and wrong signals and bounced emails are replaced free. Replies, meetings and sales also depend on things outside our work, so we do not promise them.',
    categories: ['Working with us'],
  },
  {
    q: 'Who approves the content you write for us?',
    a: 'You do. Every LinkedIn post is approved by you before it is published, with one round of revisions per post. Executive content runs for a minimum of three months, and we work with about four executive clients at a time to protect the quality of each voice.',
    categories: ['Brand & content', 'Working with us'],
  },
];

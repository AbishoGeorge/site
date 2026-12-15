import type { Post } from '../blog';
import { sources } from '../sources';

const post: Post = {
  slug: 'choosing-an-account-intelligence-provider',
  title: 'What to look for in an account intelligence provider',
  seoTitle: 'Choosing an account intelligence provider',
  excerpt:
    'A neutral checklist for buyers: sources and dates, recency, contact verification, scoring, coverage, refreshes, CRM fit and data protection.',
  category: 'Account intelligence',
  date: '2026-12-13',
  updated: '2026-12-15',
  author: 'The Databery™ team',
  service: 'account-map',
  sources: [sources.dpdp],
  tldr: [
    'Every signal should come with a source and a date you can check yourself.',
    'Ask how contacts are verified, what happens on bounces and how scores are worked out.',
    'Check coverage of your market, refresh rhythm, CRM fit and data protection, and ask for a sample.',
  ],
  related: [
    'signal-based-selling-vs-intent-data',
    'what-makes-a-buying-signal-worth-acting-on',
    'how-many-accounts-small-outbound-team',
  ],
  sections: [
    {
      paragraphs: [
        'A good account intelligence provider shows you which companies have a reason to buy now, and proves it. Every signal has a source and a date, contacts are verified, and the scoring is explained. Before you buy, check how it handles recency, bounces, coverage of your market, refreshes and data protection, and ask for a sample.',
      ],
    },
    {
      heading: 'What is account intelligence, and how is it different from a lead database?',
      paragraphs: [
        '[Account intelligence](/glossary/#account-intelligence) is research on specific companies that tells you whether they fit your target profile, what is changing there, and who to contact. A [lead database](/glossary/#lead-database) is a large, searchable set of company and contact records that you filter yourself. Both have a place, but they answer different questions.',
        'A lead database answers “who matches my filters?”. Account intelligence tries to answer “who has a reason to buy now, and how do we know?”. The first gives you volume and leaves the judgement to your team. The second gives you a shorter list with the evidence attached. Some providers also sell [intent data](/glossary/#intent-data), signals inferred from online research behaviour, which is a different thing again. Our article on [signal-based selling versus intent data](/blog/signal-based-selling-vs-intent-data/) explains the difference.',
      ],
    },
    {
      heading: 'Does every signal come with a source and a date?',
      paragraphs: [
        'This is the first test, and the simplest. A [buying signal](/glossary/#buying-signal) is a public event that suggests a company’s priorities, budget or team are changing, such as a new leader, a funding round or a wave of job openings. Each one should link to a [dated source](/glossary/#dated-source): the page, post, filing or report where it appeared, with its date. If you cannot click through and check it, you cannot use it in a conversation with a buyer.',
        'Then ask how recency is handled. Signals age quickly, and a hiring push from last year says little about this quarter. Useful questions:',
      ],
      list: [
        'How old can a signal be before it is dropped or marked as stale?',
        'Is the date shown the date of the event, or the date the provider found it?',
        'Are accounts with several recent signals ranked above those with one old one?',
      ],
    },
    {
      heading: 'How are contacts verified, and what happens when an email bounces?',
      paragraphs: [
        'A [verified contact](/glossary/#verified-contact) is a person whose role and contact details have been checked as current. Ask what “verified” means to the provider: checked by a person, by software, or both, and how recently. Job changes are frequent, and a contact list from last year can be badly out of date.',
        'Ask plainly what happens when an email bounces or a signal turns out to be wrong. Is the record replaced? Is there a charge? Is there a time limit for reporting it? A provider that stands behind its data will have a clear answer.',
      ],
    },
    {
      heading: 'Can you see how accounts are scored?',
      paragraphs: [
        'Many providers rank accounts. The question is whether you can see why. A common approach is to score [fit and timing](/glossary/#fit-and-timing) separately. Fit is how well a company matches your [ideal customer profile](/glossary/#icp), the description of the companies most likely to buy from you. Timing is how recent its signals are.',
        'Ask for the inputs behind each score. If a provider cannot tell you why one account ranks above another, your team will not trust the ranking, and they will be right not to. A score you can explain to a sales manager in two sentences is worth more than a precise-looking number no one understands.',
      ],
    },
    {
      heading: 'Does the provider cover your market, and how often is the list refreshed?',
      paragraphs: [
        'Coverage is not just a country on a map. If you sell in India, check whether the provider tracks Indian sources: company websites, Indian business news, regulatory filings, regional job boards and LinkedIn activity from Indian companies. Ask for examples in your own sectors and city tiers, not a global average.',
        'Niche signals matter too. Illustrative example: an SAP testing firm needs to know which companies are starting a move to S/4HANA, which a general-purpose list may not track. Our [ERP testing use case](/use-cases/erp-testing/) shows what that kind of specific signal looks like in a fictional scenario.',
        'Finally, ask how the list is refreshed. Is it a one-off file, or are new accounts and updated signals added on a set rhythm? A list that is accurate on delivery day loses value every week after.',
      ],
    },
    {
      heading: 'Will it fit your CRM and your team size?',
      paragraphs: [
        'Data that never reaches your CRM rarely gets used. Ask what format the delivery comes in, whether fields map cleanly to your accounts and contacts, and whether sources and dates travel with each record so reps can see them where they work.',
        'Size matters as much as format. A small team with two or three reps cannot work thousands of accounts properly. A shorter list, delivered regularly, may suit them better than a large database they will only skim. Our article on [how many accounts a small outbound team needs](/blog/how-many-accounts-small-outbound-team/) works through this from capacity.',
      ],
    },
    {
      heading: 'Can you see a sample, and how is personal data handled?',
      paragraphs: [
        'Ask for a sample before you buy, ideally built for your own target profile rather than a generic demo. Then check it: click every source, look at the dates, and test a handful of contacts against what you can find yourself.',
        'Data protection deserves its own questions. India’s Digital Personal Data Protection Act, 2023 sets rules for how personal data is processed. Ask the provider how it collects contact data, how it handles requests from individuals to correct or remove their data, and how it protects any information you share. Take your own legal advice on your obligations as the user of the data.',
      ],
    },
    {
      heading: 'A short checklist to take into provider calls',
      paragraphs: [
        'Whichever provider you speak to, the questions in the list below cover the essentials. Hold every provider to the same standard, including us.',
        'For transparency, here is how our own [Account Map](/services/account-map/) answers them. It covers India only. Each delivery has 25 to 50 accounts with recent buying signals, each linked to a dated source and scored for fit and timing, with 3 to 5 verified contacts per account. Researchers verify every signal, source and contact, and incorrect signals and bounced emails are replaced free of charge. An optional monthly refresh adds 25 to 50 new accounts each month and a weekly update. You can read [how Account Map research works](/how-it-works/#account-map) in full.',
      ],
      list: [
        'Does every signal link to a source with a date?',
        'How is recency handled, and when is a signal dropped?',
        'How are contacts verified, and what happens on bounces or wrong signals?',
        'Can you see why each account is scored the way it is?',
        'Does the provider cover your market and sectors in depth?',
        'How often is the list refreshed?',
        'Will it fit your CRM and your team’s capacity?',
        'Can you review a sample built for your target profile?',
        'How is personal data collected and protected?',
      ],
    },
  ],
};

export default post;

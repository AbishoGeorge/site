import type { Post } from '../blog';
import { sources } from '../sources';

const post: Post = {
  slug: 'signal-based-selling-vs-intent-data',
  title: 'Signal-based selling vs intent data: what’s the difference?',
  seoTitle: 'Signal-based selling vs intent data',
  excerpt:
    'Intent data infers interest from online research. Signal-based selling acts on public, dated events. Here is how they differ and when to use each.',
  category: 'Account intelligence',
  date: '2026-12-13',
  updated: '2026-12-15',
  author: 'The Databery™ team',
  service: 'account-map',
  sources: [sources.bse, sources.nse, sources.gem],
  tldr: [
    'Intent data estimates which companies are researching a topic, based on aggregated online behaviour.',
    'Signal-based selling acts on observable public events, each with a source you can open and date.',
    'Intent data can hint at interest earlier; signals give you a verifiable reason to reach out. Many teams use both.',
  ],
  related: ['what-are-buying-signals', 'what-makes-a-buying-signal-worth-acting-on', 'b2b-trigger-events'],
  sections: [
    {
      paragraphs: [
        'Intent data estimates which companies are researching a topic online, based on aggregated browsing and content consumption. Signal-based selling acts on observable public events, such as a new leader or an acquisition, each with a dated source. Intent data suggests interest. A signal shows that something has changed. Many teams use both.',
      ],
    },
    {
      heading: 'What is intent data?',
      paragraphs: [
        '[Intent data](/glossary/#intent-data) is information about online research behaviour that suggests a company may be interested in a topic or product. It usually comes in two forms.',
      ],
      list: [
        'First-party intent: activity on your own channels, such as visits to your pricing page or downloads of your guides.',
        'Third-party intent: activity across other websites, usually collected by data vendors from networks of publishers and content sites, then matched to companies.',
      ],
    },
    {
      heading: 'How does third-party intent data work?',
      paragraphs: [
        'Third-party intent data is usually sold as a score or a list of “surging” topics per company. A vendor observes reading activity across many sites, matches it to companies, and reports when a company is reading about a topic more than usual. Sales and marketing teams then use those surges to decide which accounts to prioritise or target with advertising.',
        'The result is an estimate. It is built from patterns rather than from a single fact you can open and read.',
      ],
    },
    {
      heading: 'What is signal-based selling?',
      paragraphs: [
        '[Signal-based selling](/glossary/#signal-based-selling) means choosing which accounts to contact, and what to say, based on observable public events. Each event is a [buying signal](/glossary/#buying-signal): a new CFO, a hiring push in the finance team, an acquisition, a new warehouse, a public tender or a regulator notice. For a fuller introduction, see our guide to [what buying signals are](/blog/what-are-buying-signals/).',
        'The defining feature is the [dated source](/glossary/#dated-source). Every signal links to something anyone can check, such as a company announcement, a careers page, an annual report, a BSE or NSE filing or a listing on the GeM portal. You know what happened, where it was published and when.',
      ],
    },
    {
      heading: 'How do intent data and buying signals compare side by side?',
      paragraphs: [
        'The simplest way to see the difference is to compare what each one tells you about the same account.',
      ],
      list: [
        'What it measures: intent data measures research activity on a topic; a signal records an event that happened at the company.',
        'Where it comes from: intent data comes from browsing observed across websites; a signal comes from a public source such as an announcement, a filing or a job post.',
        'How you check it: intent data is usually taken on trust from the provider; a signal can be checked by opening its source and reading the date.',
        'What it gives a salesperson: intent data suggests which accounts to look at; a signal also suggests what to talk about.',
      ],
    },
    {
      heading: 'What are the strengths and limits of intent data?',
      paragraphs: [
        'Intent data has real strengths. It can pick up interest before a company announces anything, because research often comes before a public decision. It can cover many companies at once. And it can point to the topic a company seems to care about.',
        'It also has limits worth understanding before you rely on it:',
      ],
      list: [
        'It is inferred. A topic surge suggests interest; it does not show who is researching or why.',
        'It is hard to verify. You usually cannot open the underlying activity and check it yourself.',
        'It is usually account-level. It rarely tells you which person to contact.',
        'Coverage varies. It depends on how much of a market’s browsing a provider can observe, which differs by region, sector and company size.',
        'It is hard to mention. Telling a prospect you noticed their browsing can feel intrusive, so it rarely gives you an opening line.',
      ],
    },
    {
      heading: 'What are the strengths and limits of signal-based selling?',
      paragraphs: [
        'Signal-based selling is transparent. Every signal can be shown to a salesperson, a manager or the prospect. It gives you a natural reason to get in touch, because the event is public and relevant. And it works in any market where companies publish news, hire openly and file reports.',
        'It has limits too:',
      ],
      list: [
        'It only sees what is made public. Some buying decisions happen quietly and never show up as an event.',
        'It can lag. An announcement sometimes comes after the planning has started.',
        'It takes research. Signals need to be found, checked against the source and matched to your target profile.',
        'Not every signal leads to a purchase. A signal is a reason to believe a company may be open to a conversation, nothing more.',
      ],
    },
    {
      heading: 'When do teams use both?',
      paragraphs: [
        'The two approaches answer different questions. Intent data asks, “Who seems to be researching this?” Signal-based selling asks, “What has changed at this company, and can I prove it?” Used together, each covers a gap in the other.',
        'A common pattern is to use intent data as an early hint, then look for a public signal that confirms it before reaching out. An account that shows both research activity and a recent, relevant event deserves priority. Teams that sell into markets where intent coverage is thin, or that want every outreach to rest on a fact they can mention, often lean on signals alone.',
        'Whichever you use, judge the result the same way: is it relevant to what you sell, is it recent and can you check it? We cover those tests in [what makes a buying signal worth acting on](/blog/what-makes-a-buying-signal-worth-acting-on/).',
      ],
    },
    {
      heading: 'How do you choose for your team?',
      paragraphs: [
        'Start with what you need the data to do. If you run large advertising programmes and want to spot early research across many accounts, intent data may fit. If you have a small outbound team that needs a short list of accounts and a credible reason to contact each one, signals are usually the more practical starting point.',
        'Here is an illustrative example. A finance software company in Mumbai sells to mid-sized businesses outgrowing spreadsheets. It watches for a new CFO, finance job openings and a recent acquisition, because each one tends to stretch existing finance processes. Our [B2B software use case for finance teams outgrowing spreadsheets](/use-cases/b2b-software/) describes a similar approach.',
        'Databery works on the signal side. Its [Account Map](/services/account-map/) delivers 25 to 50 accounts with recent buying signals, each linked to a dated source and scored for [fit and timing](/glossary/#fit-and-timing), with 3 to 5 verified contacts per account and a suggested topic based on the signal. You can see each step on [how Databery builds an account list](/how-it-works/#account-map).',
      ],
    },
  ],
};

export default post;

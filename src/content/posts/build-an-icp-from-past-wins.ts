import type { Post } from '../blog';
import { sources } from '../sources';

const post: Post = {
  slug: 'build-an-icp-from-past-wins',
  title: 'How to build an ICP from your past wins',
  excerpt:
    'A practical, step-by-step method for turning your closed-won deals into a written ideal customer profile and a list of trigger events to watch.',
  category: 'Account intelligence',
  date: '2026-12-13',
  updated: '2026-12-15',
  author: 'The Databery™ team',
  service: 'account-map',
  sources: [sources.bse, sources.nse],
  tldr: [
    'Build your ICP from evidence: the deals you actually won, not the customers you wish you had.',
    'For each win, record the company, the event that came before the deal and the people who made it happen.',
    'Finish with a one-page written profile, a list of disqualifiers and a list of trigger events to watch.',
  ],
  related: ['b2b-trigger-events', 'what-are-buying-signals', 'questions-to-answer-before-entering-a-new-market'],
  sections: [
    {
      paragraphs: [
        'To build an ICP from past wins, pull your closed-won deals and look for what the best ones share: sector, size, location and systems. Note the event that came before each deal and who signed and championed it. Add clear disqualifiers. Then write it down as a short profile with a list of trigger events to watch.',
      ],
    },
    {
      heading: 'What is an ICP, and why build it from past wins?',
      paragraphs: [
        'An [ideal customer profile (ICP)](/glossary/#icp) is a written description of the companies you serve best: the ones that buy, stay and get real value from what you sell. It describes companies, not individual people.',
        'Many ICPs are written from opinion. A founder’s favourite logo, a sector that sounds attractive or a competitor’s customer list. Past wins are better evidence. They show who actually bought from you, why and how. An ICP built from them is easier to defend, easier to share with a new salesperson and easier to test.',
      ],
    },
    {
      heading: 'Step 1: Pull your closed-won deals',
      paragraphs: [
        'Export your closed-won deals from your CRM, covering a long enough period to see patterns, often the last two or three years. If your CRM is patchy, ask your salespeople and finance team to fill the gaps. Add a few closed-lost deals and customers who left, for contrast.',
        'For each deal, record:',
      ],
      list: [
        'Company name, sector and sub-sector',
        'Size, by employees and, where known, revenue',
        'Headquarters and the locations you serve',
        'Ownership: listed, private, family-owned or the Indian arm of a foreign group',
        'Key systems they use, where relevant to your product',
        'Deal value, time to close and whether the customer renewed or expanded',
      ],
    },
    {
      heading: 'Step 2: Look for shared firmographics',
      paragraphs: [
        'Firmographics are the basic facts about a company: sector, size, location, ownership and growth stage. Sort your wins by these and look for clusters. You may find that most of your best deals sit in two or three sectors, within a size band, in a handful of cities.',
        'Do not weight every win equally. Mark your best customers: the ones that closed without long delays, renewed, expanded and were profitable to serve. A deal that took a year, needed heavy discounting and churned is a win on paper but a poor model for your ICP. The profile should describe the best customers, not the average one.',
      ],
    },
    {
      heading: 'Step 3: Find the event that came before each deal',
      paragraphs: [
        'This is the step most teams skip, and often the most useful. For each won deal, ask what changed at the company in the months before it bought. Ask the salesperson who closed it, then check public sources with a date: company announcements, careers pages, annual reports, BSE and NSE filings and press coverage.',
        'You are looking for the [trigger event](/glossary/#trigger-event), the specific change that gave the company a reason to act. Common answers include a new leader, a hiring push, an acquisition, a new site or a system migration. Write down the event and the [dated source](/glossary/#dated-source) for each deal. If the same two or three events keep appearing, you have found the signals to watch. Our list of [12 B2B trigger events and where to find them](/blog/b2b-trigger-events/) can help you name them.',
      ],
    },
    {
      heading: 'Step 4: Record who signed and who championed',
      paragraphs: [
        'Companies do not buy. People do. For each deal, note the job titles of the people involved:',
      ],
      list: [
        'The [decision-maker](/glossary/#decision-maker): the person who signed or gave final approval.',
        'The [budget owner](/glossary/#budget-owner): the person whose budget paid for it, if different.',
        'The [champion](/glossary/#champion): the person inside the company who pushed for the purchase and helped it through.',
        'Anyone who slowed or blocked the deal, such as IT, procurement or legal.',
      ],
    },
    {
      heading: 'Step 5: Write down your disqualifiers',
      paragraphs: [
        'An ICP is as much about who to avoid as who to chase. Look at your lost deals, slow deals and customers who left. What did they have in common? Typical disqualifiers include a company too small to afford you, a sector with rules you cannot meet, a system you do not integrate with or a buying process, such as public tenders, that you are not set up for.',
        'Write each disqualifier as a plain rule, for example “fewer than 50 employees” or “no in-house IT team”. Clear rules save hours of research on accounts that will never buy.',
      ],
    },
    {
      heading: 'Step 6: Turn it into a written profile and a watchlist',
      paragraphs: [
        'Bring everything together on one page. A useful ICP document has four parts:',
      ],
      list: [
        'Firmographics: sectors, size band, locations and ownership types.',
        'People: the titles of the usual decision-maker, budget owner and champion.',
        'Trigger events to watch: the two to five events that most often came before your best deals, and where each one shows up.',
        'Disqualifiers: the rules that rule an account out.',
      ],
    },
    {
      heading: 'How do you keep your ICP current and put it to work?',
      paragraphs: [
        'Keep the document short enough that a new salesperson can read it in a few minutes and use it the same day. Share it with marketing, sales and leadership so everyone is working from the same definition of a good account.',
        'Then treat it as a working draft. Review it every few months against your newest wins and losses. If deals start coming from a sector you did not expect, or a trigger event stops leading anywhere, update the profile. An ICP that matches last year’s customers can quietly steer your team towards the wrong accounts.',
        'Here is an illustrative example. A logistics software company in Pune reviews its wins and finds that its best customers are mid-sized distributors in western and southern India, and that most deals followed the opening of a new warehouse. Its ICP now names that sector, size band and region, and its watchlist starts with new warehouse announcements. Our [logistics use case for distributors adding warehouses](/use-cases/logistics/) follows a similar path.',
        'With a written ICP, finding accounts becomes a search for companies that fit the profile and show one of your trigger events recently. Databery’s [Account Map](/services/account-map/) starts from exactly this kind of target profile and delivers 25 to 50 accounts with recent buying signals, each linked to a dated source, scored for [fit and timing](/glossary/#fit-and-timing) and paired with 3 to 5 verified contacts. See each step on [how Databery builds an account list](/how-it-works/#account-map).',
        'If you are entering a new market where you have no past wins yet, the [Market Entry Program](/services/market-entry-program/) assesses demand and barriers to entry, compares 5 to 8 competitors and recommends target segments, giving you a starting profile to test.',
      ],
    },
  ],
};

export default post;

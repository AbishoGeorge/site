import type { Post } from '../blog';

const post: Post = {
  slug: 'how-many-accounts-small-outbound-team',
  title: 'How many accounts does a small outbound team actually need?',
  seoTitle: 'How many accounts does a small team need?',
  excerpt:
    'Work it out from capacity, not benchmarks: hours, touches and follow-ups. The answer is often far smaller than the list you planned to buy.',
  category: 'Account intelligence',
  date: '2026-12-13',
  updated: '2026-12-13',
  author: 'The Databery™ team',
  service: 'account-map',
  tldr: [
    'Your account number should come from your team’s hours, not from a benchmark.',
    'Count the work per account: research, contacts, touches and follow-ups.',
    'A short list worked well while its signals are recent can beat a long list worked badly.',
  ],
  related: ['build-an-icp-from-past-wins', 'first-message-from-a-buying-signal', 'choosing-an-account-intelligence-provider'],
  sections: [
    {
      paragraphs: [
        'A small outbound team needs only as many accounts as it can research, contact and follow up properly while their signals are still recent. Work the number out from capacity: the hours your team has, the touches each account needs and the length of your sequence. The answer is often smaller than the list you were planning to buy.',
      ],
    },
    {
      heading: 'Why start from capacity instead of benchmarks?',
      paragraphs: [
        'Benchmarks borrowed from other companies tell you little about your own team. They hide differences in product, deal size, market and how much time your reps actually spend on outbound. A founder who sells alongside running the business has very different hours from a full-time sales development rep.',
        'Capacity is something you can measure. Count the hours, estimate the work per account and divide. The result is a number your team can defend and adjust, rather than a target nobody believes.',
      ],
    },
    {
      heading: 'What does working an account properly involve?',
      paragraphs: [
        'Outbound is “working” an account only if each step is done with care. For one account, that usually means:',
      ],
      list: [
        'Research: reading the [buying signal](/glossary/#buying-signal), meaning the public event that suggests the company may need you, checking its source and understanding the company’s context.',
        'Choosing contacts: picking two or three people whose work the signal affects, ideally each a [verified contact](/glossary/#verified-contact) whose role and details have been checked as current.',
        'Writing the first message: specific to the signal, not a template with a name swapped in.',
        'Follow-ups: a sequence of further touches over a few weeks, each adding something new.',
        'Handling replies and logging notes in your CRM so nothing is lost.',
      ],
    },
    {
      heading: 'A worked example: how many accounts can one rep handle?',
      paragraphs: [
        'Illustrative example: assume one rep at a B2B software company in Bengaluru can give outbound 10 hours a week. The rest goes on calls, demos and internal work. Assume 2 of those 10 hours go on replies, CRM notes and admin, leaving 8 hours, or 480 minutes, a week for new outbound work. These numbers are assumptions for the example, not industry benchmarks. Replace them with your own.',
        'Now assume the work per account looks like this:',
      ],
      list: [
        'Assumed research per account: 30 minutes to read the signal, check the source and choose contacts.',
        'Assumed contacts per account: 3.',
        'Assumed sequence: 4 touches per contact over 3 weeks, a first message and 3 follow-ups.',
        'Assumed time per touch, once the research is done: 5 minutes.',
        'That gives 3 contacts × 4 touches × 5 minutes = 60 minutes of outreach, plus 30 minutes of research: about 90 minutes per account across the sequence.',
        'At 480 minutes a week, that is about 5 new accounts a week, or roughly 20 a month, with around 15 accounts in an active sequence at any one time.',
      ],
    },
    {
      heading: 'What changes the number for your team?',
      paragraphs: [
        'Every assumption above moves the result. Change any of them and redo the sum.',
      ],
      list: [
        'A complex product or a large buying group needs more research and more contacts per account, which lowers the number.',
        'A longer sequence, or adding phone calls and LinkedIn touches, raises the time per account.',
        'A tighter [ideal customer profile](/glossary/#icp), the description of the companies most likely to buy from you, can cut research time because accounts are more alike. Our guide on [building an ICP from past wins](/blog/build-an-icp-from-past-wins/) shows how to sharpen one.',
        'Busy periods with live deals or events reduce the hours available for outbound.',
        'Each additional rep adds capacity, but only if they have their own hours ring-fenced for outbound.',
      ],
    },
    {
      heading: 'Why can fewer, well-timed accounts beat a big list?',
      paragraphs: [
        'A large list feels safer, but it works against a small team in a few ways.',
      ],
      list: [
        'Signals age. A funding round or a new leader is most relevant soon after it happens. Accounts that sit untouched for weeks lose the reason you picked them.',
        'Quality drops under volume. When a rep has too many accounts, research gets skipped and messages drift back towards templates.',
        'Follow-ups get dropped. A sequence only works if every touch happens. Overloaded reps tend to send first messages and abandon the rest.',
        'Bad data costs more at scale. Unverified contacts on a long list mean more bounces, which can hurt how your emails are delivered.',
      ],
    },
    {
      heading: 'How does this fit a named account list and a refresh rhythm?',
      paragraphs: [
        'A [named account list](/glossary/#named-account-list) is a fixed set of specific companies a team commits to working. For a small team, the useful question is not how long that list is, but how many accounts on it are worth working this month. Scoring on [fit and timing](/glossary/#fit-and-timing) helps: fit is how well an account matches your target profile, timing is how recent its signals are.',
        'Because signals age, a small list works best when it is topped up regularly rather than bought once. Illustrative example: an industrial equipment supplier tracks packaging plants adding production lines, as in our fictional [industrial use case](/use-cases/industrial/). New announcements appear each month, so a fresh batch of accounts keeps the list timely.',
      ],
    },
    {
      heading: 'How do you work out your own number, and where does Account Map fit?',
      paragraphs: [
        'To find your own number, write down the weekly outbound hours for each rep, subtract time for replies and admin, estimate minutes per account across your sequence, and divide. Then check the result against how many accounts have a recent, relevant signal.',
        'Databery’s [Account Map](/services/account-map/) delivers 25 to 50 accounts with recent buying signals, each linked to a dated source and scored for fit and timing, with 3 to 5 verified contacts per account and a suggested topic. Under the assumptions in the worked example above, 25 to 50 accounts is roughly one to two and a half months of work for one rep, or about a month for two. Your own numbers will differ. An optional monthly refresh adds 25 to 50 new accounts each month and a weekly update. You can see [how Account Map research works](/how-it-works/#account-map), and our article on [writing a first message from a buying signal](/blog/first-message-from-a-buying-signal/) covers what to send once you have your list.',
      ],
    },
  ],
};

export default post;

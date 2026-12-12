import { brand } from '../brand';

/** The careers page at /careers/: who works at Databery, how we work, and the one open role. */
export const CAREERS_PATH = '/careers/';

/** The statement that introduces the team. Words wrapped in *asterisks* get the brand gradient. */
export const teamStatement =
  'We are a small team of *passionate* people who are *very* *good* at what they do. Researchers, writers, analysts, strategists and designers who care about getting it right, and who treat every client’s goal as their *own.*';

/** The crafts on the team, for the moving strip under the page header. */
export const disciplines = [
  'Research',
  'Data',
  'Writing',
  'Brand strategy',
  'Design',
  'Content',
  'Client partnership',
  'Market analysis',
];

/** The kinds of people on the team. `tag` is the short craft name shown on each card. */
export const people = [
  {
    tag: 'Research',
    title: 'Researchers who check the source',
    text: 'They are not satisfied with a headline. They follow every signal back to where it started, date it, and leave it out if it cannot be shown.',
  },
  {
    tag: 'Writing',
    title: 'Writers who find the voice',
    text: 'They listen first. They turn an executive’s experience into posts that sound like that person, and that a buyer would stop to read.',
  },
  {
    tag: 'Analysis',
    title: 'Analysts who see the pattern',
    text: 'They look across hundreds of accounts and spot what came before a win. Then they turn it into something a sales team can use on Monday.',
  },
  {
    tag: 'Strategy',
    title: 'Strategists who think like the buyer',
    text: 'They ask what the client’s customer is worried about this quarter, and build the work around that answer.',
  },
  {
    tag: 'Design',
    title: 'Designers who make it clear',
    text: 'They make research easy to act on and brands look like they mean it, with nothing on the page that does not need to be there.',
  },
  {
    tag: 'Ownership',
    title: 'People who own the outcome',
    text: 'Whatever the title, they treat the client’s goal as their own and finish what they start.',
  },
];

/** How we work, in a few principles. */
export const principles = [
  { title: 'Evidence over opinion', text: 'If we say it, we can show where it came from.' },
  { title: 'Craft in the details', text: 'A dated source, a sharper sentence, a cleaner chart. Small things add up to trust.' },
  { title: 'Clients come first', text: 'We measure our work by what it changes for the people who hired us.' },
  { title: 'Always learning', text: 'Markets move every week. So do we, and we share what we learn with each other.' },
];

/** What happens after someone applies. Kept simple and honest: no promised timelines or tasks. */
export const hiringSteps = [
  {
    title: 'Write to us',
    text: 'Send your CV or LinkedIn profile, a few examples of your work, and a few lines on the value you would add.',
  },
  {
    title: 'We read every application',
    text: 'A person on our team reads what you send and looks at the work you are proud of.',
  },
  {
    title: 'A conversation',
    text: 'If there is a fit, we set up a conversation to get to know each other and talk about the work.',
  },
  {
    title: 'Decision',
    text: 'We tell you where things stand. If it is a yes, we agree together on how you start.',
  },
];

/** The one open role. */
export const openRole = {
  id: 'creative-passionate-minds',
  title: 'Creative & Passionate Minds',
  kind: 'Open application',
  location: 'Remote, worldwide',
  type: 'Full-time or freelance',
  summary:
    'We are always looking for creative, passionate people who are very good at what they do and want to add real value to our company and to our clients. If that sounds like you, we would like to hear from you, whatever your title.',
  about: [
    'We help B2B teams find the right buyers and earn their attention. We research the accounts and markets worth a client’s time, and build the LinkedIn and social presence that makes buyers recognise their name.',
    'This is not a role with a fixed job description. It is an invitation. Tell us what you are best at and how it would make our work, or our clients’ results, better.',
  ],
  mightDo: [
    'Research companies, markets and buying signals, and turn them into clear, sourced insight',
    'Write content that sounds like a real person and speaks to what buyers actually care about',
    'Design brand assets, pages and reports that look professional and are easy to act on',
    'Shape strategy for clients entering new markets or reaching new buyers',
    'Bring an idea we have not thought of yet, and make it happen',
  ],
  lookFor: [
    'You are very good at something, and you can show it',
    'You care about the details, and about getting it right',
    'You are curious about how businesses buy, sell and grow',
    'You take ownership and finish what you start',
    'You write clearly and work well with people',
  ],
  offer: [
    'Work that reaches real clients and changes their results',
    'Ownership from day one, with room to shape what you do',
    'Flexible, remote work with a small team that trusts each other',
    'Colleagues who are very good at what they do, and happy to share it',
  ],
  apply: [
    'Your CV or LinkedIn profile',
    'A portfolio or examples of work you are proud of',
    `A few lines on the value you would add to ${brand.tm} and to our clients`,
  ],
  /** When the role was posted, for the JobPosting structured data. */
  posted: '2026-12-12',
};

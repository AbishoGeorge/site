/** The careers page at /careers/: who works at Databery, how we work, and the one open role. */
export const CAREERS_PATH = '/careers/';

/** The kinds of people on the team. */
export const people = [
  {
    title: 'Researchers who check the source',
    text: 'They are not satisfied with a headline. They follow every signal back to where it started, date it, and leave it out if it cannot be shown.',
  },
  {
    title: 'Writers who find the voice',
    text: 'They listen first. They turn an executive’s experience into posts that sound like that person, and that a buyer would stop to read.',
  },
  {
    title: 'Analysts who see the pattern',
    text: 'They look across hundreds of accounts and spot what came before a win. Then they turn it into something a sales team can use on Monday.',
  },
  {
    title: 'Strategists who think like the buyer',
    text: 'They ask what the client’s customer is worried about this quarter, and build the work around that answer.',
  },
  {
    title: 'Designers who make it clear',
    text: 'They make research easy to act on and brands look like they mean it, with nothing on the page that does not need to be there.',
  },
  {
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

/** The one open role. */
export const openRole = {
  id: 'creative-passionate-minds',
  title: 'Creative & Passionate Minds',
  kind: 'Open application',
  location: 'Remote, worldwide',
  type: 'Full-time or freelance',
  summary:
    'We are always looking for creative, passionate people who are very good at what they do and want to add real value to Databery and to our clients. If that sounds like you, we would like to hear from you, whatever your title.',
  about: [
    'Databery helps B2B teams find the right buyers and earn their attention. We research the accounts and markets worth a client’s time, and build the LinkedIn and social presence that makes buyers recognise their name.',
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
    'A few lines on the value you would add to Databery and to our clients',
  ],
  /** When the role was posted, for the JobPosting structured data. */
  posted: '2026-12-12',
};

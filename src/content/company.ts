import { brand, cta } from '../brand';
import { serviceGroups, services } from './services';

/**
 * "Databery at a glance": the short facts block on the home page (components/home/WhoWeAre.tsx), repeated in
 * llms.txt. Search engines and AI assistants quote facts that are stated plainly and the same everywhere, so every
 * line here is a deck fact already stated elsewhere on the site. Nothing invented: no founding year, headcount,
 * clients or prices. TODO(owner): add a line for each fact you confirm (founded, team size, registered name).
 */
export const atAGlance: { label: string; value: string }[] = [
  { label: 'What we do', value: 'Market intelligence and brand content' },
  { label: 'Who we work with', value: 'B2B companies in India' },
  { label: 'Based in', value: brand.location },
  {
    label: 'Services',
    value: `${services.length}, in ${serviceGroups.length} groups: ${serviceGroups.map((g) => g.group).join(', ')}`,
  },
  {
    label: 'How a project starts',
    value: `${cta.long}; if we can help, a written scope with a fixed price within 3 working days`,
  },
  { label: 'Contact', value: brand.email },
];

/**
 * How an Account Map compares with a lead database and with intent data, shown on the Account Map page and in
 * llms.txt. The lead database and intent data columns describe each approach in general (as the glossary and the
 * "Signal-based selling vs intent data" article do), not any particular provider, and name no other company.
 */
export const accountMapComparison = {
  columns: ['Account Map', 'Lead database', 'Intent data'] as const,
  rows: [
    {
      question: 'What you get',
      values: [
        '25 to 50 accounts with recent buying signals',
        'A large, searchable list of companies and contacts that you filter yourself',
        'Scores suggesting which companies are researching a topic online',
      ],
    },
    {
      question: 'Why this account, now',
      values: [
        'A recent buying signal, such as new funding or a wave of job openings',
        'Not given: deciding who has a reason to buy now is left to your team',
        'Inferred from online research activity',
      ],
    },
    {
      question: 'Can you check it?',
      values: [
        'Yes: every signal links to a dated source you can open',
        'There is no signal to check, only a match to your filters',
        'Usually taken on trust from the provider',
      ],
    },
    {
      question: 'Who to contact',
      values: ['3 to 5 verified contacts per account', 'Contacts you filter by job title', 'Varies by provider'],
    },
    {
      question: 'What to say',
      values: [
        'A suggested topic based on the signal',
        'Not included',
        'Suggests which accounts to look at, not what to talk about',
      ],
    },
  ],
} as const;

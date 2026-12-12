/**
 * Illustrative use cases, one per industry, shown on /use-cases/ and on each use case page at /use-cases/<id>/
 * (which also opens in place from #use-case-<id>).
 *
 * Every use case is a FICTIONAL example of how an Account Map could work in that industry. The companies are
 * described by what they sell rather than named, set in India, and there are no results figures or timing
 * promises. Claims about the service stay within the deck: recent buying signals linked to a dated source, a fit
 * and timing score, 3 to 5 verified contacts per account and a suggested topic based on the signal.
 */

export type IndustryIcon =
  | 'shield'
  | 'software'
  | 'server'
  | 'truck'
  | 'card'
  | 'people'
  | 'health'
  | 'factory'
  | 'erp';

export interface UseCase {
  title: string;
  /** The fictional company in the example, described by what it sells and to whom. */
  company: string;
  problem: string;
  solution: string;
  /** The signals the example relies on, shown as chips. */
  signals: string[];
  /** What the team receives: deck facts applied to the example, never results. */
  outcomes: string[];
}

export interface Industry {
  id: string;
  name: string;
  icon: IndustryIcon;
  useCase: UseCase;
}

export const industries: Industry[] = [
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    icon: 'shield',
    useCase: {
      title: 'Finding the banks that are reviewing their security',
      company: 'A security software company that sells third-party risk monitoring to banks and NBFCs in India.',
      problem:
        "The company's reps email every bank and NBFC in their territory with the same message. Most of them are not reviewing their security tools right now, so replies are rare, and the deals that do appear arrive as RFPs already written around a competitor.",
      solution:
        'We look for signs that a bank is reviewing its security: a new CISO or head of IT risk, job openings for security and vendor risk roles, security programmes named in annual reports, and incidents reported at peer banks. Each signal links to a dated source, and each bank is scored for fit and timing.',
      signals: ['New CISO or head of IT risk', 'Security and vendor risk job openings', 'Security programmes in annual reports', 'Incidents at peer banks'],
      outcomes: [
        'A short list of banks with recent, dated signals, instead of the whole territory.',
        '3 to 5 verified contacts per bank, such as the CISO and the head of IT risk.',
        'A suggested topic for each bank, based on its signal.',
      ],
    },
  },
  {
    id: 'b2b-software',
    name: 'B2B software',
    icon: 'software',
    useCase: {
      title: 'Reaching finance teams that are outgrowing spreadsheets',
      company: 'A SaaS company that sells spend management software to mid-sized businesses in India.',
      problem:
        'The sales team prospects every company in the right size band. Most of them are happy with what they have, and nobody can see which companies are outgrowing their finance setup right now.',
      solution:
        "We look for the changes that stretch a finance team: a funding round, a new CFO or finance head, a rise in finance job openings and new offices in other cities. Each signal links to a dated source, and each company is scored for fit and timing.",
      signals: ['Funding rounds', 'New CFO or finance head', 'Finance job openings', 'New offices in other cities'],
      outcomes: [
        'Companies with a recent reason to change, not the whole size band.',
        '3 to 5 verified contacts per company, starting with the finance leader.',
        "A suggested topic for each company, based on its signal, so the first call is about the buyer's situation.",
      ],
    },
  },
  {
    id: 'it-services',
    name: 'IT services',
    icon: 'server',
    useCase: {
      title: 'Finding companies that just made an acquisition',
      company: 'A managed service provider that runs networks, devices and helpdesk for multi-site businesses in India.',
      problem:
        "The provider's best projects come from acquisitions: two companies merge and need one network, one helpdesk and one set of devices. But the team usually hears about a deal long after the buyer's existing IT partner has been handed the work.",
      solution:
        'We track acquisitions, new offices and plants, IT leadership changes and infrastructure job openings among multi-site businesses. Each signal links to a dated source, and each company is scored for fit and timing.',
      signals: ['Mergers and acquisitions', 'New offices and plants', 'New IT leadership', 'Infrastructure job openings'],
      outcomes: [
        'Accounts with a recent, dated acquisition or expansion signal.',
        '3 to 5 verified contacts per account, such as the CIO and the head of infrastructure.',
        'A suggested topic for each account, based on its signal.',
      ],
    },
  },
  {
    id: 'logistics',
    name: 'Logistics',
    icon: 'truck',
    useCase: {
      title: 'Finding distributors that are adding warehouses',
      company: 'A warehouse management software provider that sells to FMCG and retail distributors in India.',
      problem:
        'Distributors choose their warehouse system while a new site is being planned, then keep it for years. This provider usually learns about new sites from the opening announcement, when the system is already chosen.',
      solution:
        'We look for new warehouse announcements, operations job openings for new locations, expansion into new cities and changes in operations leadership. Each signal links to a dated source, and each distributor is scored for fit and timing.',
      signals: ['New warehouse announcements', 'Operations job openings', 'Expansion into new cities', 'New operations leadership'],
      outcomes: [
        'Distributors with a recent, dated expansion signal.',
        '3 to 5 verified contacts per distributor, including the people running the new site.',
        'A suggested topic for each distributor, based on its signal.',
      ],
    },
  },
  {
    id: 'fintech',
    name: 'Fintech and payments',
    icon: 'card',
    useCase: {
      title: 'Finding online businesses that are expanding abroad',
      company: 'A payments company that handles multi-currency billing and payouts for Indian online businesses.',
      problem:
        'Online businesses rethink payments when they expand abroad. By the time a company says it is live in a new country, the payments setup for that market is usually decided.',
      solution:
        'We look for signs of expansion: new entities registered abroad, international roles in job openings, funding raised for new markets and new finance leaders. Each signal links to a dated source, and each company is scored for fit and timing.',
      signals: ['New entities abroad', 'International job openings', 'Funding for expansion', 'New finance leadership'],
      outcomes: [
        'Companies with a recent, dated expansion signal.',
        '3 to 5 verified contacts per company, such as the CFO and the head of payments.',
        'A suggested topic for each company, based on the market it is entering.',
      ],
    },
  },
  {
    id: 'hr-staffing',
    name: 'HR and staffing',
    icon: 'people',
    useCase: {
      title: 'Finding companies with a hiring push',
      company: 'A recruitment agency that fills technical roles for engineering and IT teams in Bengaluru, Hyderabad and Pune.',
      problem:
        'Recruiters spend their mornings scrolling job boards for leads. By the time a role is posted, other agencies are calling the same hiring manager.',
      solution:
        'We look for companies about to hire at scale: new offices, funding rounds, a sharp rise in job openings and a new head of talent. Each signal links to a dated source, such as a careers page, and each company is scored for fit and timing.',
      signals: ['New offices', 'Funding rounds', 'A rise in job openings', 'New head of talent'],
      outcomes: [
        'Companies with a recent, dated hiring signal, with the roles they are hiring for.',
        '3 to 5 verified contacts per company, such as the head of talent and the hiring managers.',
        'A suggested topic for each company, based on its signal.',
      ],
    },
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: 'health',
    useCase: {
      title: 'Finding hospital groups planning digital programmes',
      company: 'A software company that sells integration tools to hospital groups in India, connecting their systems to the patient records platform.',
      problem:
        'Hospitals buy integration tools as part of bigger programmes, such as a move to a new patient records system. The team usually learns about those programmes when a tender is published, and by then the requirements favour vendors who have been talking to the hospital for months.',
      solution:
        'We track new hospitals, digital programmes named in announcements, appointments of IT and clinical information leaders, and hospital IT job openings. Each signal links to a dated source, and each hospital group is scored for fit and timing.',
      signals: ['New hospitals', 'Digital programmes announced', 'New CIO or clinical IT lead', 'Hospital IT job openings'],
      outcomes: [
        'Hospital groups with a recent, dated programme signal.',
        '3 to 5 verified contacts per group, clinical and technical.',
        'A suggested topic for each group, based on its signal.',
      ],
    },
  },
  {
    id: 'industrial',
    name: 'Manufacturing',
    icon: 'factory',
    useCase: {
      title: 'Finding packaging plants that are adding production lines',
      company: 'An automation supplier that designs conveyor and robotics systems for packaging plants in India.',
      problem:
        "Plant automation is specified by engineers long before purchasing gets involved. This supplier mostly meets new projects as published tenders, competing on price against a specification written around another vendor's equipment.",
      solution:
        'We follow plant expansion announcements, new production lines, job openings for automation and process engineers, and plant leadership changes. Each signal links to a dated source, and each plant is scored for fit and timing.',
      signals: ['New production lines', 'Plant expansion announcements', 'Engineering job openings', 'New plant leadership'],
      outcomes: [
        'Plants with a recent, dated investment signal.',
        '3 to 5 verified contacts per plant, including the engineers who write the specification.',
        'A suggested topic for each plant, based on its signal.',
      ],
    },
  },
  {
    id: 'erp-testing',
    name: 'ERP testing',
    icon: 'erp',
    useCase: {
      title: 'Finding SAP customers that are starting an S/4HANA move',
      company: 'A test automation company that helps Indian businesses test their SAP systems through upgrades and migrations.',
      problem:
        "Many SAP customers are planning a move to S/4HANA, and each move needs a lot of testing. The company's reps know the market is large but can't tell who is starting now, so they call the same SAP users as every other vendor.",
      solution:
        'We look for signs that a migration is starting: S/4HANA roles in job openings, system integrator partnerships, migration programmes named in annual reports and new ERP leaders. Each signal links to a dated source, and each company is scored for fit and timing.',
      signals: ['S/4HANA job openings', 'System integrator partnerships', 'Migration programmes in annual reports', 'New ERP leadership'],
      outcomes: [
        'Companies with a recent, dated migration signal.',
        '3 to 5 verified contacts per company, such as the ERP programme manager and the test lead.',
        'A suggested topic for each company, based on its signal.',
      ],
    },
  },
];

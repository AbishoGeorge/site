import type { Post } from '../blog';
import { sources } from '../sources';

const post: Post = {
  slug: 'nis2-dora-sales-triggers-cybersecurity',
  title: 'NIS2 and DORA as sales triggers for cybersecurity vendors',
  seoTitle: 'NIS2 and DORA as sales triggers',
  excerpt:
    'EU rules on cybersecurity and resilience reach suppliers through contracts. Here is how to turn them into dated, verifiable sales triggers.',
  category: 'Account intelligence',
  date: '2026-12-13',
  updated: '2026-12-15',
  author: 'The Databery™ team',
  service: 'account-map',
  sources: [sources.nis2, sources.nis2Commission, sources.dora, sources.certIn],
  tldr: [
    'A regulation on its own is not a trigger; a company visibly acting on it is.',
    'Look for dated evidence: new security leaders, third-party risk job openings, named programmes, tenders.',
    'Skip fear-based outreach and never interpret the law for a buyer.',
  ],
  related: [
    'first-message-from-a-buying-signal',
    'b2b-trigger-events',
    'what-makes-a-buying-signal-worth-acting-on',
  ],
  sections: [
    {
      paragraphs: [
        'NIS2 and DORA are EU rules that put new security and resilience duties on regulated companies, and those duties reach their suppliers. For a cybersecurity or IT services vendor, the useful signal is not the law itself but the dated, public evidence that a specific company is acting on it: a hire, a job opening, a named programme.',
      ],
    },
    {
      heading: 'What are NIS2 and DORA, in plain terms?',
      paragraphs: [
        'NIS2 is EU Directive 2022/2555. A directive sets goals that each EU member state writes into its own national law, and member states had to do this by 17 October 2024. NIS2 widens the sectors and entities covered. It adds obligations on cybersecurity risk management, supply-chain security and incident reporting, and it makes management accountable for how these are handled.',
        'DORA, the Digital Operational Resilience Act, is EU Regulation 2022/2554. It has applied to financial entities such as banks and insurers since 17 January 2025. It covers ICT risk management, incident reporting, resilience testing and the management of ICT third-party providers. ICT means information and communication technology: the systems, software and services a financial firm runs on.',
        'In India, the most familiar pressure comes from CERT-In, the Indian Computer Emergency Response Team. Its directions of April 2022 require reporting of specified cyber incidents within 6 hours. Indian banks also answer to their own regulators, so the same themes come up there: incident response, supplier risk and oversight by senior management.',
      ],
    },
    {
      heading: 'Why do EU rules matter to an Indian vendor?',
      paragraphs: [
        'Many Indian cybersecurity and IT services firms already serve European clients, or the Indian operations of European groups. That includes global capability centres (GCCs): the in-house technology and operations centres that multinationals run in cities such as Bengaluru, Hyderabad and Pune.',
        'NIS2’s supply-chain security obligations and DORA’s rules on ICT third-party providers both look past the regulated company to its suppliers. In practice this reaches vendors through contracts: new clauses, security questionnaires, audit rights, incident notification terms and requests for evidence. A vendor serving an EU bank or insurer is affected even though the regulation is not addressed to it.',
        'That cuts both ways. It creates work for you as a supplier. It also creates demand from buyers who need help meeting new expectations: assessments, monitoring, incident response, third-party risk tooling, support for resilience testing and managed services.',
      ],
    },
    {
      heading: 'How does a compliance deadline become a sales trigger?',
      paragraphs: [
        'A [trigger event](/glossary/#trigger-event) is a dated change at a company that makes a purchase more likely. A regulation on its own is not one. Thousands of companies face the same law at the same time, so “you are affected by DORA” tells a buyer nothing new, and tells you nothing about who is acting now.',
        'The deadline becomes useful when you can see a specific company responding to it. That response leaves public traces, and each one can be linked to a [dated source](/glossary/#dated-source): a page, post or document with a date that anyone can check. Signals worth watching include:',
      ],
      list: [
        'A new chief information security officer (CISO), or a named lead for a DORA or operational resilience programme, announced on the company website or on LinkedIn.',
        'Job openings for third-party risk, vendor risk, ICT risk or resilience testing roles, especially several at once.',
        'Security or resilience programmes named in an annual report, an investor presentation or the parent group’s publications.',
        'Tenders and requests for proposal that mention incident reporting, supplier assurance or resilience testing.',
        'Supplier questionnaires or new contract terms arriving from your own clients, which hint at what their peers are being asked for too.',
        'A GCC in India announcing that it is taking on security operations or risk functions for its group.',
      ],
    },
    {
      heading: 'Which compliance signals are strongest?',
      paragraphs: [
        'Each of the events above is a [buying signal](/glossary/#buying-signal): public evidence that a company’s priorities, budget or team are changing in a way that makes your offer more relevant. They do not all carry the same weight. Apply the same tests you would to any signal.',
      ],
      list: [
        'Relevance: does the change connect to what you sell? A third-party risk hiring push matters to a vendor risk platform more than to an endpoint security reseller.',
        'Recency: a leadership hire from last month is a live window. One from two years ago is background.',
        'Verifiability: you should be able to link to it and date it. Something overheard at a conference is not a signal.',
        'Corroboration: a new CISO, several security job openings and a programme named in the annual report make a much stronger case together than any one of them alone.',
      ],
    },
    {
      heading: 'What does a good compliance trigger look like in practice?',
      paragraphs: [
        'Illustrative example: a managed security services firm in Pune sells incident response retainers. It notices that the Indian GCC of a European insurer has posted openings for an incident manager and two ICT risk analysts within the same fortnight, and that the group’s annual report names an operational resilience programme. The firm now has a reason to reach out that is specific, dated and easy for the buyer to check.',
        'This is the logic behind scoring accounts on [fit and timing](/glossary/#fit-and-timing). Fit is how well a company matches your target profile. Timing is how recent its signals are. A mid-sized insurer that has just hired a resilience programme lead can be a better use of this week than a large bank with no visible change. Our [cybersecurity use case](/use-cases/cybersecurity/) walks through a similar, fictional scenario: Indian banks reviewing their security after a new CISO and a wave of security job openings.',
      ],
    },
    {
      heading: 'What should cybersecurity vendors avoid?',
      paragraphs: [
        'The easiest mistake is fear-based outreach: messages that lead with fines, breaches or deadlines to create panic. Security leaders hear this constantly. Most know the regulation better than the vendors writing to them, and a message built on fear suggests you have nothing more specific to say.',
      ],
      list: [
        'Do not quote penalties or threaten consequences. The buyer’s legal and compliance teams own that conversation.',
        'Do not claim a product makes a company “NIS2 compliant” or “DORA ready”. Compliance depends on how an organisation runs, not on a single purchase.',
        'Do not interpret the law for a buyer unless you are qualified to and they have asked.',
        'Do not send the same regulation-themed message to every bank on a list. If the only reason to write is the law, there is no trigger.',
      ],
    },
    {
      heading: 'How can a small team track compliance triggers?',
      paragraphs: [
        'Start with your target profile: the sectors, company sizes and regions you serve, and the problem you solve. Decide which of the signals above connect to that problem. Then check a defined set of sources on a regular rhythm rather than reading every news item. For event types beyond regulation, see our guide to [B2B trigger events](/blog/b2b-trigger-events/).',
        'When you do reach out, name the change you saw, connect it to a likely piece of work and ask one useful question. Our article on [how to write a first message from a buying signal](/blog/first-message-from-a-buying-signal/) covers that step.',
        'If you would rather not run the research in-house, Databery’s [Account Map](/services/account-map/) delivers 25 to 50 accounts with recent buying signals, each linked to a dated source and scored for fit and timing, with 3 to 5 verified contacts per account and a suggested topic based on the signal. Researchers verify every signal, source and contact. You can see [how Account Map research works](/how-it-works/#account-map), step by step.',
      ],
    },
    {
      heading: 'Is this article legal advice?',
      paragraphs: [
        'No. This is a general overview for sales and marketing teams, written to help you spot and prioritise buying signals. It does not explain how NIS2, DORA or CERT-In’s directions apply to any particular organisation, and Databery does not provide legal or compliance advice. National laws implementing NIS2 can differ, and obligations depend on an organisation’s sector, size and circumstances. Read the official texts and take advice from a qualified professional before relying on any of it.',
      ],
    },
  ],
};

export default post;

/**
 * Official sources the articles point to, so a reader (or an AI assistant checking a claim) can open the primary
 * record. Each one is an official exchange, regulator, government or EU page: no secondary write-ups. Keep the
 * `note` to what a reader will find there, not a claim about the law.
 */
export interface Source {
  /** Who publishes it and what it is. */
  name: string;
  url: string;
  /** One line: what you find there and why the article cites it. */
  note: string;
}

export const sources = {
  bse: {
    name: 'BSE: corporate announcements',
    url: 'https://www.bseindia.com/corporates/ann.html',
    note: 'Dated filings from companies listed on BSE, including board and leadership changes, acquisitions, orders and capacity expansion.',
  },
  nse: {
    name: 'NSE: corporate announcements',
    url: 'https://www.nseindia.com/companies-listing/corporate-filings-announcements',
    note: 'The same kinds of dated disclosures from companies listed on the National Stock Exchange.',
  },
  sebiFilings: {
    name: 'SEBI: where listed companies’ filings are published',
    url: 'https://www.sebi.gov.in/curation/corporate_filings.html',
    note: 'SEBI’s guide to the stock exchange pages that hold listed companies’ disclosures.',
  },
  gem: {
    name: 'Government e-Marketplace (GeM)',
    url: 'https://gem.gov.in/',
    note: 'The government’s procurement marketplace, where public buyers publish bids with dates.',
  },
  cppp: {
    name: 'Central Public Procurement Portal (CPPP)',
    url: 'https://eprocure.gov.in/cppp/',
    note: 'Central government tenders, corrigenda and results, open to view without registering.',
  },
  rbi: {
    name: 'Reserve Bank of India',
    url: 'https://www.rbi.org.in/',
    note: 'Notifications and circulars for banks, NBFCs and payment companies.',
  },
  sebi: {
    name: 'Securities and Exchange Board of India (SEBI)',
    url: 'https://www.sebi.gov.in/',
    note: 'Circulars and regulations for listed companies and market intermediaries.',
  },
  irdai: {
    name: 'Insurance Regulatory and Development Authority of India (IRDAI)',
    url: 'https://irdai.gov.in/',
    note: 'Regulations and circulars for insurers and insurance intermediaries.',
  },
  nis2: {
    name: 'EUR-Lex: Directive (EU) 2022/2555 (NIS2)',
    url: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj',
    note: 'The official text of NIS2, published in the Official Journal of the EU on 27 December 2022.',
  },
  nis2Commission: {
    name: 'European Commission: NIS2 Directive',
    url: 'https://digital-strategy.ec.europa.eu/en/policies/nis2-directive',
    note: 'The Commission’s plain-language overview of NIS2 and its implementation.',
  },
  dora: {
    name: 'EUR-Lex: Regulation (EU) 2022/2554 (DORA)',
    url: 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj',
    note: 'The official text of the Digital Operational Resilience Act for the EU financial sector.',
  },
  certIn: {
    name: 'PIB: CERT-In directions of 28 April 2022',
    url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1820904',
    note: 'The government’s release on CERT-In’s directions, including the 6-hour reporting window for specified incidents.',
  },
  dpdp: {
    name: 'India Code: Digital Personal Data Protection Act, 2023',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/22037/2/a2023-22.pdf',
    note: 'The text of the Act (No. 22 of 2023) from the government’s official repository of central laws.',
  },
} satisfies Record<string, Source>;

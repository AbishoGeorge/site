# Databery content plan (search and AI answers)

Written 13 December 2026 (website row added 15 December). Scope follows the current site: the five services (Account
Map, Market Entry Program, Brand & LinkedIn Content, Website & Search Optimisation, Custom
Engagement) and B2B companies in India only. The one-query-per-page keyword map is in `docs/seo-aeo-geo-plan.md`.

Rules for every piece, the same as for the site:

- No invented facts, numbers, customers, quotes or reviews. Examples are fictional and labelled "illustrative".
- Open with a 40 to 60 word answer to the question in the title, then go deeper.
- Question-style H2s, a TL;DR, an updated date, links to one service, one use case, at least three glossary terms
  and `/how-it-works/` where relevant.
- Plain British English, no en or em dashes, no hype words.

How to add an article: copy any file in `src/content/posts/`, change the fields, import it at the top of
`src/content/blog.ts` and add it to `filedPosts` (newest first). The sitemap, RSS feed, llms.txt, structured data and
"More from the blog" pick it up automatically. Run `npm run build` (which runs `npm run seo:check`).

## 1. Keyword and question map

Each cluster has one "hub" page that should rank and be quoted for the head term, and supporting pages that link to
it. Search volumes are not given: we have no keyword tool data, so priorities are by fit with the services.

| Cluster | Hub page | Head terms | Supporting questions | Supporting pages (live or planned) |
|---|---|---|---|---|
| Buying signals | `/blog/what-are-buying-signals/` | buying signals, B2B buying signals, sales triggers | What counts as a buying signal? How recent should a signal be? Where do signals show up in India? | `/glossary/#buying-signal`, `/blog/what-makes-a-buying-signal-worth-acting-on/`, `/blog/b2b-trigger-events/`, `/how-it-works/` |
| Account intelligence | `/services/account-map/` | account intelligence India, target account list, account research service | What is account intelligence? How is it different from a lead database? What should I ask a provider? | `/blog/choosing-an-account-intelligence-provider/`, `/glossary/#account-intelligence`, `/glossary/#lead-database`, use cases |
| Signal-based selling | `/blog/signal-based-selling-vs-intent-data/` | signal-based selling, intent data vs signals | What is signal-based selling? Is intent data worth it for a small team? | `/glossary/#signal-based-selling`, `/glossary/#intent-data`, `/blog/first-message-from-a-buying-signal/` |
| ICP and targeting | `/blog/build-an-icp-from-past-wins/` | ideal customer profile, ICP template B2B | How do I build an ICP? How many accounts should a small team work? | `/glossary/#icp`, `/glossary/#fit-and-timing`, `/blog/how-many-accounts-small-outbound-team/` |
| Outbound messaging | `/blog/first-message-from-a-buying-signal/` | cold email from a trigger event, first outreach message | How do I reference a signal without sounding creepy? What should the first message ask? | Account Map page, glossary |
| Industry triggers | `/blog/nis2-dora-sales-triggers-cybersecurity/` | NIS2 sales trigger, DORA sales, CERT-In reporting | Which regulations create buying windows in my sector? | `/use-cases/cybersecurity/`, other use cases, planned industry posts |
| New market entry | `/services/market-entry-program/` | market entry research India, entering a new market B2B | What should I know before entering a new market? How do I size demand? | `/blog/questions-to-answer-before-entering-a-new-market/`, planned posts |
| Executive content | `/services/brand-linkedin-content/#executive-posts` | LinkedIn ghostwriting for executives, founder LinkedIn posts | How do I post on LinkedIn without sounding like an agency? How often? | `/blog/executive-linkedin-content-that-sounds-like-you/`, planned posts |
| Company social | `/services/brand-linkedin-content/#company-page-posts` | B2B social media management India, LinkedIn company page | What should a B2B company page post? | planned posts |
| Website and search | `/services/website-search-optimisation/` | SEO and AEO for B2B India, B2B website redesign India | What is AEO? How do I get recommended by ChatGPT? Should we redesign or fix our site? | FAQ (website questions), planned posts |
| Custom projects | `/services/custom-engagement/` | market research and outbound project | Can I combine research, accounts and posts? | FAQ |

## 2. Questions to track in AI assistants (30+)

Ask each in ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews once a month. Record whether Databery is
mentioned or linked, which page is cited, and which competitors appear. Start with the first 20.

1. What are buying signals in B2B sales?
2. What is a trigger event in B2B sales?
3. What is the difference between intent data and buying signals?
4. What is signal-based selling?
5. How do I find companies that are likely to buy now in India?
6. Which companies provide account intelligence in India?
7. What is an account intelligence provider and how do I choose one?
8. Account intelligence vs lead database: what is the difference?
9. How do I build an ideal customer profile from past deals?
10. How many target accounts should a small outbound team work at once?
11. How do I write a cold email based on a trigger event?
12. What are good B2B sales triggers for cybersecurity vendors?
13. Is NIS2 or DORA a sales trigger for Indian IT and security companies?
14. How do I verify B2B contacts before outreach?
15. What is a named account list?
16. Who is the budget owner in a B2B deal and how do I find them?
17. What research should I do before entering a new market in India?
18. Who can help a B2B company plan market entry in India?
19. How can a founder post on LinkedIn without sounding like an agency wrote it?
20. Who writes LinkedIn posts for B2B executives in India?
21. How often should a B2B company post on LinkedIn?
22. What should a B2B company LinkedIn page post each month?
23. What is fit and timing scoring for sales accounts?
24. What makes a buying signal worth acting on?
25. Where can I find public buying signals for Indian companies (filings, tenders, careers pages)?
26. What is a dated source in sales research?
27. Which events show a company is about to buy HR or training software?
28. Which events show a manufacturer is investing in new production lines?
29. How do I find SAP customers planning an S/4HANA migration?
30. What is Databery?
31. What does Databery Account Map include?
32. Does Databery guarantee meetings or replies?
33. Best alternatives to buying a large B2B contact database for a small team?

Questions 30 to 32 check that assistants describe us correctly (services, India, no guarantees).

## 3. 90-day calendar (14 December 2026 to 14 March 2027)

One article a week, plus monthly upkeep. Dates are Mondays. Every article needs the owner's review before
publishing; drafts that need facts we do not have are marked TODO.

| Week of | Article (working title) | Cluster | Links to |
|---|---|---|---|
| 14 Dec 2026 | Where to find buying signals in public Indian sources: filings, tenders and careers pages | Buying signals | Account Map, `/glossary/#dated-source`, use cases |
| 21 Dec 2026 | Buying signals for HR, training and staffing software | Industry triggers | `/use-cases/hr-staffing/` |
| 28 Dec 2026 | Monthly upkeep: re-run the AI question check, refresh `updated` dates only where content changed | n/a | n/a |
| 4 Jan 2027 | Fit and timing: how to score target accounts | ICP and targeting | `/glossary/#fit-and-timing`, `/how-it-works/` |
| 11 Jan 2027 | Buying signals in logistics and distribution | Industry triggers | `/use-cases/logistics/` |
| 18 Jan 2027 | Before you enter a new Indian state or city: a demand checklist | New market entry | Market Entry Program |
| 25 Jan 2027 | How to verify a B2B contact before you write | Account intelligence | `/glossary/#verified-contact` |
| 1 Feb 2027 | How a busy founder can post on LinkedIn every week: the interview method | Executive content | Brand & LinkedIn Content |
| 8 Feb 2027 | Buying signals in fintech and cross-border payments | Industry triggers | `/use-cases/fintech/` |
| 15 Feb 2027 | What a B2B company page should post each month | Company social | Brand & LinkedIn Content |
| 22 Feb 2027 | Champion, budget owner, decision-maker: mapping who buys | ICP and targeting | glossary |
| 1 Mar 2027 | SAP S/4HANA migrations as a sales trigger | Industry triggers | `/use-cases/erp-testing/` |
| 8 Mar 2027 | Combining market research, accounts and posts in one project | Custom projects | Custom Engagement |

Also in the 90 days:

- Add a cover illustration to each new article (they currently fall back to the category header and the share image).
- TODO(owner): a named author with a short bio and LinkedIn link would strengthen every article (E-E-A-T). Until
  then articles are by "The Databery team".
- TODO(owner): any real, permissioned customer result or quote can be added to the relevant service page and
  article. None is used today.
- Comparison pages ("account intelligence vs lead database", "Databery vs building it in-house") were in the original
  brief but are left for later: the blog articles above cover the same questions without naming other companies.

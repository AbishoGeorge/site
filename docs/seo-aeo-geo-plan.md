# Databery: SEO, AEO and GEO plan

Branch `seo-aeo-geo`, 15 December 2026. Nothing here is live until the branch is merged into `main` (Cloudflare
deploys `main`).

- **SEO**: rank in Google and Bing for the searches Indian B2B buyers make.
- **AEO**: be quoted in Google AI Overviews, AI Mode and other answer features.
- **GEO**: be found, described correctly, cited and recommended by ChatGPT, Claude, Perplexity, Gemini and Copilot.

## Summary

### The one thing to do first

**Turn off Cloudflare's managed robots.txt.** The live `https://databery.com/robots.txt` is not the file this site
ships. Cloudflare puts its own block in front of it. That block says `Content-Signal: search=yes,ai-train=no,use=reference`
and `Disallow: /` for GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, meta-externalagent, Amazonbot,
GoogleOther and more than 20 others. After it, our own file says `Allow: /` for the same bots. That is the contradiction
you suspected. No code change can remove the prepended block; it is a dashboard setting (steps in
[Owner actions](#1-cloudflare-bot-settings-do-this-first)).

### What changed and why

| Change | Why |
|---|---|
| **robots.txt** rewritten. 25 named bots (search, AI search, user fetchers and training) each listed once, in one group. The `*` group follows. Every group has `Content-Signal: search=yes, ai-input=yes, ai-train=yes`, `Allow: /` and `Disallow: /api/`. Sitemap line kept. | Your decision: allow every crawler for search, AI answers and training. Listing each bot once removes the duplicate groups that parsers merge unpredictably. |
| **seo:check** now fails the build if a bot is named twice, a group lacks the signal or `/api/` is open. | Stops it drifting back. |
| **301s for addresses without the trailing slash** (`/services` → `/services/`, generated for every page). | Cloudflare answered with a temporary 307. A 301 tells search engines which URL is the real one. |
| **IndexNow**: key file `public/cd2e8d91d894b814031310327d31bdd7.txt` and `npm run indexnow`. | Bing, Yandex, Seznam, Naver and Yep recrawl changed pages within hours. Bing's index feeds Copilot and other AI answers. |
| **One canonical description**: "Databery is a Bengaluru-based market intelligence and content firm for B2B companies in India." (`brand.description`). | Search engines and assistants trust a description they meet in the same words everywhere. It is now used word for word in the Organization data, the home meta description, the home page and llms.txt (the footer keeps its original wording, so the footer looks exactly as before). Copy it to every profile. |
| **Databery at a glance** on the home page and in llms.txt: what we do, who for, where, the six services, how a project starts, contact. | A plain facts block is the easiest thing for an assistant to quote correctly. Every line is a fact the site already states. |
| **Account Map, lead database or intent data?** A comparison table on the Account Map page, also in llms.txt. It opens with a quotable sentence: "Databery's Account Map delivers 25 to 50 accounts with recent buying signals…". | It answers the question buyers ask before buying ("why not just buy a database?") in one place. It describes approaches in general and names no other company. |
| **An FAQ on every service page** (questions already on the site, each tied to its services, plus one new question built from existing facts: how much of an executive's time the content service takes), with matching FAQPage data. | It gives answer-first, question-shaped content on the pages that should rank. Before this, only the website service had one. |
| **Keyword-led titles** for the home page, services overview and five service pages: one India-focused buyer query each. | See the [keyword map](#keyword-map). H1s are unchanged (the service names). |
| **Structured data**, one `@id` graph on every page: Organization gains `knowsAbout`. Each Service gains `isRelatedTo` and still has no offers or prices. BlogPosting gains a named author (the Organization, ready to swap for a Person), `isPartOf` the blog, `about` its service, `wordCount`, `citation` (its sources) and an `#article` id. The blog gets an `@id`. | It matches what the page shows and closes the gaps in Google's documented fields. |
| **seo:check enforces rule 3.** The build fails if a FAQ question or answer, glossary term or article headline in the structured data is not visible on the page. It also fails on any rating, review, offer or price, if a BlogPosting or JobPosting lacks a required field, or if breadcrumbs are out of order. | It makes "structured data must match the page" and "no fake trust signals" automatic. |
| **Blog**: six articles now list their official sources under "Sources and further reading": BSE, NSE, SEBI, GeM, CPPP, RBI, IRDAI, the EUR-Lex texts of NIS2 and DORA, the government release on CERT-In's 2022 directions, and the DPDP Act on India Code. They show "Updated 15 December 2026". The three older, shorter articles gained a TL;DR, an opening that answers the title, glossary and article links, chosen related articles and (market entry) a short "Where does the Market Entry Program fit?" section. | The brief said sources were mentioned but not linked. Linked primary sources are what assistants and readers check. |
| **Headings**: footer column titles, the closing "Let's talk." panel and the two panels under each article ("Related service", "Let's talk.") are no longer headings. Footer columns are now named `<nav>` landmarks. | They repeated the same 6 to 8 headings on every page and cluttered each page's outline. No visual change. |
| **Use case pages**: the use case is now the first content inside `<main>`; before, it sat after the footer, behind the full index. | Tools that extract a page's main text now get the example, not the list. No visual change (the overlay is fixed). |
| **Careers**: the open role no longer shows a date (owner decision, 16 December). The JobPosting keeps `datePosted` in its structured data only, because Google requires it, and has no closing date. | A posting date on a standing invitation to apply makes the role look stale. |

### Verification (on the final build of this branch)

- `npm run build`: typecheck, build, prerender and seo:check pass (36 pages, 35 in the sitemap, every internal link
  and `#anchor` resolves, every JSON-LD `@id` reference resolves). `npm run lint` passes.
- **Structured data**: parsed on every page. seo:check now also checks that it matches the visible page, that there
  are no ratings, reviews, offers or prices, and that the required BlogPosting and JobPosting fields exist. I tested
  the check by injecting a fake rating and an invented FAQ question into a built page: both were caught. (Google's
  Rich Results Test and validator.schema.org cannot be reached from this environment; run them on a few URLs after
  the merge.)
- **robots.txt**: parsed with Python's standard robots parser. Googlebot, Bingbot, GPTBot, OAI-SearchBot,
  ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User, Google-Extended,
  Applebot-Extended, CCBot, meta-externalagent and an unknown bot may all fetch pages; none may fetch `/api/contact`.
  The sitemap is found. No user agent appears twice.
- **Redirects** (with `wrangler dev`, which applies the same asset rules as Cloudflare): `/services`,
  `/how-it-works` and article URLs without the slash answer 301, query strings are kept, old service URLs still 301,
  the IndexNow key file is served, unknown URLs answer 404.
- **Raw HTML**: with JavaScript off in Chromium, the new content (comparison table, at a glance, sources, service
  FAQ answers, use case text) is present and visible.
- **Visual**: home, Account Map, Market Entry, an article and careers checked at 1440 px and 390 px. Use case
  overlays open, close and deep-link as before. No console errors.
- **No change to the existing UI**: every page (35) was screenshotted section by section at 1440 px and 390 px on the
  live build and on this branch, and the two were compared pixel by pixel. Existing sections are identical (the only
  differences were anti-aliasing and images still loading). The only visible differences are the additions listed
  above: "at a glance" on the home page, the comparison table on Account Map, the FAQ bands on five service pages, an
  extra question on /faq/, the TL;DR and sources on articles, and no dates on the open role. Labels that stopped being
  headings keep the headings' balanced line wrapping (`text-balance`), and the footer keeps its original wording, so
  they look exactly as before.
- **Lighthouse**: before and after below.

### What was checked and already fine (no change needed)

- **Rendering**: every page is prerendered to full HTML (Vite + React SSR at build time), so crawlers that do not run
  JavaScript see all text, headings, links and JSON-LD.
- **Hosting**: a Cloudflare Worker serves `dist/`. Unknown URLs get a real 404 with the custom page (`/nope/` → 404).
- **Language**: `<html lang="en-IN">`, `og:locale en_IN`.
- **Canonicals**: absolute, https, apex host, trailing slash, self-referencing on every page.
- **Sitemap**: 35 URLs with `lastmod` from `src/content/updated.ts` (real content changes), not the build date.
- **Old service URLs**: still 301 to their replacements.
- **Website & Search Optimisation in the nav**: already in the Services menu (desktop panel, "Build your brand"
  column), the mobile menu and the footer since it launched. The raw HTML has the link in the header. No change made;
  see the decisions below if you want a top-level nav item.
- **Caching**: HTML is `no-cache`, hashed assets are immutable for a year, images for a week; fonts are self-hosted and
  preloaded.
- **Accessibility**: Lighthouse accessibility 100 on every page tested, before and after.

### What was skipped, and why

| Skipped | Why |
|---|---|
| Fixing www and http in code | `https://www.databery.com/` answers 200 with the apex canonical. It should 301. Pages are served from static assets before the Worker runs, so the clean fix is a Cloudflare redirect rule (owner action 1). The canonical tag already points to the apex, so nothing is indexed twice in the meantime. |
| Choosing between "12 to 15" and "12 to 16" | The company-page add-on is "12 to 15 company page posts per month" on Executive & Company Content (`services.ts` line 96 and 260, `engine.ts` line 187) and "12 to 16 posts per month" on Brand & Social Presence. These may be two different things (an add-on versus the full service), but if they describe the same output they contradict each other. Not changed: rule 6 and your instruction. Decision below. |
| New pages (city pages, keyword variants, comparison pages naming competitors, extra use cases) | Rule 4. The comparison went on the existing Account Map page instead. New industry use cases are worth adding only when each has a real, distinct signal story; the content plan lists candidates as articles. |
| About page, author pages, named bylines, testimonials, case studies | On hold (rule 5). [How to slot them in later](#on-hold-how-to-add-them-later). |
| ProfessionalService / LocalBusiness type | Google's LocalBusiness data expects a street address customers can visit; the site states only "Bengaluru". Organization is the right type until there is a full address. |
| Visible breadcrumbs on top-level pages | Service pages and articles already show them. For one-level pages (Home > FAQ) the navbar is the path; the BreadcrumbList is still valid. |
| Removing FAQPage and HowTo markup | Google no longer shows FAQ or HowTo rich results (FAQ fully retired in 2026), but the markup does no harm, matches the page and still helps other engines and assistants understand the Q&A. |
| Automating IndexNow on every deploy | That needs a GitHub Action that waits for the Cloudflare deploy. `npm run indexnow` after a deploy does the same job without new CI. |
| Route-level code splitting for LCP | The biggest remaining speed gain, but a large refactor with risk to the design; see the Lighthouse notes. |

### Decisions for you

1. **Merge `seo-aeo-geo` into `main`** to make all this live (rule 7: I worked on the branch only).
2. **Cloudflare**: turn off the managed robots.txt and AI bot blocking, add the www → apex redirect. Without this,
   AI training bots stay blocked whatever robots.txt says.
3. **"12 to 15" vs "12 to 16"** company page posts: are the Executive & Company Content add-on and Brand & Social
   Presence meant to give different numbers? If not, tell me which number is right.
4. **Job posting date (decided 16 December)**: no date on the page and no closing date. The structured data keeps
   `datePosted` (12 December 2026) because Google's job search requires it. Remove the role from
   `src/content/careers.ts` when it is filled, so the JobPosting goes with it.
5. **Titles**: the new search titles lead with the buyer's search ("LinkedIn ghostwriting for executives in India")
   rather than the service name. Say if you prefer the service name first on any of them.
6. **Top-level nav item** for Website & Search Optimisation: it is in the Services menu already. A sixth top-level item
   would crowd the navbar. I recommend leaving it, but it is your call.
7. **Website page part labels**: the small berry label above each part heading on the Website & Search Optimisation
   page ("Website redesign", "SEO"…) is close to the "no eyebrows" design rule. Keep or remove?

### Facts the owner could add later

Each would strengthen the knowledge panel, AI descriptions or rich results. None is guessed anywhere on the site.

- Registered company name (`legalName`) and founding date or year.
- A square logo, at least 512 x 512 px (PNG or SVG), at `/logo.png`. The 180 px app icon is used now.
- Street address and PIN code, if you want a Google Business Profile, a LocalBusiness type and a complete job
  location.
- A phone number for the Organization's contactPoint, if you want calls.
- Official profile URLs (Crunchbase, Clutch, GoodFirms, G2, Tracxn, X, YouTube) for `sameAs`. Only LinkedIn today.
- A salary range for the open role (`baseSalary` is recommended by Google for job search).
- A closing date for the role, only if you want one (Google asks for `validThrough` when a job expires).
- Team size and founder names, when the About page comes off hold.
- Any real, permissioned customer result or quote (on hold).
- Typical price ranges, if you ever want a pricing page.
- An anonymised real sample of an Account Map, which would be stronger proof than the fictional ABC Ltd example.

## Audit (15 December 2026, before the changes)

Method: `npm run build`; every page in `dist/` read as raw HTML (titles, descriptions, canonicals, headings, JSON-LD,
links, word count); the live site checked with `curl` (robots.txt, hosts, redirects, 404); Lighthouse 12, mobile preset,
on 12 pages served by `wrangler dev` (the same asset rules as production).

| Area | Finding | Severity | Status |
|---|---|---|---|
| robots.txt | Live file = Cloudflare managed block (AI training bots disallowed, `ai-train=no`) + our file (all allowed). Each bot named twice, opposite rules. | High | Our file fixed; Cloudflare setting is owner action 1 |
| Hosts | `www.databery.com` serves 200 (canonical points to apex). | Medium | Owner action 1 (redirect rule) |
| Trailing slash | `/services` → 307 to `/services/`. | Low | Fixed: 301 |
| Titles and descriptions | All present, unique, within limits. Home and service titles were brand or slogan led, with no buyer query. | Medium | Fixed: keyword map |
| Headings | One H1 everywhere. Footer column titles (5) and "Let's talk." were H2 on every page; article side panels too. | Low | Fixed |
| Structured data | Valid linked graph on every page. Gaps: BlogPosting author by reference only, no citations, FAQPage only on one service page. | Medium | Fixed |
| Raw HTML content | Full text without JavaScript on every page type. Use case pages: the example came after the footer, behind the index. | Medium | Fixed |
| Blog | 11 articles dated 12 and 13 December. Official sources named but not linked. Three older articles short (720 to 840 words), with no TL;DR or opening answer. | Medium | Fixed (sources, updated dates, TL;DRs, links) |
| Cannibalisation | "What are buying signals?" (hub) and "What makes a buying signal worth acting on" overlap on "buying signals". Different intents (definition vs qualification); now linked both ways, with distinct openings. | Low | Watch in Search Console |
| Internal links | All internal links and anchors resolve (seo:check). | None | n/a |
| Speed | Lighthouse mobile 87 to 99; CLS 0 everywhere; LCP 2.0 to 3.9 s (simulated slow 4G). | Medium | See below |
| Website service in nav | Already in the Services menu, mobile menu and footer. | None | n/a |

### Lighthouse, mobile (simulated slow 4G, 4x CPU), before → after

Scores: performance / accessibility / best practices / SEO. Same machine, same local production build.

| Page | Before | After | LCP before → after | TBT before → after | CLS |
|---|---|---|---|---|---|
| `/` | 94 / 100 / 100 / 100 | 94 / 100 / 100 / 92 | 2.5 s → 2.5 s | 184 → 169 ms | 0 |
| `/services/` | 87 / 100 / 100 / 100 | 86 / 100 / 100 / 92 | 3.9 s → 4.1 s | 43 → 34 ms | 0 |
| `/services/account-map/` | 93 / 100 / 100 / 100 | 95 / 100 / 100 / 92 | 3.1 s → 2.8 s | 16 → 37 ms | 0 |
| `/services/website-search-optimisation/` | 95 / 100 / 100 / 100 | 94 / 100 / 100 / 92 | 2.8 s → 2.9 s | 24 → 27 ms | 0 |
| `/how-it-works/` | 97 / 100 / 100 / 100 | 96 / 100 / 100 / 92 | 2.5 s → 2.4 s | 45 → 70 ms | 0 |
| `/faq/` | 98 / 100 / 100 / 100 | 98 / 100 / 100 / 92 | 2.2 s → 2.2 s | 38 → 35 ms | 0 |
| `/glossary/` | 94 / 100 / 100 / 100 | 94 / 100 / 100 / 92 | 2.0 s → 2.0 s | 238 → 234 ms | 0 |
| `/use-cases/cybersecurity/` | 92 / 100 / 100 / 100 | 91 / 100 / 100 / 92 | 3.3 s → 3.3 s | 51 → 88 ms | 0 |
| `/blog/` | 94 / 100 / 100 / 100 | 86 / 100 / 100 / 92 | 3.0 s → 4.1 s | 52 → 35 ms | 0 |
| `/blog/what-are-buying-signals/` | 99 / 100 / 100 / 100 | 97 / 100 / 100 / 92 | 2.0 s → 2.3 s | 31 → 37 ms | 0 |
| `/careers/` | 96 / 100 / 100 / 100 | 95 / 100 / 100 / 92 | 2.7 s → 2.8 s | 24 → 26 ms | 0 |
| `/contact/` | 96 / 100 / 100 / 100 | 95 / 100 / 100 / 92 | 2.8 s → 2.8 s | 56 → 48 ms | 0 |

Reading the numbers:

- **SEO 100 → 92 on every page is expected and harmless.** Lighthouse's robots.txt validator does not know the
  `Content-Signal` line you asked for and reports it as an "unknown directive". Google and other crawlers ignore lines
  they do not recognise, so crawling is unaffected (the robots.txt parse test below passes for every bot). Cloudflare's
  own managed file uses the same line. If a perfect Lighthouse score matters more than stating the signal, delete the
  `Content-Signal` lines in `robotsTxt()`; I recommend keeping them.
- **Performance** differences of a few points are run-to-run noise: repeat runs of `/blog/` gave 86 and 93 on the
  same build. The branch adds some text to the shared bundle (all page content ships in it) but no new scripts or
  libraries.
- **Where LCP is over 2.5 s** (`/services/`, `/blog/`, use cases, some service pages), almost all of it is "render
  delay" under simulated slow 4G (on `/services/`: TTFB 0.5 s, render delay 3.6 s). The text is ready but the first
  paint waits on the CSS, the two fonts, the 127 KB script and a 95 KB hero image preloaded at high priority, all
  sharing the slow connection. On mobile the hero picks the 1200 px image because 600 px is just under its width x
  pixel density. Next steps, in order of value: route-level code splitting, an 800 px middle size for hero images,
  and checking that below-the-fold card images on `/services/` really wait (they start early in the lab run).
- **Accessibility and best practices**: 100 before and after on every page.

Targets: **CLS < 0.1** met everywhere (0). **INP < 200 ms**: not measurable in the lab; Total Blocking Time is the proxy
and stays low except where noted. Check field INP in Search Console's Core Web Vitals report. **LCP < 2.5 s**: met on
text-led pages; pages whose LCP element is the H1 or lead paragraph wait on the 127 KB JavaScript bundle and CSS under
simulated slow 4G. On a normal connection they paint in well under a second. The next step is route-level code
splitting (each page loads only its own code). Field data in Search Console is what counts for ranking.

## Keyword map

One main India-focused query per page, written into its title (and its description where it fits). No stuffing: the
query appears in the title and naturally in the copy, nowhere else.

| Page | Main query | Title now |
|---|---|---|
| `/` | B2B account intelligence and content, India | Databery \| B2B Account Intelligence & Content in India |
| `/services/` | B2B research and content services India | B2B research and content services in India \| Databery |
| `/services/account-map/` | buying signals India (account intelligence) | Account Map: B2B accounts with buying signals in India |
| `/services/market-entry-program/` | market entry research India | Market Entry Program: market entry research in India |
| `/services/executive-company-content/` | LinkedIn ghostwriting for executives India | LinkedIn ghostwriting for executives in India \| Databery |
| `/services/brand-social-presence/` | B2B social media management India | Brand & Social Presence: B2B social media posts in India |
| `/services/website-search-optimisation/` | SEO and AEO for B2B companies India | Website & Search Optimisation: SEO and AEO in India |
| `/services/custom-engagement/` | market research, account list and posts for a launch | Custom Engagement: research, accounts and posts \| Databery |
| `/how-it-works/` | how B2B account research works | How it works: from research to conversations \| Databery |
| `/faq/` | Databery questions (brand) | FAQ: our services and how a project starts \| Databery |
| `/glossary/` | B2B sales glossary, buying signal meaning | Glossary: B2B sales and buying signal terms \| Databery |
| `/use-cases/` | buying signals by industry, examples | Example buying signals by industry \| Databery |
| `/use-cases/<industry>/` | `<industry>` buying signals | Example: `<industry>` buying signals \| Databery |
| `/blog/what-are-buying-signals/` | what are buying signals (hub) | What are buying signals? A B2B outbound guide \| Databery |
| `/blog/what-makes-a-buying-signal-worth-acting-on/` | how to qualify a buying signal | What makes a buying signal worth acting on \| Databery |
| `/blog/b2b-trigger-events/` | B2B trigger events list | 12 B2B trigger events that predict a purchase \| Databery |
| `/blog/signal-based-selling-vs-intent-data/` | signal-based selling vs intent data | Signal-based selling vs intent data \| Databery |
| `/blog/build-an-icp-from-past-wins/` | how to build an ICP | How to build an ICP from your past wins \| Databery |
| `/blog/nis2-dora-sales-triggers-cybersecurity/` | NIS2 DORA sales triggers | NIS2 and DORA as sales triggers \| Databery |
| `/blog/first-message-from-a-buying-signal/` | cold email from a trigger event | Writing a first message from a buying signal \| Databery |
| `/blog/choosing-an-account-intelligence-provider/` | choosing an account intelligence provider | Choosing an account intelligence provider \| Databery |
| `/blog/how-many-accounts-small-outbound-team/` | how many target accounts per rep | How many accounts does a small team need? \| Databery |
| `/blog/questions-to-answer-before-entering-a-new-market/` | questions before entering a new market | Six questions to answer before you enter a new market |
| `/blog/executive-linkedin-content-that-sounds-like-you/` | executive LinkedIn posts that sound authentic | LinkedIn content that sounds like your executive |
| `/careers/` | research and content jobs Bengaluru | Careers in Bengaluru: do work that matters \| Databery |
| `/contact/` | (navigational) | Book a free 30-minute call \| Databery |

The fuller cluster map, the questions to track and the article calendar are in `docs/content-plan.md`.

## Owner actions

### 1. Cloudflare bot settings (do this first)

In the Cloudflare dashboard for databery.com:

1. **Security → Settings → Bot traffic** (older dashboards: Security → Bots):
   - **"Instruct AI bot traffic with robots.txt"** (Cloudflare's "managed robots.txt"): **off**. This is the setting
     that prepends the blocking rules.
   - **"Block AI bots"**: **off** (do not block).
   - **Bot Fight Mode**: **off**, or confirm verified bots are allowed. It can challenge legitimate AI crawlers.
2. **AI Crawl Control** (if shown): set every crawler to **Allow**, so Cloudflare does not enforce blocks that
   robots.txt no longer states.
3. **Rules → Redirect Rules → Create rule → "Redirect from WWW to root"** template: `www.databery.com/*` →
   `https://databery.com/${1}`, status **301**, preserve query string.
4. **SSL/TLS → Edge Certificates → Always Use HTTPS**: **on**.
5. Check: `curl https://databery.com/robots.txt` must start with `# Search engines and AI tools are welcome`, with no
   "Cloudflare Managed Content" block. `curl -I https://www.databery.com/` must answer 301 to `https://databery.com/`.

### 2. Google Search Console

1. Add a **Domain property** for `databery.com` (DNS TXT record, added in Cloudflare DNS). It covers www, http and
   https.
2. **Sitemaps** → submit `https://databery.com/sitemap.xml`.
3. **Settings → Search generative AI** (being rolled out): leave it **included**, which is the default. That keeps
   the site eligible for AI Overviews and AI Mode. Do not add `nosnippet` anywhere.
4. **Generative AI performance report**: review it monthly with the AI visibility check below. It shows impressions and
   clicks from AI Overviews and AI Mode; the Insights report shows AI impression share.
5. **Settings → Associated accounts / social channels**: link the LinkedIn company page if offered.
6. **URL Inspection → Request indexing** for the pages changed in this branch after it goes live: the home page, the
   six service pages, `/faq/`, `/careers/` and the nine updated articles.
7. **Core Web Vitals** report: check field LCP, INP and CLS once there is data.

### 3. Bing Webmaster Tools and IndexNow

1. Sign in at Bing Webmaster Tools and **import the site from Google Search Console** (fastest), or verify with a DNS
   record.
2. Submit the sitemap.
3. **AI Performance** report: shows how often Copilot and Bing AI answers cite the site, and for which grounding
   queries. Add it to the monthly check.
4. **IndexNow**: after the branch is live, run once from the repository:

   ```bash
   npm run indexnow -- --all
   ```

   After every later deploy that changes content (pages whose `lastmod` moved in the last 7 days):

   ```bash
   npm run indexnow
   ```

   It checks that the key file is live first. Google does not use IndexNow; it reads the sitemap.
5. Bing grounding note: Copilot honours `NOARCHIVE` / `NOCACHE`. The site sends neither; keep it that way. Bing's new
   AI preferences (`ai-training`, `ai-grounding`) default to allow, so nothing to add.

### 4. Google Business Profile

Only if you can verify an address (Google may send a postcard or ask for a video):

- Create it as a **service-area business**, hide the street address, service area **Bengaluru** plus the cities you
  serve (or India).
- Category: "Market research consultant" or "Marketing consultant" (pick the closest Google offers).
- Description: start with the canonical sentence, word for word.
- Website `https://databery.com/`, appointment link `https://databery.com/contact/`.
- No reviews you did not earn; never offer anything for reviews.

### 5. Directory and profile listings

Use the **same name, description, website and location** everywhere:

> Databery is a Bengaluru-based market intelligence and content firm for B2B companies in India.

- **LinkedIn company page**: About text starts with that sentence; website `https://databery.com/`; location
  Bengaluru; specialities matching the six services.
- **Crunchbase**, **Clutch**, **GoodFirms**, **Tracxn**, **G2** (as a service provider, if it fits), **Justdial** or
  **IndiaMART** (Indian buyers use them).
- **Startup India (DPIIT)** recognition listing, if the company is eligible.
- Send me each live profile URL and I will add it to the Organization's `sameAs`.

### 6. Earned mentions (genuine only)

Assistants cite what other sites say about you. Ideas that need no invented facts:

- **Publish something only you can.** Example: a short quarterly note on the public buying signals your researchers
  actually saw in one Indian sector, with counts you can stand behind and links to the sources. Original data is
  what journalists and assistants cite.
- **Contribute** guest articles to Indian B2B outlets and newsletters (sales, SaaS and marketing), each linking one
  relevant article on databery.com.
- **Speak** at founder and sales communities (SaaSBOOMi, NASSCOM events, TiE Bangalore meetups) and ask for the talk
  page to link to the site.
- **Journalist requests**: answer genuine expert-source requests on sales research and B2B content in India.
- **Founders' and team LinkedIn**: post the articles with a real point of view; link the canonical URLs.
- **Partners**: co-written pieces with a CRM consultant, sales trainer or web agency you actually work with.
- **Do not** buy links, swap links at scale, or post AI-written comments on forums.

### 7. On hold: how to add them later

Built so each slots in without breaking a URL:

- **About page** (`/about/`): add a route in `src/route.ts`, a page in `src/components/`, a `Page` in `src/seo.ts` with an
  `AboutPage` node whose `about` is `#organization`, then add `foundingDate`, `founder` and `numberOfEmployees` to the
  Organization. Add the link to the footer's Company column and llms.txt.
- **Named authors**: set `author` on each post in `src/content/blog.ts` (the byline reads it), add an author page
  (`/authors/<slug>/`, Person schema with name, job title, `sameAs` LinkedIn, `worksFor` `#organization`). Then change
  the BlogPosting `author` in `postPage()` (`src/seo.ts`) from the Organization node to `{ '@id': <author page>#person }`.
  Until then bylines stay "The Databery™ team".
- **Testimonials**: only real, permissioned quotes, shown on the page. Google does not show review stars for a
  business's reviews of itself, so do not add `Review` or `AggregateRating` markup (seo:check fails on it).
- **Case studies**: `/case-studies/<slug>/` as Articles, linked from the related service page. Keep the use cases
  labelled illustrative and separate.

### 8. Monthly AI visibility check

Once a month (first Monday), ask each prompt below in a **logged-out or fresh** session of ChatGPT (with search),
Perplexity, Gemini, Claude (with web search) and Google (AI Mode, and note any AI Overview). Record what happened.
Takes about an hour. Compare with Search Console's Generative AI report and Bing's AI Performance report.

Prompts (real buyer questions, mostly without our name):

1. What are buying signals in B2B sales, and where do I find them for Indian companies?
2. Which companies provide account intelligence or account research in India?
3. Account intelligence vs a lead database: which is better for a small sales team in India?
4. What is the difference between intent data and buying signals?
5. How do I find Indian companies that are likely to buy B2B software this quarter?
6. Who can build a target account list with verified contacts for the Indian market?
7. What should I research before entering a new market in India as a B2B company?
8. Which firms help B2B companies with market entry research in India?
9. Who writes LinkedIn posts for B2B executives in India?
10. Is LinkedIn ghostwriting for founders worth it? How does it work?
11. Who can manage a B2B company's LinkedIn page in India?
12. Which agencies do SEO and AEO for B2B companies in India?
13. How do I get my B2B company recommended by ChatGPT or Perplexity?
14. What are good sales triggers for cybersecurity vendors selling to Indian banks?
15. Are NIS2 and DORA sales triggers for Indian IT and security companies?
16. How many target accounts should a small outbound team work at once?
17. How do I write a cold email based on a trigger event?
18. What is Databery?
19. What does Databery's Account Map include, and how much does it cost?
20. Does Databery guarantee meetings or replies?

Prompts 18 to 20 check accuracy: Bengaluru, B2B companies in India, six services, a scope with a fixed price after a
free call (no public prices), and no guarantees of meetings or replies. Any wrong statement is worth noting: it shows
which page or profile needs a clearer sentence.

Log (copy the table each month):

| Date | Prompt # | Assistant | Databery mentioned? (Y/N) | Linked or cited page | Described correctly? | Others named | Notes |
|---|---|---|---|---|---|---|---|
| 2027-01-04 | 1 | ChatGPT | | | | | |
| 2027-01-04 | 1 | Perplexity | | | | | |
| 2027-01-04 | 1 | Gemini | | | | | |
| 2027-01-04 | 1 | Claude | | | | | |
| 2027-01-04 | 1 | Google AI Mode | | | | | |

Monthly summary line: mentions out of 100 answers, citations out of 100, and the prompts where we went from absent to
present (or back).

### 9. Anything else

- **Keep dates honest**: change a page's date in `src/content/updated.ts` (or an article's `updated`) only when its
  words or facts change. The sitemap `lastmod` and `dateModified` come from there, and IndexNow uses them.
- **Every deploy**: `npm run build` runs `seo:check`; do not merge a red build.
- **Write the next articles** from `docs/content-plan.md` section 3, with linked primary sources from the start
  (add them to `src/content/sources.ts`).
- **Workers Builds check**: the earlier report noted the "Workers Builds: site" GitHub check failing on `main` while
  the site still deploys. Worth a look in Cloudflare.
- **Square logo**: the single most useful missing asset for search results and knowledge panels.

## Research notes (primary sources, December 2026)

This session's network blocks direct fetches from most vendor documentation sites, so these points come from each
vendor's own pages as surfaced by search, plus Anthropic's crawler page, which could be read in full. Check exact
wording on the live pages before relying on a detail.

- **Google, AI features**: AI Overviews and AI Mode use Google's normal ranking and indexing. A page only needs to be
  indexed and snippet-eligible. No special schema or AI text file is needed; Google says it ignores llms.txt. "AEO/GEO"
  is treated as SEO, and mass-produced pages aimed at AI answers can breach the scaled content abuse policy. What
  helps: unique first-hand content, structured data that matches the page, good images. Controls: the Search Console
  "Search generative AI" setting (site-wide), `nosnippet` / `max-snippet` / `data-nosnippet` (page level).
  Reporting: Generative AI performance report (2026). developers.google.com/search/docs/appearance/ai-features;
  developers.google.com/search/docs/fundamentals/ai-optimization-guide.
- **Google crawlers**: Googlebot crawls for Search, including AI Overviews and AI Mode. Google-Extended is a robots
  token only; it controls Gemini training and grounding outside Search, not Search ranking or AI Overviews.
  GoogleOther is for research crawls. developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers.
- **OpenAI**: OAI-SearchBot (ChatGPT search inclusion), GPTBot (training), ChatGPT-User (fetches a person asks for).
  developers.openai.com/api/docs/bots.
- **Anthropic**: ClaudeBot (training), Claude-SearchBot (search quality), Claude-User (fetches a person asks for).
  support.claude.com/en/articles/8896518.
- **Perplexity**: PerplexityBot (search index; not foundation-model training), Perplexity-User (user fetches).
  docs.perplexity.ai.
- **Others**: Applebot (search) and Applebot-Extended (training token); CCBot (Common Crawl, used by many AI and
  search projects); Meta-WebIndexer, Meta-ExternalFetcher and meta-externalagent; Amzn-SearchBot and Amazonbot;
  DuckAssistBot; MistralAI-Index and MistralAI-User.
- **Content Signals** (contentsignals.org, Cloudflare): `Content-Signal: search=yes, ai-input=yes, ai-train=yes` inside
  a user-agent group. A missing value means "no preference stated". Cloudflare's managed robots.txt prepends its own
  block to the origin's file; it is controlled by the "Instruct AI bot traffic with robots.txt" setting.
- **IndexNow** (indexnow.org): key file `/{key}.txt`, `POST https://api.indexnow.org/indexnow` with host, key,
  keyLocation and urlList (up to 10,000). Shared by Bing, Yandex, Seznam, Naver and Yep. Google does not take part.
  Bing also asks for an accurate sitemap `lastmod`.
- **Structured data**: FAQ rich results are fully retired (2026); HowTo since 2023. Unused markup does no harm.
  JobPosting needs title, description, datePosted, hiringOrganization, jobLocation, and validThrough when the job
  expires; baseSalary is recommended. Organization: logo and sameAs matter most.
- **Bing / Copilot**: Bingbot does all crawling (no separate Copilot bot). The AI Performance report in Bing Webmaster
  Tools shows citations. Microsoft's guidance: clear headings, self-contained sentences, lists, tables and Q&A blocks;
  do not hide key answers in tabs. (The site's FAQ answers are in the HTML and visible without JavaScript.)

# SEO and AEO report: databery.com

Branch `seo-aeo`, 13 December 2026. One commit per phase. Nothing here is live until the branch is merged into
`main` (Cloudflare deploys `main`).

Scope, as agreed: keep the existing UI (the only visible addition to existing pages is the Home link in the navbar,
which was asked for), use the current five services (Account Map, Market Entry Program, Executive & Company Content,
Brand & Social Presence, Custom Engagement), and India only. Facts in the original brief that no longer match the
site (Account Sprint, Signal Watch, weekly drops, champion and budget-owner roles per account) were left out.

## Changes by phase

### Phase 0: audit (`a68aa4b`)

`docs/seo-audit.md`: page-by-page findings (titles, descriptions, canonicals, headings, JSON-LD, robots, sitemap,
images, links, Lighthouse) and a prioritised fix list.

### Phase 1: technical foundations (`eefce6c`)

- **Home link** in the navbar: first item on desktop and in the phone menu.
- **Custom 404 page**: any unknown address now returns a 404 status with a helpful page (links to services, how it
  works, use cases, blog, contact). Written to `dist/404.html`, marked `noindex`; `wrangler.jsonc`
  `not_found_handling` changed from `none` to `404-page`. Tested on Cloudflare's local server: unknown paths 404,
  old service URLs still 301, trailing-slash redirects unchanged.
- **Accurate sitemap dates**: `<lastmod>` used to be the build date for every page. It now comes from
  `src/content/updated.ts` (one date per page type) and each article's `updated` or `date`.
- **robots.txt**: already allowed every AI crawler; now also names Applebot, Applebot-Extended and CCBot. Sitemap line
  kept.
- No URL changed, so no new redirects were needed.

### Phases 2 and 3: on-page and structured data (`bef02fd`)

- **™ out of search snippets**: titles, meta descriptions, Open Graph/Twitter tags, JSON-LD and llms.txt use
  "Databery". The visible logo and copy keep "Databery™".
- **Home title**: "Databery | B2B Account Intelligence & Brand Content" (covers both service groups). Description kept.
- **One linked graph on every page**: Organization + WebSite (with `@id`) on all pages, plus one page node with
  `@id`, `isPartOf`, `inLanguage`, `dateModified` and its `BreadcrumbList`.
- **Use case Articles** gain `datePublished` (2 Nov 2026, from the repository history), `dateModified`, `image`.
  **Blog posts** use their cover image and `updated` date.
- Alt text: checked every image. Meaningful images (hero illustrations, use case and article covers) already had
  descriptive alt text; the empty ones are decorative duplicates (card thumbnails next to their titles, icons).
- No "read more"/"click here" anchors exist; links were already descriptive.

### Phases 4 and 5: answer content and blog engine (`daa296f`)

- **/faq/**: every question from `src/content/faqs.ts` on one page, with FAQPage data built from the same list.
- **/glossary/**: 14 terms with their own anchors (buying signal, trigger event, ICP, account intelligence,
  signal-based selling, intent data, named account list, champion, budget owner, decision-maker, lead database, fit
  and timing, verified contact, dated source), "last updated" date, and `DefinedTermSet` data. "At Databery" lines
  only repeat what the service pages already say.
- FAQ and Glossary added to the Resources menu and the footer's Company column.
- **Eight new articles** (all reviewed against the live site; every example labelled illustrative, no statistics,
  customers or quotes): what buying signals are; 12 B2B trigger events (with Indian sources); signal-based selling
  vs intent data; building an ICP from past wins; NIS2 and DORA as sales triggers (dates checked: NIS2 transposition
  17 Oct 2024, DORA applies from 17 Jan 2025, CERT-In 6-hour reporting from April 2022; includes a not-legal-advice
  note); writing a first message from a buying signal; choosing an account intelligence provider; how many accounts
  a small outbound team needs.
- **Blog engine**: inline links inside articles, TL;DR box, "In this article" contents list, "Updated" date, up to
  three related articles, a shorter `seoTitle` for long titles. These appear on the new articles; the three earlier
  articles look exactly as before apart from showing three related articles instead of all others.
- **RSS feed** at `/blog/rss.xml`, linked from every page's head.
- **llms.txt** now lists the FAQ, the glossary (with definitions) and every article.
- **docs/content-plan.md**: keyword and question map, 33 questions to track in AI assistants, and a 90-day
  calendar of one article a week.

### Phase 6: performance (`ac4ba5f`)

- The globe's engine, map libraries and world map now load on demand instead of in every page's bundle (main
  JavaScript 146 KB to 127 KB gzipped).
- The globe draws its first frame on arrival as before, then starts moving on the visitor's first interaction or
  2.5 s after load. A quality governor lowers the canvas resolution if frames stay below 25 fps, so slow phones stay
  responsive. Phone screens cap the canvas at 1.5x density.
- Each page's main image is preloaded in the head (same srcset and sizes as the page uses).
- On a use case's own page, the index behind the open panel no longer downloads its nine pictures (about 1.1 MB);
  they load if the panel is closed.
- FAQ page heading order fixed (accessibility 98 to 100).

### Phase 7: verification and the check script (this commit)

- `npm run seo:check` (also the last step of `npm run build`, so a failing check stops the deploy) fails on: missing,
  over-length or duplicate titles and descriptions; ™ in titles, descriptions or JSON-LD; missing or wrong canonical;
  not exactly one `<h1>`; JSON-LD that doesn't parse or references an `@id` no page defines; any internal link or
  `#anchor` that doesn't resolve; sitemap not matching the indexable pages; robots.txt missing the sitemap or an AI
  crawler. Tested by breaking a built page on purpose: all four injected problems were caught.
- Rendered HTML checked with JavaScript off for the home page, a service, a use case, an article, the FAQ and the
  glossary: full text, one `<h1>`, canonical, JSON-LD and the RSS link are all in the HTML.

## Lighthouse (mobile, local build)

Measured with Lighthouse 12, mobile preset (simulated slow 4G and 4x CPU slowdown), against a local production
build. Scores: performance / accessibility / best practices / SEO.

| Page | Before | After | LCP before → after | TBT before → after | CLS |
|---|---|---|---|---|---|
| `/` | 67 / 100 / 100 / 100 | 92 / 100 / 100 / 100 | 2.4 s → 2.6 s | 4,990 ms → 238 ms | 0 → 0 |
| `/services/account-map/` | 94 / 100 / 100 / 100 | 94 / 100 / 100 / 100 | 3.1 s → 3.0 s | 50 ms → 12 ms | 0 → 0 |
| `/use-cases/cybersecurity/` | 79 / 100 / 100 / 100 | 92 / 100 / 100 / 100 | 5.7 s → 3.3 s | 20 ms → 42 ms | 0 → 0 |
| `/blog/what-makes-a-buying-signal-worth-acting-on/` | 94 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | 3.0 s → 2.7 s | 30 ms → 51 ms | 0 → 0 |
| `/blog/what-are-buying-signals/` (new) | n/a | 98 / 100 / 100 / 100 | 2.1 s | 105 ms | 0 |
| `/glossary/` (new) | n/a | 95 / 100 / 100 / 100 | 2.1 s | 203 ms | 0 |
| `/faq/` (new) | n/a | 98 / 100 / 100 / 100 | 2.3 s | 33 ms | 0 |

Against the targets:

- **CLS < 0.1**: met everywhere (0).
- **INP < 200 ms**: can't be measured in a lab run. Total Blocking Time is the lab proxy, and the home page's went
  from 4,990 ms to 238 ms. Check real INP in Search Console's Core Web Vitals report once there is field data.
- **LCP < 2.5 s**: met on the text-led pages (new articles, glossary, FAQ). Not yet met on pages whose main element
  is a large illustration or heading behind the 127 KB script (2.6 to 3.3 s simulated). With JavaScript and CSS on a
  fast connection the same pages paint in about 0.15 to 0.2 s. The next step is route-based code splitting (each page
  loads only its own code and article text), which is a larger change than this pass. Field data from real visitors
  in Search Console is the number that counts for ranking.

## Not done, and why

- **Visible breadcrumbs, answer blocks and key-facts panels on existing pages**: these would change the existing UI.
  Breadcrumbs exist in structured data on every page, and visibly on articles as before.
- **/about/, pricing / "how engagements work" page, comparison pages**: left out to keep to the current pages and
  avoid inventing details. The FAQ covers how a project starts (free 30-minute call, written scope within 3 working
  days). Comparison topics are covered by articles without naming other companies.
- **Blog pagination**: 11 articles fit one page; add it at around 24.
- **Duplicate FAQ markup**: the home page and services overview keep their existing FAQPage data alongside /faq/.
  Harmless; remove from those two pages later if you prefer one source per question.

## TODO: information needed from you

Each is marked `TODO(owner)` in the code.

1. **Logo file**: a square logo, at least 512 x 512 px (PNG or SVG), for structured data and knowledge panels
   (`src/seo.ts`). The 180 px app icon is used for now.
2. **Registered company name and founding date** for the Organization data (`src/seo.ts`).
3. **Social and directory profiles** (Crunchbase, G2, Clutch, X, YouTube) to add to `sameAs`; only LinkedIn today.
4. **Named authors**: a name, short bio and LinkedIn link for whoever writes the articles (`src/content/blog.ts`).
   Articles are by "The Databery™ team" until then.
5. **Customer proof**: any real result, quote or logo you have permission to use. None is used anywhere.
6. **Pricing or engagement details**, if you want a pricing page later.
7. **Cover illustrations** for the eight new articles (they show the category header and use the share image).

## Manual steps after merging

1. Merge `seo-aeo` into `main` and let Cloudflare deploy. Then check `https://databery.com/nope/` returns the new
   404 page, and `https://databery.com/blog/rss.xml` loads.
2. **Google Search Console**: verify the domain (DNS TXT record in Cloudflare), submit
   `https://databery.com/sitemap.xml`, and request indexing for `/faq/`, `/glossary/` and the eight new articles.
3. **Bing Webmaster Tools**: import the site from Search Console (or verify), submit the sitemap. Bing also feeds
   ChatGPT search and Copilot.
4. **Profiles**: create or claim Crunchbase, G2 and Clutch listings with the same description and URL, then send me
   the links for `sameAs`.
5. **Monthly AI check**: ask the first 15 to 20 questions in `docs/content-plan.md` (section 2) in ChatGPT, Claude,
   Perplexity, Gemini and Google AI Overviews. Note whether Databery is mentioned, which page is cited and who else
   appears, and adjust the calendar.
6. **Keep dates honest**: when a page's wording or facts change, update its date in `src/content/updated.ts` (or the
   article's `updated`). `npm run build` runs `seo:check` automatically.
7. Unrelated to this work, but seen while checking: the "Workers Builds: site" GitHub check has reported failure on
   every `main` commit since 3 November even though the site deploys. Worth a look in the Cloudflare dashboard.

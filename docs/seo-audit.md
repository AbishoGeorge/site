# SEO and AEO audit: databery.com

Audited 13 Dec 2026 on branch `seo-aeo` (from `main` at `0b7211c`, plus the hero chip removal). Method: `npm run build`,
then every URL in `dist/sitemap.xml` loaded in Chromium **with JavaScript off** (what a crawler that does not run JS
sees), plus a read of the source, `public/_headers`, `public/_redirects`, `wrangler.jsonc` and a Lighthouse run
(mobile, simulated throttling) on four representative pages.

## Scope decisions (from the owner, 13 Dec)

- **Service lineup:** the brief's lineup (Ready-to-Buy Program, Account Sprint, Signal Watch, ICP & Trigger Discovery,
  Market Entry Research) is outdated. The site's current five services from the finalised deck stay: Account Map,
  Market Entry Program, Executive & Company Content, Brand & Social Presence, Custom Engagement. The old service URLs
  already 301 to the new ones (`public/_redirects`). Facts tied only to the old lineup (Account Sprint 7 to 10 days,
  Monday drops and Thursday digest, Signal Watch for 50 to 200 accounts, "first outreach message", decision
  maker/champion/budget owner roles) are **not** used.
- **Market:** India only, as now (`areaServed` India, "B2B companies in India", based in Bengaluru).
- **UI:** no changes to the existing UI beyond what is necessary. A Home link in the navbar was requested. New pages
  reuse the existing components and styles.

## Summary

The site is in better shape than the brief assumed. Every page is prerendered to full HTML (content does not depend
on JS), every page has exactly one H1, a unique title, a unique description and a canonical, JSON-LD is present on
every page, AI crawlers are explicitly allowed, and a sitemap and llms.txt are generated at build time. The problems
are narrower:

1. **Home page main-thread blocking (Lighthouse TBT 4,990 ms on mobile)** from the hero globe's start-up work. This is
   the one serious Core Web Vitals risk (INP).
2. **Use case pages' LCP 5.7 s**: the hero illustration is the LCP element; it is eager but has no fetch priority and
   sits in the use case overlay, which renders over the index page.
3. **The trademark sign in titles, meta and `og:site_name`** (`Databery™`) on 23 of 25 pages.
4. **No custom 404 page**: unknown URLs get Cloudflare's bare 404 (`wrangler.jsonc` `not_found_handling: "none"`).
5. **Thin AEO surface**: no glossary, no standalone FAQ page, three blog posts, use case Articles without dates, the
   WebSite entity only on the home page.

## Findings

### Titles, descriptions, canonical, Open Graph, Twitter (`src/seo.ts`)

| Check | Result |
| --- | --- |
| Title present and unique | 25/25 pages, no duplicates |
| Title over 60 characters | none (four are exactly 60: `/services/account-map/`, `/services/market-entry-program/`, `/services/executive-company-content/`, plus `Databery™` counts as 9 chars) |
| Description present and unique | 25/25, no duplicates |
| Description over 155 characters | none (longest 154, `/use-cases/healthcare/`) |
| Canonical | 25/25, absolute HTTPS, trailing slash, self-referencing |
| Open Graph and Twitter | full set on every page (`headTags()` in `src/seo.ts`); one shared image `public/og-image.png` (1200x630) |
| ™ in title | 23 pages (all but the two blog posts whose titles are too long for the brand suffix) |
| ™ in description | `/`, `/contact/`, `/careers/`, `/blog/` |
| ™ elsewhere | `og:site_name`, `og:image:alt`, `twitter:image:alt` on every page; FAQ question "What services does Databery™ offer?" (`src/content/faqs.ts`) |
| Home title | `Databery™ \| Know who to reach. Know what to say.`: brand first, no keyword |

### Headings

- Exactly one H1 on every page (checked in the rendered HTML; the build also asserts it for the home page in
  `scripts/prerender.mjs`).
- Home H1 renders as clean text: "Know who to reach. Know what to say." (`src/components/home/Hero.tsx`; the swash
  is an `aria-hidden` SVG, no line-break markup, no animation on the text).
- H1s are slogan-style on some pages ("Let's talk." on `/contact/`, "Do work that matters." on `/careers/`, "Where
  does your team need support?" on `/services/`). They are not keyword-bearing, but changing visible headings is out
  of scope (no UI changes). The titles and descriptions carry the keywords instead.
- H2/H3 order is logical on the pages checked; the footer column titles are H2s on every page (`src/components/Footer.tsx`),
  which is acceptable.

### Structured data (`src/seo.ts`)

Present on every page as one `@graph`: Organization everywhere; WebSite (home only); Service x5 (home and each
service page); FAQPage (home: 5 questions, `/services/`: 10); CollectionPage (`/services/`, `/use-cases/`); HowTo
(`/how-it-works/`); ContactPage; JobPosting (`/careers/`); Blog and BlogPosting; Article (use cases); BreadcrumbList
on every inner page. All blocks parse as JSON.

Gaps:
- FAQ text and markup already come from one source (`src/content/faqs.ts`), so they cannot drift. Good.
- WebSite is only on the home page; inner pages cannot reference it with `isPartOf`.
- Use case `Article` has no `datePublished`/`dateModified` (required for article rich results) and no `image`.
- Organization `logo` is `apple-touch-icon.png` (a 180 px icon). **TODO:** a proper square logo file (at least
  112x112, ideally SVG or 512 px PNG) for the logo property.
- `HowTo` on `/how-it-works/`: Google retired HowTo rich results in 2023. Harmless, kept.

### robots.txt, sitemap.xml, llms.txt (generated by `src/seo.ts`, written by `scripts/prerender.mjs`)

- robots.txt explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot,
  PerplexityBot, Perplexity-User, Google-Extended, Googlebot, Bingbot, and `*` (which covers CCBot); only `/api/` is
  disallowed; Sitemap line present. **No AI crawler is blocked.**
- sitemap.xml lists all 25 indexable pages, but every `lastmod` is the build date, which is not accurate (it changes
  on every deploy even when the page did not).
- llms.txt exists and is accurate to the current deck.

### Marquee / duplicated use case list

- The brief describes a marquee that renders the use case list twice. **It no longer exists**: the 12 Dec refresh
  removed it. The rendered HTML has no duplicated, `aria-hidden` link or heading copies (0 found on any page).

### FAQ, About and Use cases as anchors

- `/use-cases/` is already a real page, with a page per use case.
- FAQ: five questions on the home page (`#faq`) and ten on `/services/#faq`. There is **no `/faq/` page**; llms.txt
  links to `/services/#faq`.
- About: "Who we are" is a home page section only (`src/components/home/WhoWeAre.tsx`). No `/about/` page.

### Images

- All images are WebP, with `width` and `height` set (no layout shift; CLS 0 on every page tested).
- Below-the-fold images are `loading="lazy"`.
- Images with empty `alt` (decorative): the paper-craft icons, the coffee table photo behind the closing CTA, the
  post card covers (the card title names the article), and the use case hero illustrations
  (`/img/scenes/16-bank-security.webp` to `24-erp-migration.webp`, except 24). The use case and blog hero
  illustrations carry meaning and should get descriptive alt text.
- `/img/` totals 4.5 MB on disk across all pages; individual hero images are 100 to 180 KB with `-sm` variants
  served through `srcset`. Acceptable.

### Render-blocking resources, fonts, JS

- One CSS file (59 KB raw) and one JS bundle (383 KB raw, about 120 KB gzipped) plus the world map chunk (106 KB,
  loaded only by the globe).
- Fonts are self-hosted variable WOFF2 with `unicode-range` subsets; the two Latin files are preloaded
  (`headTags()`), with metric-matched fallbacks (no visible swap shift).
- No third-party scripts besides Cloudflare's Web Analytics beacon.

### Core Web Vitals (Lighthouse 12, mobile, simulated throttling, local preview)

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 67 | 100 | 100 | 100 | 2.4 s | 0 | **4,990 ms** |
| `/services/account-map/` | 94 | 100 | 100 | 100 | 3.1 s | 0 | 50 ms |
| `/use-cases/cybersecurity/` | 79 | 100 | 100 | 100 | **5.7 s** | 0 | 20 ms |
| `/blog/what-makes-a-buying-signal-worth-acting-on/` | 94 | 100 | 100 | 100 | 3.0 s | 0 | 30 ms |

- Home TBT comes from `src/components/globe/GlobeEngine.ts`: on start it parses the world map, rasterises it to a
  1440x720 canvas and samples about 60,000 dots, then draws every frame. Under 4x CPU throttling these become long
  tasks. Risk: poor INP on mid-range phones.
- Use case LCP: the hero illustration (`src/components/usecases/UseCasePage.tsx`) is the LCP element; eager, but
  without `fetchpriority="high"`, and the page also loads the index page's images behind the overlay.
- Reduced motion: the globe already slows to a near stop under `prefers-reduced-motion`; the HTML around it uses CSS
  animations that the global reduced-motion rule turns off.

### Internal links, redirects, trailing slashes, 404

- No broken internal links across all 25 pages (the only off-sitemap links are `/contact/?service=<id>`, which
  resolve). Anchor text is descriptive (no bare "learn more"); "See what's included" on blog posts sits under the
  service name heading.
- Trailing slashes are consistent: every internal link and canonical ends in `/`; Cloudflare's
  `html_handling: "auto-trailing-slash"` redirects the slashless form.
- `public/_redirects` keeps the retired service URLs working (301).
- **404:** no custom page; `not_found_handling: "none"` serves an empty 404.
- Use case pages link to Account Map and the next use case, but not to How it works. Service pages link to related
  services, but not to use cases. Blog posts link to one service only.

### Server-rendered content

- All key content (headings, copy, FAQ answers, use cases, posts) is in the initial HTML. The FAQ answers are in the
  HTML even when collapsed. The globe and venom button are decorative and JS-only.

## Prioritised fix list

| # | Fix | Phase | Impact |
| --- | --- | --- | --- |
| 1 | Cut the globe's main-thread work (defer start until idle, lighter dot grid on phones) | 6 | INP/TBT on the home page |
| 2 | Give the use case hero illustration high fetch priority | 6 | LCP on 9 pages |
| 3 | Remove ™ from titles, descriptions and OG/Twitter tags; keyword-first home title and description | 2 | CTR, entity clarity |
| 4 | Custom 404 page, served with a 404 status | 1 | Crawl hygiene, UX |
| 5 | Accurate per-page `lastmod` in the sitemap | 1 | Crawl efficiency |
| 6 | WebSite on every page with `@id` links; dates and image on use case Articles; validate all JSON-LD | 3 | Rich results, AI grounding |
| 7 | `/faq/` page from the same FAQ source; `/glossary/` with definitions | 2, 4 | AEO citations |
| 8 | Descriptive alt text on meaningful illustrations | 2 | Image search, accessibility |
| 9 | More articles on buying signals, trigger events, ICP, outbound; TL;DR and related posts; RSS | 5 | Topical authority |
| 10 | `npm run seo:check` in the build: one H1, title, description, canonical, no duplicates | 7 | Regression safety |

Not done, because they change the existing UI (owner's instruction): visible breadcrumbs on service and use case
pages, answer blocks and "Key facts" panels at the top of service pages, keyword H1 rewrites, a redesigned nav.

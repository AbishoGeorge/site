# Databery™ website

The marketing site for Databery™, a Bengaluru-based market intelligence and content firm working with B2B companies in India. Positioning: "Know who to reach. Know what to say." Descriptor: "Market intelligence and brand content".

Built with Vite 5, React 18, TypeScript and Tailwind 3. Every page is prerendered to static HTML at build time, and React hydrates it in the browser.

## Run it

```bash
npm install
npm run dev        # dev server
npm run typecheck  # app and Worker types
npm run lint
npm run build      # type-check, client build, SSR build, prerender into dist/
```

`npm run build` renders every public page to finished HTML in `dist/` (`scripts/prerender.mjs` calls `render()` from `src/entry-server.tsx`). Search engines, AI tools and visitors without JavaScript get the full text, and `src/entry-client.tsx` hydrates the same HTML. The build stops if the home page is not the prerendered page (canonical link, og:image, JSON-LD, exactly one h1). Any static host can serve `dist/`.

## Content rules

- **The deck is the source of truth.** Every claim on the site is a fact from the finalised deck (its services and their numbers, Bengaluru, B2B companies in India), from the Website & Search Optimisation service line brief, or from the Brand & LinkedIn Content brief, which merged the deck's two content services into one (with a one-month pilot before a three-month term). Do not add numbers, clients, testimonials, logos or results. Fictional examples (the ABC Ltd account card, the use cases) must say they are examples.
- **Brand mark:** visible mentions use `brand.tm` (Databery™). The plain name is fine in URLs, alt text and structured data.
- **No en or em dashes** anywhere, including titles, meta tags and JSON-LD. Write ranges as "25 to 50".
- **One call to action:** "Book a free 30-minute call" (`cta.long` in `src/brand.ts`), or "Book a free call" (`cta.short`) in tight spots.
- **Headings, not eyebrows:** no small uppercase labels or numbered kickers. Every section opens with `SectionHeading`.

## Pages

| Path | Component | Copy |
|---|---|---|
| `/` | `src/components/home/HomePage.tsx`: Hero, ServicesCompact, BrandContent, HowItStarts, WhoWeAre, HomeFAQ, FinalCTA | home components, `content/services.ts`, `content/faqs.ts` (`home: true`) |
| `/services/` | `src/components/services/ServicesPage.tsx` | `content/services.ts`, full FAQ at `#faq` |
| `/services/<id>/` | `src/components/services/ServicePage.tsx`, shared parts in `ServiceParts.tsx`, one body per service in `services/pages/` | `serviceDetails` in `content/services.ts` |
| `/how-it-works/` | `src/components/services/EnginePage.tsx` | `content/engine.ts` |
| `/use-cases/` and `/use-cases/<id>/` | `src/components/usecases/` (each use case also opens as a panel at `#use-case-<id>`) | `content/industries.ts`, `content/stories.ts` |
| `/blog/` and `/blog/<slug>/` | `src/components/blog/BlogPages.tsx` | `content/blog.ts`, newest first |
| `/careers/` | `src/components/careers/CareersPage.tsx` | `content/careers.ts` |
| `/contact/` | `src/components/contact/` | `content/contact.ts` |

Routing is `viewFor()` in `src/route.ts` and the page switch in `src/App.tsx`. The navbar (`Navbar.tsx`) and footer (`Footer.tsx`) read the service list and the three deck groups (Find buyers, Build your brand, Plan a custom project) from `content/services.ts`. To add a page, add its view to `route.ts`, render it in `App.tsx` and add its metadata to `pages` in `src/seo.ts`, which is what makes it prerender and appear in the sitemap.

## Design system: "Clear proof, warm ink"

Deep ink bands alternate with warm ivory and sand paper. Berry purple (from the logo) is the accent for highlights and links, and marigold marks the next step (primary buttons, numerals on dark, the heading swash).

- **Tokens** (`tailwind.config.js`):
  - Colours: `ink` (950 for dark bands, DEFAULT for headings, `soft` for body, `muted` for captions on ivory or white only), `paper` (DEFAULT ivory, `sand`, `white`), `line`, `berry` (700 on light, 300 on dark), `marigold` (400 for buttons with ink text; never as text on light), `mist` (text on ink) and `verify` (verified ticks).
  - Type scale: `text-display`, `text-h2`, `text-h3`, `text-stat` (with `font-display`), `text-lead`, `text-body`, `text-small`, `text-label`.
  - `max-w-container` (1200 px) and `ease-brand`.
- **Fonts:** Manrope (display, 700 and 800) and Inter (text), self-hosted with `@fontsource-variable` and imported in `src/entry-client.tsx`. `src/index.css` has metric-matched fallback faces, and `headTags()` in `src/seo.ts` preloads both latin files. No Google Fonts requests.
- **Primitives** (`src/components/ui/`, import from `components/ui`):
  - `Container` and `Section` (surfaces `paper`, `sand`, `white`, `ink`, `ink-glow`; sizes `standard`, `compact`, `none`).
  - `SectionHeading`: title plus a short emphasis phrase with the marigold swash, an optional support line and action, light or dark tone, h1 or h2.
  - `Button` (primary, secondary-light, secondary-dark) and `TextLink`; both render an `<a>`.
  - `Chip`, `IconTile` (lucide icon in a 40 px tile), `PaperArt` (paper-craft image on a tile) and `Photo` (framed, lazy photo with a fixed aspect ratio).
  - `Reveal` and `useReveal` for scroll entrances.
  - Shared blocks: `AccountCard.tsx` (the fictional ABC Ltd example from the deck), `HowItStarts.tsx`, `FinalCTA.tsx` and `Logo.tsx` (static SVG wordmark; `variant="light"` on dark surfaces).
- **Motion, built for smooth scrolling:**
  - Only `transform` and `opacity` animate. No CSS filter blur or backdrop blur, no infinite or scroll-linked animation, no marquees or auto-advancing carousels.
  - Above the fold, the hero uses CSS-only `.hero-in` entrances (never on the h1), so it is fully visible in the prerendered HTML.
  - Below the fold, elements carry `data-reveal`, and one shared IntersectionObserver sets `data-in` once they scroll into view. CSS hides content only under `.js [data-reveal]:not([data-in])`. The inline script in `index.html` adds `js`, then adds `reveal-all` after 4 s if the app has not hydrated, so content never stays hidden.
  - Reduced motion shows everything at once.
  - In-page anchor links scroll smoothly through `smoothAnchors.ts`. There is no global `scroll-behavior`.
- **Images:**
  - Deck images are exported as WebP to `public/img/` and listed in `src/content/images.ts`. Each `ImageRecord` holds `src`, `width`, `height` and `alt`, and `groupImage` and `serviceImage` map groups and services to images. The scene illustrations live in `public/img/scenes/` with a half-size `-sm` twin each; their records carry `srcSm` and `widthSm`, and `ui/Photo.tsx` (or `srcSetProps`) emits `srcset` and `sizes` from them. They are illustrations, never staff photos or testimonials.
  - Paper-craft icons have a `...Sm` (192 px) version, for display up to 96 px. They sit on white, or on ivory or sand.
  - Always render with explicit width and height, and lazy loading below the fold (`Photo` and `PaperArt` do this).
  - The share image is `public/og-image.png` (1200x630).

## SEO and AI files

`src/seo.ts` builds, for every page:
- the title (60 characters at most) and meta description (155 at most)
- the canonical link, Open Graph and Twitter tags
- JSON-LD:
  - Organization, with a Bengaluru, IN address and areaServed India
  - WebSite
  - Service, one per service, with the deck group as its category
  - FAQPage: the home questions on `/`, the full list on `/services/`
  - HowTo, JobPosting (located in Bengaluru), Blog and BlogPosting, CollectionPage, Article for the use cases, and breadcrumbs

The build also writes `robots.txt`, `sitemap.xml` and `llms.txt`, and appends a 301 to `dist/_redirects` for every page address without its trailing slash.

- **robots.txt** (`robotsTxt()` in `src/seo.ts`): every crawler is welcome for search, AI answers and AI training. Each named bot is listed once, every group carries `Content-Signal: search=yes, ai-input=yes, ai-train=yes`, and only `/api/` is closed. Cloudflare's "managed robots.txt" setting must stay off, or Cloudflare prepends its own blocking rules to this file.
- **One company description**: `brand.description` in `src/brand.ts` is used word for word in the structured data, the home meta description, the home page and llms.txt (the footer keeps its original wording, so the footer looks exactly as before). "Databery at a glance" and the Account Map comparison table live in `src/content/company.ts`.
- **seo:check** also fails the build when structured data does not match the page (FAQ questions and answers, glossary terms, article headlines), or contains a rating, review, offer or price.
- **IndexNow**: after a deploy that changes content, run `npm run indexnow` (pages whose `lastmod` moved in the last 7 days). The key file is `public/<key>.txt`.
- Plan, keyword map and owner actions (Search Console, Bing, Cloudflare, profiles, the monthly AI visibility check): `docs/seo-aeo-geo-plan.md`.

Canonical URLs use `brand.siteUrl` in `src/brand.ts`, so update it if the live domain changes. `public/_headers` stops HTML pages being served from a stale cache, and caches `/assets/*` (hashed) for good and `/img/*` for a week. `public/_redirects` sends retired service URLs to their replacements.

## Deploying to Cloudflare Workers

`wrangler.jsonc` serves `dist/` as static assets on a Worker named `site`. With Workers Builds connected to this repo, use:
- build command: `npm run build`
- deploy command: `npx wrangler deploy`
- root directory: `/`

To check the config locally, run `npm run build && npx wrangler deploy --dry-run`.

The Worker (`worker/index.ts`) handles `POST /api/contact`. It validates the form (required fields, email and website format, length limits, services from the list, a hidden honeypot) and emails it through Resend, with reply-to set to the visitor.

Set these in the Cloudflare dashboard (Workers & Pages, then site, then Settings, then Variables and Secrets):

- `RESEND_API_KEY`: type **Secret**, your Resend API key.
- `CONTACT_TO_EMAIL`: type **Text**, where submissions go (several addresses can be comma-separated).
- `CONTACT_FROM_EMAIL`: type **Text**, the sender on a domain verified in Resend, for example `Databery <abisho@databery.com>`.

`keep_vars` in `wrangler.jsonc` stops deploys from removing the dashboard variables. For `npx wrangler dev`, copy `.dev.vars.example` to `.dev.vars` (it is gitignored).

## Make it yours

- **Brand name, positioning, descriptor, email, LinkedIn and booking link:** `src/brand.ts`. Set `demoUrl` to send every booking button to a booking page (for example Calendly) instead of `/contact/`. A service page's button opens `/contact/?service=<id>` with that service already selected.
- **Services:** all wording is in `src/content/services.ts`:
  - `services`: one record per service, with name, deck group, the one-line row text, summary, highlights and facts.
  - `serviceGroups`: the three deck groups.
  - `serviceDetails`: each service page's content.

  The navbar, footer, contact form, Worker, structured data and llms.txt all read this file.
- **Website & Search Optimisation** (`/services/website-search-optimisation/`, in the Build your brand group): its record and page content (`serviceDetails['website-search-optimisation']`: where buyers arrive from, the four parts, how it works, what you get) are in `src/content/services.ts`, and the body is `src/components/services/pages/WebsiteSearchPage.tsx`. Its images are scenes 25 to 28 in `public/img/scenes/`. Its questions are the entries in `src/content/faqs.ts` with `service: 'website-search-optimisation'`: they show on its page (with FAQPage structured data there) and on `/faq/`. Any service can have its own questions the same way.
- **Brand & LinkedIn Content** (`/services/brand-linkedin-content/`, in the Build your brand group): one service for how a business looks and sounds online, replacing Executive & Company Content and Brand & Social Presence (their old URLs 301 here in `public/_redirects`, and `retiredServiceIds` in `src/content/services.ts` keeps old `/contact/?service=` links working). Its four parts (company page posts, executive posts, banners and profiles, one look across channels), the pilot steps, the terms and the approval promise are in `serviceDetails['brand-linkedin-content']`; the body is `src/components/services/pages/BrandLinkedInPage.tsx`.
- **How it works** (`/how-it-works/`): all copy is in `src/content/engine.ts`: the four habits every service shares (`principles`), how the services fit together (`journey`), each service's steps (`processes`, in deck group order) and the questions the page shows (`engineFaqQuestions`, by exact wording). The Account Map steps keep their anchors (`#profile` to `#delivery`), and each service's section is anchored by its id (`#account-map` and so on), which the blog links use. The page publishes one HowTo per service and an FAQPage.
- **FAQ:** `src/content/faqs.ts`. Questions marked `home: true` show on the home page. The full list shows on `/faq/`. A question's `service` (one id or several) also shows it on those service pages, with FAQPage data there.
- **Blog:** hidden for now. `BLOG_VISIBLE` in `src/content/blog.ts` is `false`, so `/blog/` and the articles are not built and nothing links to them (navbar, footer, 404 page, glossary, Account Map page, sitemap, llms.txt, RSS). Set it to `true` to bring the blog back. To add an article, add it to `src/content/blog.ts`. It appears on the blog, in the sitemap and in llms.txt. List the official pages it relies on in `sources` (from `src/content/sources.ts`): they show under "Sources and further reading" and become the article's `citation` data.
- **Careers:** `src/content/careers.ts`. Applications go by email to `brand.email`. The page shows no dates; `posted` is used only as the JobPosting's `datePosted`. There is no closing date, so remove the role (and its JobPosting) when it is filled.

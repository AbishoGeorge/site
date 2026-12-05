# Databery site

A one-page site with one message and one action. The page tells B2B teams which companies are ready to buy, and why. An example account card does most of the selling, and every "Talk to us" button leads to the contact section at the bottom.

The page, top to bottom: hero, one example account, what you get, how we work, what we believe, four FAQs, contact.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks the app and the Worker, builds the app, then renders the page to finished HTML in `dist/index.html` (`scripts/prerender.mjs`). Search engines, AI tools and anything else that doesn't run JavaScript get the full text. In the browser, React takes over the same HTML (`src/entry-client.tsx`).

The build also writes `robots.txt`, `sitemap.xml` and `llms.txt`. The page's title, description, canonical link, Open Graph and Twitter tags and JSON-LD (Organization, WebSite, Service, FAQPage) come from `src/seo.ts`. Canonical URLs use `brand.siteUrl` in `src/brand.ts`, so update it if the live domain changes. The share image is `public/og-image.png`.

### Deploying to Cloudflare Workers

`wrangler.jsonc` serves `dist/` as static assets on a Worker named `site`. With Workers Builds connected to this repo, use build command `npm run build`, deploy command `npx wrangler deploy` and root directory `/`. To check the config locally: `npm run build && npx wrangler deploy --dry-run`. To run the site and the Worker together locally: `npm run build && npx wrangler dev`.

The Worker needs these in the Cloudflare dashboard (Workers & Pages → site → Settings → Variables and Secrets):

- `RESEND_API_KEY`: type **Secret**, your Resend API key.
- `CONTACT_TO_EMAIL`: type **Text**, where submissions go (several addresses can be comma-separated).
- `CONTACT_FROM_EMAIL`: type **Text**, the sender on a domain verified in Resend, for example `Databery <abisho@databery.com>`.

`keep_vars` in `wrangler.jsonc` stops deploys from removing the dashboard variables. For `npx wrangler dev`, copy `.dev.vars.example` to `.dev.vars` (it is gitignored).

### Old addresses

The site used to have more pages. `public/_redirects` sends them to this page with a permanent (301) redirect: `/contact/` to `#contact`, `/how-it-works/` to `#how-we-work`, and `/services/...` and `/use-cases/...` to the top. Old `#book-demo` and `#top-accounts` links scroll to the contact section (`src/legacyLinks.ts`).

## Make it yours

- **All the page's words:** `src/content/home.ts` holds the hero, the example account, what you get, how we work, the markets line, what we believe and the contact line. The FAQ is in `src/content/faqs.ts`. The page, the structured data and `llms.txt` all read from these two files, so they always agree. House style: no en or em dashes.
- **The example account:** `exampleAccount` in `src/content/home.ts`, drawn by `src/components/ExampleAccount.tsx`. Brightwell Pay and its people are invented, and the caption under the card says so. Swap in a real account only once the customer agrees.
- **Brand name, tagline, email and LinkedIn:** `src/brand.ts`. The Databery mark is drawn in `src/components/BerryMark.tsx` (used by `Logo.tsx`, and copied into `public/favicon.svg`). The navbar's turning berry is `src/components/BerryMini.tsx`.
- **The sections:** one component each in `src/components/` (`Hero`, `ExampleAccount`, `WhatYouGet`, `HowWeWork`, `Beliefs`, `FAQ`, `contact/Contact`), put in order in `src/App.tsx`.
- **Contact form:** `src/components/contact/ContactForm.tsx`. It asks for name and work email, plus an optional "What do you sell?". It takes the company website from the work email, and asks for it only when someone uses a personal address. It posts JSON to `/api/contact`. `worker/index.ts` checks it (required fields, email and website format, length limits, a hidden honeypot field), then emails it through Resend with reply-to set to the visitor.

# Signal globe site

A one-page marketing site for an account-intelligence service. The hero is a live globe that flies between countries, drops a pin, and opens an evidence-backed account card for each one.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks, builds the app, then renders every public page to finished HTML in `dist/` (`scripts/prerender.mjs`): the home page, the services overview at `/services/`, one page per service at `/services/<id>/`, the engine at `/how-it-works/`, the contact page at `/contact/` and one page per use case at `/use-cases/<id>/`. Search engines, AI tools and anything else that doesn't run JavaScript get the full text; in the browser React takes over the same HTML (`src/entry-client.tsx`). Any static host can serve `dist/`.

The build also writes `robots.txt`, `sitemap.xml` and `llms.txt`. Each page's title, description, canonical link, Open Graph and Twitter tags and JSON-LD (Organization, Service, FAQPage, Article) come from `src/seo.ts`; canonical URLs use `brand.siteUrl` in `src/brand.ts`, so update it if the live domain changes. The share image is `public/og-image.png`.

### Deploying to Cloudflare Workers

`wrangler.jsonc` serves `dist/` as static assets on a Worker named `site`. With Workers Builds connected to this repo, use build command `npm run build`, deploy command `npx wrangler deploy` and root directory `/`. To check the config locally: `npm run build && npx wrangler deploy --dry-run`.

The Worker needs these in the Cloudflare dashboard (Workers & Pages → site → Settings → Variables and Secrets):

- `RESEND_API_KEY`: type **Secret**, your Resend API key.
- `CONTACT_TO_EMAIL`: type **Text**, where submissions go (several addresses can be comma-separated).
- `CONTACT_FROM_EMAIL`: type **Text**, the sender on a domain verified in Resend, for example `Databery <abisho@databery.com>`.

`keep_vars` in `wrangler.jsonc` stops deploys from removing the dashboard variables. For `npx wrangler dev`, copy `.dev.vars.example` to `.dev.vars` (it is gitignored).

## Make it yours

- **Brand name, tagline, email and demo link:** `src/brand.ts`. The Databery mark is drawn in `src/components/BerryMark.tsx` (used by `Logo.tsx`, and copied into `public/favicon.svg`); the 3D berry in Who we are is `src/components/BerryOrb.tsx`.
- **Accounts shown on the globe:** `src/components/globe/signals.ts`. The companies there are fictional examples. Each entry's `country` must match a name in `world-atlas/countries-110m.json`, and `zoom` sets how far the globe zooms in.
- **Globe timing and look:** constants at the top of `src/components/globe/GlobeEngine.ts`.
- **Service lines:** all wording is in `src/content/services.ts`: the five services (Account Map, Market Entry Program, Executive & Company Content, Brand & Social Presence, Custom Engagement), their groups (Intelligence, Brand, Tailored), taglines, facts and each page's deliverables, add-ons and scope notes. The home page's Services section is `src/components/Services.tsx` (also used, without its heading, on the overview at `/services/`, `src/components/services/ServicesPage.tsx`); the navbar's Services menu, the footer, the contact form's service picker, the Worker, the structured data and llms.txt read the same list.
- **Service pages:** `src/components/services/`. `ServicePage.tsx` picks the page for `/services/<id>/`; each service has its own layout in `pages/` and its own animated hero visual in `visuals/` (the small home page card animations are `visuals/MiniVisuals.tsx`). Shared pieces (hero, facts strip, add-ons, other services, closing call to action) are in `ServiceParts.tsx`, colors and icons in `serviceStyle.ts`. Companies, people and topics shown in the visuals are invented examples.
- **How it works:** `src/content/engine.ts` describes the Account Intelligence Engine behind Account Map and the Market Entry Program (signal sources, scoring, verification, people mapping, delivery), shown in full at `/how-it-works/` (`src/components/services/EnginePage.tsx`).
- **Contact page:** `/contact/` (`src/components/contact/`), with its copy in `src/content/contact.ts`. Every "Book a demo" and "Book a call" button leads there. The form asks for name and work email, and optionally which services the visitor is interested in (any number, or none), their team size and a message. It takes the company website from the work email and asks for it only when someone uses a personal address. "Book a call" on a service's page opens `/contact/?service=<id>`, with that service already selected. Old `#book-demo` links forward to the contact page. Set `demoUrl` in `src/brand.ts` to send every "Book a demo" and "Book a call" button to a booking link (for example Calendly) instead.
- **Contact form:** posts JSON to `/api/contact`, which `worker/index.ts` validates (required fields, email and website format, length limits, services from the list, a hidden honeypot field) and emails through Resend, with reply-to set to the visitor. A contact email's subject names the services picked.
- **Industries and use cases:** `src/content/industries.ts`. One entry per industry (nine, including ERP testing) feeds both the "Different markets send different signals" explorer and the use cases strip, and gives each industry its own use case page (`/use-cases/<id>/`; links inside the site open it as a panel at `#use-case-<id>`). Each entry holds what we watch in that market and who we help you reach, plus a `useCase`: one company described by what it sells, its specific problem, how we solve it, the signals used and the outcome. There are no client names or results figures; add real ones only once customers approve them. Icons and accent colors are in `src/components/usecases/industryStyle.ts`, the generated artwork in `src/components/usecases/IndustryArt.tsx`, and the icon for each signal is picked in `src/components/signalIcon.ts`.
- **Careers:** `/careers/` (`src/components/careers/CareersPage.tsx`), with its copy in `src/content/careers.ts`: the kinds of people at Databery, how we work, and the one open role. Applications go by email to `brand.email`.
- **Blog:** `/blog/` and `/blog/<slug>/` (`src/components/blog/BlogPages.tsx`). Articles are in `src/content/blog.ts`, newest first; add one there and it appears on the blog, in the navbar's Resources menu (the newest), the sitemap and llms.txt.
- **Navbar:** Home, Services (menu), How it works, Resources (Use cases, FAQ, Blog) and Careers, in `src/components/Navbar.tsx`.
- **Who we are:** `src/components/About.tsx`. The copy describes the product's approach; add your own story (when and why you started, the team, where you work).
- **Accounts in the "This is what your active targets look like" carousel:** `src/components/LiveAccounts.tsx`. They show the format of an account brief; the companies and people are invented, and the caption says the names are illustrative.
- **Company logo on the scan screen:** loaded from Google's public favicon service using the website the visitor typed, with a lettered tile as fallback.

import { brand } from './brand';
import { faqs } from './content/faqs';
import { industries } from './content/industries';
import { CONTACT_PATH } from './content/contact';
import { ENGINE_NAME, ENGINE_PATH, buyingRoles, engineSteps, scoring, signalSources } from './content/engine';
import { SERVICES_PATH, chooser, serviceById, servicePath, services, type ServiceLine } from './content/services';
import { stories, type Story } from './content/stories';
import { pathToUseCase } from './components/usecases/links';

/**
 * Everything a crawler or AI tool reads besides the page itself: each page's head tags and structured data, and the
 * robots.txt, sitemap.xml and llms.txt files. scripts/prerender.mjs writes them all at build time.
 */

const site = brand.siteUrl;
export const HOME_TITLE = "Databery™ | Know who's ready to buy";
const HOME_DESCRIPTION =
  'Databery™ finds the B2B accounts that are ready to buy and why. We track funding, hiring, leadership changes, expansion, filings and tenders, and hand you each account with its evidence, the right people to contact and a first message. For B2B teams worldwide.';
const SERVICES_DESCRIPTION =
  'Databery™ services: the Ready-to-Buy Program, Account Intelligence (Account Sprint and Retainer), Named-Account Signal Watch, ICP & Trigger Discovery and Market Entry Research.';
const ENGINE_DESCRIPTION =
  'How Databery™ finds accounts that are ready to buy: public signal sources, scoring on fit and timing, verification at the source, people mapping and delivery with a first message.';

/** One line per service, as the structured data and llms.txt describe it. */
const describe = (s: ServiceLine) =>
  `${s.summary} For ${s.whoFor.charAt(0).toLowerCase()}${s.whoFor.slice(1)} Timeline: ${s.timeline}.`;

/** We work with B2B teams anywhere in the world. */
const areaServed = { '@type': 'Place', name: 'Worldwide' };

export interface Page {
  path: string;
  title: string;
  description: string;
  /** Open Graph type: "website" for the home and services pages, "article" for use cases. */
  type?: 'website' | 'article';
  jsonLd: object[];
}

const abs = (path: string) => `${site}${path}`;

/** Cuts text to about `max` characters at a word boundary. */
function clip(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '')}…`;
}

const organization = {
  '@type': 'Organization',
  '@id': `${site}/#organization`,
  name: brand.name,
  url: `${site}/`,
  logo: `${site}/apple-touch-icon.png`,
  slogan: brand.tagline,
  description: HOME_DESCRIPTION,
  email: brand.email,
  sameAs: [brand.linkedin],
  areaServed,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: brand.email,
    areaServed,
  },
};

const serviceLd = (s: ServiceLine) => ({
  '@type': 'Service',
  '@id': `${abs(servicePath(s.id))}#service`,
  name: s.name,
  serviceType: s.kicker,
  description: describe(s),
  provider: { '@id': `${site}/#organization` },
  areaServed,
  audience: { '@type': 'BusinessAudience', audienceType: s.whoFor },
  url: abs(servicePath(s.id)),
  ...(s.formats && {
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${s.name} formats`,
      itemListElement: s.formats.map((f) => ({
        '@type': 'Offer',
        name: f.name,
        description: `${f.summary} Timeline: ${f.timeline}.`,
        url: `${abs(servicePath(s.id))}#${f.id}`,
      })),
    },
  }),
  ...(s.plans && {
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${s.name} options`,
      itemListElement: s.plans.map((p) => ({
        '@type': 'Offer',
        name: `${p.name} (${p.term})`,
        description: `${p.newAccounts} new accounts per month; up to ${p.watched} named accounts watched.`,
      })),
    },
  }),
});

const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    item: abs(t.path),
  })),
});

function homePage(): Page {
  return {
    path: '/',
    title: HOME_TITLE,
    description: clip(HOME_DESCRIPTION, 200),
    jsonLd: [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${site}/#website`,
        url: `${site}/`,
        name: brand.name,
        publisher: { '@id': `${site}/#organization` },
      },
      ...services.map(serviceLd),
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

function servicesPage(): Page {
  return {
    path: SERVICES_PATH,
    title: `Services | ${brand.tm}`,
    description: clip(SERVICES_DESCRIPTION, 200),
    jsonLd: [
      organization,
      {
        '@type': 'CollectionPage',
        name: `${brand.name} services`,
        description: SERVICES_DESCRIPTION,
        url: abs(SERVICES_PATH),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: services.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: s.name,
            url: abs(servicePath(s.id)),
          })),
        },
      },
      breadcrumbs([{ name: 'Services', path: SERVICES_PATH }]),
    ],
  };
}

function servicePage(s: ServiceLine): Page {
  const path = servicePath(s.id);
  return {
    path,
    title: `${s.name}: ${s.headline.replace(/\.$/, '')} | ${brand.tm}`,
    description: clip(`${s.summary} For ${s.whoFor.charAt(0).toLowerCase()}${s.whoFor.slice(1)}`),
    jsonLd: [
      organization,
      serviceLd(s),
      breadcrumbs([
        { name: 'Services', path: SERVICES_PATH },
        { name: s.name, path },
      ]),
    ],
  };
}

function enginePage(): Page {
  return {
    path: ENGINE_PATH,
    title: `How it works: ${ENGINE_NAME} | ${brand.tm}`,
    description: clip(ENGINE_DESCRIPTION),
    jsonLd: [
      organization,
      {
        '@type': 'HowTo',
        name: `${ENGINE_NAME}: how ${brand.name} finds accounts that are ready to buy`,
        description: ENGINE_DESCRIPTION,
        step: engineSteps.map((st, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: st.title,
          text: st.text,
          url: `${abs(ENGINE_PATH)}#${st.id}`,
        })),
      },
      breadcrumbs([{ name: 'How it works', path: ENGINE_PATH }]),
    ],
  };
}

function contactPage(): Page {
  const description = `Talk to ${brand.tm} about finding the accounts that are ready to buy. Tell us what you sell, pick the services you're interested in, and we'll set up a short call.`;
  return {
    path: CONTACT_PATH,
    title: `Contact | ${brand.tm}`,
    description: clip(description),
    jsonLd: [
      organization,
      {
        '@type': 'ContactPage',
        name: `Contact ${brand.name}`,
        description,
        url: abs(CONTACT_PATH),
        about: { '@id': `${site}/#organization` },
      },
      breadcrumbs([{ name: 'Contact', path: CONTACT_PATH }]),
    ],
  };
}

function useCasePage(story: Story): Page {
  const path = pathToUseCase(story.id);
  const service = serviceById('account-intelligence');
  return {
    path,
    title: `${story.useCase.title} | ${brand.tm}`,
    description: clip(`${story.tag}: ${story.useCase.problem}`),
    type: 'article',
    jsonLd: [
      organization,
      {
        '@type': 'Article',
        headline: story.useCase.title,
        description: clip(story.useCase.problem, 300),
        about: {
          '@type': 'Service',
          name: service.name,
          description: service.summary,
          url: abs(servicePath(service.id)),
          provider: { '@id': `${site}/#organization` },
        },
        author: { '@id': `${site}/#organization` },
        publisher: { '@id': `${site}/#organization` },
        mainEntityOfPage: abs(path),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: 'Use cases', item: `${site}/#use-cases` },
          { '@type': 'ListItem', position: 3, name: story.useCase.title, item: abs(path) },
        ],
      },
    ],
  };
}

export const pages: Page[] = [
  homePage(),
  servicesPage(),
  ...services.map(servicePage),
  enginePage(),
  contactPage(),
  ...stories.map(useCasePage),
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The tags that go in a page's <head>. */
export function headTags(page: Page) {
  const url = abs(page.path);
  const image = `${site}/og-image.png`;
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': page.jsonLd,
  }).replace(/</g, '\\u003c');
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${page.type ?? 'website'}" />`,
    `<meta property="og:site_name" content="${brand.tm}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${brand.tm}: ${esc(brand.tagline)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].join('\n    ');
}

export function robotsTxt() {
  const named = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-User',
    'Claude-SearchBot',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Googlebot',
    'Bingbot',
  ];
  return [
    '# Search engines and AI tools are welcome to read this site.',
    ...named.flatMap((agent) => [`User-agent: ${agent}`, 'Allow: /', '']),
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${site}/sitemap.xml`,
    '',
  ].join('\n');
}

/** Sitemap priority: the home page first, then the services pages, then the use cases. */
const priority = (p: Page) => (p.path === '/' ? '1.0' : p.type === 'article' ? '0.6' : '0.8');

export function sitemapXml(lastmod: string) {
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority(p)}</priority>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function llmsTxt() {
  const serviceBlock = (s: ServiceLine) => {
    const lines = [
      `### [${s.name}](${abs(servicePath(s.id))}) (${s.kicker})`,
      '',
      s.summary,
      '',
      `- For: ${s.whoFor}`,
      `- Timeline: ${s.timeline}`,
      `- Delivered as: ${s.delivery}`,
    ];
    if (s.phases) {
      lines.push('', 'Phases:', ...s.phases.map((p) => `- ${p.name} (${p.when}): ${p.text}`));
    }
    if (s.plans) {
      lines.push(
        '',
        'Options:',
        ...s.plans.map((p) => `- ${p.name} (${p.term}): ${p.newAccounts} new accounts per month, up to ${p.watched} named accounts watched.`)
      );
    }
    lines.push('', `${s.includesTitle ?? 'What you get'}:`, ...s.includes.map((i) => `- ${i}`));
    for (const f of s.formats ?? []) {
      lines.push(
        '',
        `Format: ${f.name} (${f.badge}, ${f.timeline}). ${f.summary}`,
        ...f.includes.map((i) => `- ${i}`),
        `How it works: ${f.steps.map((st) => `${st.title}: ${st.text}`).join(' ')}`
      );
    }
    if (s.steps.length) {
      lines.push('', `How it works: ${s.steps.map((st, i) => `${i + 1}. ${st.title}: ${st.text}`).join(' ')}`);
    }
    return lines.join('\n');
  };

  return `# ${brand.tm}

> ${brand.tm} (${brand.tagline}) tells B2B sales and marketing teams which accounts are ready to buy and why. We track public buying signals, score accounts on fit and timing, verify every signal at its source, and hand over each account with its evidence, the champion, decision maker and budget owner, and a first message. We work with B2B teams worldwide, wherever their buyers are.

## Services

${services.map(serviceBlock).join('\n\n')}

## Where to start

${chooser.map((c) => `- ${c.situation}: ${c.label}.`).join('\n')}

## How it works: ${ENGINE_NAME}

Every service runs on the same process ([details](${abs(ENGINE_PATH)})).

1. Signal sources (all public): ${signalSources.map((src) => `${src.title.toLowerCase()} (${src.examples.toLowerCase()})`).join('; ')}.
2. Scoring: fit (${scoring.fit.toLowerCase().replace(/\.$/, '')}) and timing (${scoring.timing.toLowerCase().replace(/\.$/, '')}). ${scoring.rule}
3. Verification: every signal is checked against its original source and dated; if a signal can't be shown, it isn't sent. Contacts are verified before delivery.
4. People mapping: ${buyingRoles.map((r) => r.role.toLowerCase()).join(', ')} for each account, not just one name.
5. Delivery: to your CRM, your inbox or a shared sheet, with a first message written from each account's signal. Wrong signals and bounced emails are replaced free.

## Markets

Worldwide: we work with B2B teams in any country and track signals wherever their buyers are. Industries we serve: ${industries.map((i) => i.name).join(', ')}.

## Use cases

${stories.map((st) => `- [${st.useCase.title}](${abs(pathToUseCase(st.id))}): ${st.tag}. ${clip(st.useCase.problem, 180)}`).join('\n')}

## Links

- [Home](${site}/)
- [Services](${abs(SERVICES_PATH)})
- [How it works](${abs(ENGINE_PATH)})
- [FAQ](${site}/#faq)
- [Contact us or book a demo](${abs(CONTACT_PATH)})
- [See your top accounts (free preview)](${site}/#top-accounts)
- [LinkedIn](${brand.linkedin})

## Contact

Email: ${brand.email}
`;
}

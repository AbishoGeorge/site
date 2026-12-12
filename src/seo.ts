import { brand } from './brand';
import { faqs } from './content/faqs';
import { industries } from './content/industries';
import { USE_CASE_SERVICE, stories, type Story } from './content/stories';
import { services, type ServiceLine } from './content/services';
import { pathToUseCase } from './components/usecases/links';
import { pathToService } from './components/services/links';

/**
 * Everything a crawler or AI tool reads besides the page itself: each page's head tags and structured data, and the
 * robots.txt, sitemap.xml and llms.txt files. scripts/prerender.mjs writes them all at build time.
 */

const site = brand.siteUrl;
export const HOME_TITLE = "Databery | Know who's ready to buy";
const HOME_DESCRIPTION =
  'Databery helps businesses find the right buyers and earn their attention. Account Map finds the accounts in a buying window now, with dated evidence and verified contacts; Market Entry Program prepares you for a new market; Executive & Company Content and Brand & Social Presence build your name; Custom Engagement covers the rest. For teams in the UK and India.';

/** What we sell, as the site, the structured data and llms.txt describe it. */
export const offerings = services.map((sv) => ({
  name: sv.name,
  group: sv.group,
  description: sv.summary,
  path: pathToService(sv.id),
}));

export const signals = [
  'Funding and grant announcements',
  'Hiring and job postings',
  'Leadership changes',
  'Technology changes',
  'Regulatory filings',
  'Earnings calls',
  'Tenders',
  'Company news',
];

export const markets = ['United Kingdom', 'India'];

export interface Page {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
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
  areaServed: markets.map((name) => ({ '@type': 'Country', name })),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: brand.email,
    areaServed: ['GB', 'IN'],
  },
};

const serviceLd = (o: (typeof offerings)[number]) => ({
  '@type': 'Service',
  '@id': `${abs(o.path)}#service`,
  name: o.name,
  serviceType: o.name,
  category: o.group,
  description: o.description,
  provider: { '@id': `${site}/#organization` },
  areaServed: markets.map((name) => ({ '@type': 'Country', name })),
  audience: { '@type': 'BusinessAudience', audienceType: 'Business leaders, sales and marketing teams' },
  url: abs(o.path),
});

function homePage(): Page {
  return {
    path: '/',
    title: HOME_TITLE,
    description: clip(HOME_DESCRIPTION, 200),
    ogType: 'website',
    jsonLd: [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${site}/#website`,
        url: `${site}/`,
        name: brand.name,
        publisher: { '@id': `${site}/#organization` },
      },
      ...offerings.map(serviceLd),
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

function useCasePage(story: Story): Page {
  const path = pathToUseCase(story.id);
  const service = offerings.find((o) => o.name === USE_CASE_SERVICE)!;
  return {
    path,
    title: `${story.useCase.title} | ${brand.name}`,
    description: clip(`${story.tag}: ${story.useCase.problem}`),
    ogType: 'article',
    jsonLd: [
      organization,
      {
        '@type': 'Article',
        headline: story.useCase.title,
        description: clip(story.useCase.problem, 300),
        about: { '@id': `${abs(service.path)}#service`, '@type': 'Service', name: service.name, url: abs(service.path) },
        author: { '@id': `${site}/#organization` },
        publisher: { '@id': `${site}/#organization` },
        mainEntityOfPage: abs(path),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Use cases',
            item: `${site}/#use-cases`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: story.useCase.title,
            item: abs(path),
          },
        ],
      },
    ],
  };
}

function servicePage(sv: ServiceLine): Page {
  const path = pathToService(sv.id);
  const offering = offerings.find((o) => o.name === sv.name)!;
  return {
    path,
    title: `${sv.name}: ${sv.tagline.replace(/\.$/, '')} | ${brand.name}`,
    description: clip(`${sv.outcome} ${sv.summary}`),
    ogType: 'website',
    jsonLd: [
      organization,
      serviceLd(offering),
      {
        '@type': 'WebPage',
        '@id': `${abs(path)}#webpage`,
        url: abs(path),
        name: `${sv.name} | ${brand.name}`,
        description: clip(sv.summary, 300),
        about: { '@id': `${abs(path)}#service` },
        isPartOf: { '@id': `${site}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${site}/#services` },
          { '@type': 'ListItem', position: 3, name: sv.name, item: abs(path) },
        ],
      },
    ],
  };
}

export const pages: Page[] = [homePage(), ...services.map(servicePage), ...stories.map(useCasePage)];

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
    `<meta property="og:type" content="${page.ogType}" />`,
    `<meta property="og:site_name" content="${brand.name}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${brand.name}: ${esc(brand.tagline)}" />`,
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

export function sitemapXml(lastmod: string) {
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${p.path === '/' ? '1.0' : p.path.startsWith('/services/') ? '0.9' : '0.7'}</priority>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function llmsTxt() {
  const useCases = stories.map(
    (st) => `- [${st.useCase.title}](${abs(pathToUseCase(st.id))}): ${st.tag}. ${clip(st.useCase.problem, 180)}`
  );
  const byGroup = (group: string) =>
    offerings
      .filter((o) => o.group === group)
      .map((o) => `- **[${o.name}](${abs(o.path)})**: ${o.description}`)
      .join('\n');
  return `# ${brand.name}

> ${brand.name} (${brand.tagline}) helps businesses find the right buyers and earn their attention. We research the accounts and markets worth your time, and build the LinkedIn and social presence that makes buyers recognise your name. We work with teams in the UK and India.

## Services

### Intelligence

${byGroup('Intelligence')}

### Brand

${byGroup('Brand')}

### Tailored

${byGroup('Tailored')}

Something not listed? Book a free 30-minute call. We'll tell you whether it's within our expertise, and if it is, we'll send a written scope and a fixed quote within 3 working days.

## Signals we track

${signals.map((sg, i) => (i ? sg.toLowerCase() : sg)).join(', ')}. Every signal on an account links back to where it was found, with its date. Wrong signals and bounced emails are replaced free.

## Markets

${markets.join(' and ')}. Industries we serve: ${industries.map((i) => i.name).join(', ')}.

## Use cases: ${USE_CASE_SERVICE}

${useCases.join('\n')}

## Links

- [Home](${site}/)
- [Services](${site}/#services)
${offerings.map((o) => `- [${o.name}](${abs(o.path)})`).join('\n')}
- [FAQ](${site}/#faq)
- [Book a demo](${site}/#book-demo)
- [See your top accounts (free preview)](${site}/#top-accounts)
- [LinkedIn](${brand.linkedin})

## Contact

Email: ${brand.email}
`;
}

import { brand } from './brand';
import { faqs } from './content/faqs';
import { beliefs, contact, exampleAccount, hero, howWeWork, markets, whatYouGet } from './content/home';

/**
 * Everything a crawler or AI tool reads besides the page itself: the page's head tags and structured data, and the
 * robots.txt, sitemap.xml and llms.txt files. scripts/prerender.mjs writes them all at build time.
 */

const site = brand.siteUrl;
const HOME_TITLE = `${brand.tm} | Know who's ready to buy`;
const HOME_DESCRIPTION = `${brand.tm} tells B2B teams which companies are ready to buy, and why. Every account comes with the evidence, the right people to contact and a first message, so your team just sells.`;

/** The one thing we offer, as the structured data and llms.txt describe it. */
const OFFER =
  'We watch your market every day for public buying signals and send your team ready-to-work accounts every week. Each account comes with the signal and its source and date, why now, the decision maker, champion and budget owner, and a first message. The scope is shaped with each customer.';

/** We work with B2B teams anywhere in the world. */
const areaServed = { '@type': 'Place', name: 'Worldwide' };

export interface Page {
  path: string;
  title: string;
  description: string;
  jsonLd: object[];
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
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: brand.email, areaServed },
};

/** The site's one page. */
export const page: Page = {
  path: '/',
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  jsonLd: [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      url: `${site}/`,
      name: brand.name,
      publisher: { '@id': `${site}/#organization` },
    },
    {
      '@type': 'Service',
      '@id': `${site}/#service`,
      name: 'Account intelligence',
      serviceType: 'B2B account intelligence',
      description: OFFER,
      provider: { '@id': `${site}/#organization` },
      areaServed,
      audience: { '@type': 'BusinessAudience', audienceType: 'B2B sales and marketing teams' },
      url: `${site}/`,
    },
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

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The tags that go in the page's <head>. */
export function headTags(p: Page) {
  const url = `${site}${p.path}`;
  const image = `${site}/og-image.png`;
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': p.jsonLd,
  }).replace(/</g, '\\u003c');
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${brand.tm}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${brand.tm}: ${esc(brand.tagline)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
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
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}/</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

export function llmsTxt() {
  const a = exampleAccount;
  return `# ${brand.tm}

> ${hero.title} ${hero.titleEnd} ${hero.lead} ${brand.tm} (${brand.tagline}) works with B2B sales and marketing teams worldwide.

## What we offer

${OFFER}

## What you get

${whatYouGet.map((w) => `- **${w.title}.** ${w.text}`).join('\n')}

## How we work

${howWeWork.map((s, i) => `${i + 1}. ${s}`).join('\n')}

Markets we know well: ${markets}.

## An example account

An example for ${a.forSeller}. The company and people are illustrative.

- **Company:** ${a.company} (${a.about.join(', ')})
- **The signal:** ${a.signals.map((s) => `${s.text} (${s.source}, ${s.when.toLowerCase()})`).join('; ')}
- **Why now:** ${a.whyNow}
- **Who to contact:** ${a.people.map((p) => `${p.name}, ${p.title} (${p.role.toLowerCase()})`).join('; ')}
- **The opening line:** "${a.message.body}"

## What we believe

${beliefs.map((b) => `- **${b.title}.** ${b.text}`).join('\n')}

## FAQ

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Contact

${contact.line}

- Email: ${brand.email}
- [Contact form](${site}/#contact)
- [LinkedIn](${brand.linkedin})
`;
}

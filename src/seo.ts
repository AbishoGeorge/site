import { brand } from './brand';
import { faqs } from './content/faqs';
import { industries } from './content/industries';
import { CONTACT_PATH } from './content/contact';
import { BLOG_PATH, postPath, posts, type Post } from './content/blog';
import { CAREERS_PATH, openRole, people } from './content/careers';
import { ENGINE_NAME, ENGINE_PATH, buyingRoles, engineSteps, scoring, signalSources } from './content/engine';
import { SERVICES_PATH, serviceById, servicePath, services, type ServiceLine } from './content/services';
import { USE_CASE_SERVICE, stories, type Story } from './content/stories';
import { pathToUseCase } from './components/usecases/links';

/**
 * Everything a crawler or AI tool reads besides the page itself: each page's head tags and structured data, and the
 * robots.txt, sitemap.xml and llms.txt files. scripts/prerender.mjs writes them all at build time.
 */

const site = brand.siteUrl;
export const HOME_TITLE = "Databery™ | Know who's ready to buy";
const HOME_DESCRIPTION =
  'Databery™ helps B2B teams find the right buyers and earn their attention. Account Map finds the accounts in a buying window now, with dated evidence and verified contacts; Market Entry Program prepares you for a new market; Executive & Company Content and Brand & Social Presence build your name; Custom Engagement covers the rest. For B2B teams worldwide.';
const SERVICES_DESCRIPTION =
  'Databery™ services: Account Map and Market Entry Program for intelligence, Executive & Company Content and Brand & Social Presence for your brand, and Custom Engagement for anything built around a specific goal.';
const ENGINE_DESCRIPTION =
  'How Databery™ finds accounts that are ready to buy for Account Map and the Market Entry Program: public signal sources, scoring on fit and timing, verification at the source, people mapping and delivery.';

/** One line per service, as the structured data describes it. */
const describe = (s: ServiceLine) => `${s.outcome} ${s.summary}`;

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
  serviceType: s.name,
  category: s.group,
  description: describe(s),
  provider: { '@id': `${site}/#organization` },
  areaServed,
  audience: { '@type': 'BusinessAudience', audienceType: 'Business leaders, sales and marketing teams' },
  url: abs(servicePath(s.id)),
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
    title: `${s.name}: ${s.tagline.replace(/\.$/, '')} | ${brand.tm}`,
    description: clip(`${s.outcome} ${s.summary}`),
    jsonLd: [
      organization,
      serviceLd(s),
      {
        '@type': 'WebPage',
        '@id': `${abs(path)}#webpage`,
        url: abs(path),
        name: `${s.name} | ${brand.tm}`,
        description: clip(s.summary, 300),
        about: { '@id': `${abs(path)}#service` },
        isPartOf: { '@id': `${site}/#website` },
      },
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
  const description = `Talk to ${brand.tm} about finding the right buyers and earning their attention. Tell us what you sell, pick the services you're interested in, and we'll set up a short call.`;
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

function careersPage(): Page {
  const description = `Careers at ${brand.tm}. Join a small team of passionate people who are very good at what they do. We are looking for creative minds who can add value to Databery and to our clients.`;
  return {
    path: CAREERS_PATH,
    title: `Careers | ${brand.tm}`,
    description: clip(description),
    jsonLd: [
      organization,
      {
        '@type': 'JobPosting',
        title: `${openRole.title} (${openRole.kind})`,
        description: [openRole.summary, ...openRole.about, 'What you might do: ' + openRole.mightDo.join('; ') + '.']
          .map((t) => `<p>${t}</p>`)
          .join(''),
        datePosted: openRole.posted,
        employmentType: ['FULL_TIME', 'CONTRACTOR'],
        hiringOrganization: { '@id': `${site}/#organization` },
        jobLocationType: 'TELECOMMUTE',
        applicantLocationRequirements: areaServed,
        directApply: false,
        url: `${abs(CAREERS_PATH)}#open-role`,
      },
      breadcrumbs([{ name: 'Careers', path: CAREERS_PATH }]),
    ],
  };
}

function blogPage(): Page {
  const description = `Insights from ${brand.tm} on account intelligence, market entry and B2B brand building.`;
  return {
    path: BLOG_PATH,
    title: `Blog | ${brand.tm}`,
    description,
    jsonLd: [
      organization,
      {
        '@type': 'Blog',
        name: `${brand.name} blog`,
        description,
        url: abs(BLOG_PATH),
        publisher: { '@id': `${site}/#organization` },
        blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(postPath(p.slug)), datePublished: p.date })),
      },
      breadcrumbs([{ name: 'Blog', path: BLOG_PATH }]),
    ],
  };
}

function postPage(p: Post): Page {
  const path = postPath(p.slug);
  return {
    path,
    title: `${p.title} | ${brand.tm}`,
    description: clip(p.excerpt),
    type: 'article',
    jsonLd: [
      organization,
      {
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        dateModified: p.date,
        articleSection: p.category,
        author: { '@id': `${site}/#organization` },
        publisher: { '@id': `${site}/#organization` },
        mainEntityOfPage: abs(path),
        image: `${site}/og-image.png`,
      },
      breadcrumbs([
        { name: 'Blog', path: BLOG_PATH },
        { name: p.title, path },
      ]),
    ],
  };
}

function useCasePage(story: Story): Page {
  const path = pathToUseCase(story.id);
  const service = serviceById('account-map')!;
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
          '@id': `${abs(servicePath(service.id))}#service`,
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
  careersPage(),
  blogPage(),
  ...posts.map(postPage),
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
  const serviceBlock = (s: ServiceLine) =>
    [
      `### [${s.name}](${abs(servicePath(s.id))}) (${s.group})`,
      '',
      `${s.outcome} ${s.summary}`,
      '',
      ...s.highlights.map((h) => `- ${h}`),
    ].join('\n');

  return `# ${brand.tm}

> ${brand.tm} (${brand.tagline}) helps B2B teams find the right buyers and earn their attention. We research the accounts and markets worth your time, and build the LinkedIn and social presence that makes buyers recognise your name. We work with B2B teams worldwide, wherever their buyers are.

## Services

${services.map(serviceBlock).join('\n\n')}

Something not listed? Book a free 30-minute call. We'll tell you whether it's within our expertise, and if it is, we'll send a written scope and a fixed quote within 3 working days.

## How it works: ${ENGINE_NAME}

Account Map and the Market Entry Program run on the same process ([details](${abs(ENGINE_PATH)})).

1. Signal sources (all public): ${signalSources.map((src) => `${src.title.toLowerCase()} (${src.examples.toLowerCase()})`).join('; ')}.
2. Scoring: fit (${scoring.fit.toLowerCase().replace(/\.$/, '')}) and timing (${scoring.timing.toLowerCase().replace(/\.$/, '')}). ${scoring.rule}
3. Verification: every signal is checked against its original source and dated; if a signal can't be shown, it isn't sent. Contacts are verified before delivery.
4. People mapping: ${buyingRoles.map((r) => r.role.toLowerCase()).join(', ')} for each account, not just one name.
5. Delivery: to your CRM, your inbox or a shared sheet, with an outreach angle written from each account's signal. Wrong signals and bounced emails are replaced free.

## Blog

${posts.map((p) => `- [${p.title}](${abs(postPath(p.slug))}): ${p.excerpt}`).join('\n')}

## Careers

One open role: ${openRole.title} (${openRole.kind}, ${openRole.location}). ${openRole.summary} Our people: ${people.map((x) => x.title.toLowerCase()).join('; ')}. Apply at ${abs(CAREERS_PATH)}.

## Markets

Worldwide: we work with B2B teams in any country and track signals wherever their buyers are. Industries we serve: ${industries.map((i) => i.name).join(', ')}.

## Use cases: ${USE_CASE_SERVICE}

${stories.map((st) => `- [${st.useCase.title}](${abs(pathToUseCase(st.id))}): ${st.tag}. ${clip(st.useCase.problem, 180)}`).join('\n')}

## Links

- [Home](${site}/)
- [Services](${abs(SERVICES_PATH)})
${services.map((sv) => `- [${sv.name}](${abs(servicePath(sv.id))})`).join('\n')}
- [How it works](${abs(ENGINE_PATH)})
- [FAQ](${site}/#faq)
- [Blog](${abs(BLOG_PATH)})
- [Careers](${abs(CAREERS_PATH)})
- [Contact us or book a call](${abs(CONTACT_PATH)})
- [LinkedIn](${brand.linkedin})

## Contact

Email: ${brand.email}
`;
}

import { brand, cta } from './brand';
import { faqs, faqsForService, homeFaqs, servicesFaqs, type Faq } from './content/faqs';
import { CONTACT_PATH } from './content/contact';
import { BLOG_PATH, plainText, postPath, posts, type Post } from './content/blog';
import { GLOSSARY_PATH, glossary } from './content/glossary';
import { CAREERS_PATH, openRole, people } from './content/careers';
import { ACCOUNT_MAP_PROCESS, ENGINE_NAME, ENGINE_PATH, engineFaqQuestions, principles, processes, verification } from './content/engine';
import {
  SERVICES_PATH,
  serviceById,
  serviceDetails,
  serviceGroups,
  servicePath,
  services,
  type ServiceId,
  type ServiceLine,
} from './content/services';
import { USE_CASE_SERVICE, stories, type Story } from './content/stories';
import { pathToUseCase } from './components/usecases/links';
import { FAQ_PATH, USE_CASES_PATH } from './route';
import { pageUpdated } from './content/updated';
import type { Source } from './content/sources';
import { accountMapComparison, atAGlance } from './content/company';
import { postCover } from './content/postCovers';
import { industryImage } from './components/usecases/industryImage';
// The self-hosted fonts' latin files, preloaded on every page. Vite resolves these to the same hashed /assets/ files
// that the bundled @font-face rules (imported in src/entry-client.tsx) point to.
import manropeLatin from '@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url';
import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';

/**
 * Everything a crawler or AI tool reads besides the page itself: each page's head tags and structured data, and the
 * robots.txt, sitemap.xml and llms.txt files. scripts/prerender.mjs writes them all at build time.
 *
 * SOURCE OF TRUTH: the finalised deck. Every claim below is a deck fact (Bengaluru-based, B2B companies in India,
 * the six services in three groups, and their numbers). Titles stay within 60 characters and descriptions within
 * 155, and no copy here uses en or em dashes.
 */

const site = brand.siteUrl;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

/**
 * The deck's About text (slide 2), used as the organization's description. It opens with the one canonical sentence
 * (brand.description) that the home meta description, the footer and llms.txt also use.
 */
const ABOUT = `${brand.description} Our researchers verify every signal, source and contact, and our writers turn your expertise into posts in your voice.`;

/** The home title leads with the brand, then what we do in the words people search for. */
export const HOME_TITLE = `${brand.name} | B2B Account Intelligence & Content in India`;
const HOME_DESCRIPTION = `${brand.description} Find buyers with dated signals and be the name they know.`;

const SERVICES_DESCRIPTION =
  'Find buyers with Account Map and Market Entry Program. Build your brand with posts in your voice and a website that wins buyers. Or plan a custom project.';

/**
 * Hand-written title and meta description for each service page. Each title carries the one search a buyer in India
 * would type for that service (the keyword map in docs/seo-aeo-geo-plan.md); the page's H1 stays the service name.
 */
const serviceMeta: Record<ServiceId, { title: string; description: string }> = {
  'account-map': {
    title: 'Account Map: B2B accounts with buying signals in India',
    description:
      '25 to 50 accounts with recent buying signals, each linked to a dated source and scored for fit and timing, with 3 to 5 verified contacts per account.',
  },
  'market-entry-program': {
    title: 'Market Entry Program: market entry research in India',
    description:
      'Who should you target in a new market? We assess demand and barriers to entry, compare 5 to 8 competitors and give you 50 target accounts.',
  },
  'executive-company-content': {
    title: 'LinkedIn ghostwriting for executives in India',
    description:
      'We interview you for 45 to 60 minutes, then turn your answers into 8 to 12 LinkedIn posts a month in your voice. Every post needs your approval.',
  },
  'brand-social-presence': {
    title: 'Brand & Social Presence: B2B social media posts in India',
    description:
      "We turn buyer questions and product demos into 12 to 16 posts a month for your company's social pages, with a brand guide and a monthly report.",
  },
  'website-search-optimisation': {
    title: 'Website & Search Optimisation: SEO and AEO in India',
    description:
      'A website that turns visits into enquiries: redesign around how buyers choose, SEO for Google, AEO for AI assistants and faster pages on every device.',
  },
  'custom-engagement': {
    title: 'Custom Engagement: research, accounts and posts',
    description:
      'Launching in a new market? We combine market research, a target account list and LinkedIn posts. Free 30-minute call, written scope in 3 working days.',
  },
};

/** Bengaluru, India. Used by the Organization and the JobPosting. */
const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Bengaluru',
  addressRegion: 'Karnataka',
  addressCountry: 'IN',
};

/** We work with B2B companies in India (deck slide 2). */
const areaServed = { '@type': 'Country', name: 'India' };

const audience = {
  '@type': 'BusinessAudience',
  audienceType: 'Sales and marketing teams at B2B companies in India',
};

export interface Page {
  path: string;
  title: string;
  description: string;
  /** Open Graph type: "website" for most pages, "article" for blog posts and use cases. */
  type?: 'website' | 'article';
  /** When the page's content last changed (YYYY-MM-DD), for the sitemap. */
  lastmod: string;
  /** Kept out of the sitemap and marked noindex (the 404 page). */
  noindex?: boolean;
  jsonLd: object[];
}

const abs = (path: string) => `${site}${path}`;

/** Drops the ™ sign: search snippets, structured data and llms.txt use the plain name. */
const plain = (text: string) => text.replace(/\s?™/g, '');

/** Cuts text to at most `max` characters at a word boundary, ending with an ellipsis. */
function clip(text: string, max = DESCRIPTION_MAX) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '')}…`;
}

/** Words a shortened title should not end on. */
const DANGLING = new Set(
  'a an and are as at be being by for from in is not of on or the to with your'.split(' ')
);

/**
 * "<main> | Databery". Titles, descriptions and structured data use the plain name: the ™ sign stays in the visible
 * logo and copy, where people read it, and out of search snippets and AI answers.
 * When that would pass 60 characters the brand suffix is dropped, and only a `main` that is
 * still too long is shortened at a word boundary.
 */
function pageTitle(main: string) {
  const suffix = ` | ${brand.name}`;
  if (main.length + suffix.length <= TITLE_MAX) return main + suffix;
  if (main.length <= TITLE_MAX) return main;
  const words = main.slice(0, TITLE_MAX + 1).split(' ');
  words.pop();
  while (words.length > 1 && DANGLING.has(words[words.length - 1].toLowerCase().replace(/[,.;:]$/, ''))) words.pop();
  return words.join(' ').replace(/[,.;:]$/, '');
}

const organization = {
  '@type': 'Organization',
  '@id': `${site}/#organization`,
  name: brand.name,
  // TODO(owner): add legalName (the registered company name) and foundingDate once confirmed. Not guessed here.
  url: `${site}/`,
  // TODO(owner): a square logo file (at least 512 x 512 px, PNG or SVG) at /logo.png would serve search results and
  // knowledge panels better than the 180 px app icon used here.
  logo: `${site}/apple-touch-icon.png`,
  image: `${site}/og-image.png`,
  slogan: brand.positioning,
  description: ABOUT,
  // What the company works on, in the words of its six services.
  knowsAbout: [
    'Account intelligence',
    'B2B buying signals',
    'Market entry research',
    'Executive LinkedIn content',
    'B2B social media content',
    'Website redesign',
    'Search engine optimisation (SEO)',
    'Answer engine optimisation (AEO)',
    'Website performance',
  ],
  email: brand.email,
  // TODO(owner): add each official profile as it exists (Crunchbase, G2, Clutch, X, YouTube). LinkedIn only for now.
  sameAs: [brand.linkedin],
  address,
  areaServed,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: brand.email,
    areaServed,
    availableLanguage: 'English',
  },
};

const website = {
  '@type': 'WebSite',
  '@id': `${site}/#website`,
  url: `${site}/`,
  name: brand.name,
  description: `${brand.tagline}. ${brand.positioning}`,
  inLanguage: 'en-IN',
  publisher: { '@id': `${site}/#organization` },
};

/** The use cases were first published on 2 November 2026 (the first commit of content/stories.ts). */
const USE_CASES_PUBLISHED = '2026-11-02';

const serviceLd = (s: ServiceLine) => ({
  '@type': 'Service',
  '@id': `${abs(servicePath(s.id))}#service`,
  name: s.name,
  serviceType: s.name,
  category: s.group,
  description: s.summary,
  provider: { '@id': `${site}/#organization` },
  areaServed,
  audience,
  url: abs(servicePath(s.id)),
  // Deliberately no offers or prices: every engagement is scoped and priced after a free call.
  isRelatedTo: serviceDetails[s.id].related.map((id) => ({ '@id': `${abs(servicePath(id))}#service` })),
});

const faqLd = (items: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: plain(f.q),
    acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
  })),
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
    description: HOME_DESCRIPTION,
    lastmod: pageUpdated.home,
    jsonLd: [
      organization,
      ...services.map(serviceLd),
      // Only the questions the home page shows; the full list is on the services overview.
      faqLd(homeFaqs),
    ],
  };
}

function servicesPage(): Page {
  return {
    path: SERVICES_PATH,
    title: pageTitle('B2B research and content services in India'),
    description: SERVICES_DESCRIPTION,
    lastmod: pageUpdated.services,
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
      faqLd(servicesFaqs),
      breadcrumbs([{ name: 'Services', path: SERVICES_PATH }]),
    ],
  };
}

function servicePage(s: ServiceLine): Page {
  const path = servicePath(s.id);
  const meta = serviceMeta[s.id];
  const title = pageTitle(meta.title);
  return {
    path,
    title,
    description: clip(meta.description),
    lastmod: pageUpdated.service,
    jsonLd: [
      organization,
      serviceLd(s),
      {
        '@type': 'WebPage',
        '@id': `${abs(path)}#webpage`,
        url: abs(path),
        name: title,
        description: s.summary,
        about: { '@id': `${abs(path)}#service` },
        isPartOf: { '@id': `${site}/#website` },
      },
      breadcrumbs([
        { name: 'Services', path: SERVICES_PATH },
        { name: s.name, path },
      ]),
      // The questions the page shows about this service, if it has its own.
      ...(faqsForService(s.id).length ? [faqLd(faqsForService(s.id))] : []),
    ],
  };
}

function enginePage(): Page {
  const description =
    'How each Databery service works, step by step: Account Map, Market Entry Program, LinkedIn and social posts, website and search, and custom projects.';
  const engineFaqs = engineFaqQuestions.map((q) => faqs.find((f) => f.q === q)).filter((f): f is Faq => !!f);
  return {
    path: ENGINE_PATH,
    title: pageTitle('How it works: from research to conversations'),
    description: clip(description),
    lastmod: pageUpdated.engine,
    jsonLd: [
      organization,
      {
        '@type': 'WebPage',
        '@id': `${abs(ENGINE_PATH)}#webpage`,
        url: abs(ENGINE_PATH),
        name: `${ENGINE_NAME}: how ${brand.name} services work`,
        description,
        isPartOf: { '@id': `${site}/#website` },
      },
      // One HowTo per service, each step anchored to its row on the page.
      ...processes.map((pr) => {
        const s = serviceById(pr.id)!;
        return {
          '@type': 'HowTo',
          '@id': `${abs(ENGINE_PATH)}#${pr.id}`,
          name: pr.id === 'account-map' ? `${ACCOUNT_MAP_PROCESS}: how ${brand.name} builds an ${USE_CASE_SERVICE}` : `How ${s.name} works`,
          description: pr.lead,
          about: { '@id': `${abs(servicePath(pr.id))}#service` },
          step: pr.steps.map((st, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: st.title,
            text: st.text,
            url: `${abs(ENGINE_PATH)}#${st.id}`,
          })),
        };
      }),
      faqLd(engineFaqs),
      breadcrumbs([{ name: 'How it works', path: ENGINE_PATH }]),
    ],
  };
}

function contactPage(): Page {
  const description = `Tell us what you sell and who you want to reach, and we'll help you decide where to start. Book a free 30-minute call with ${brand.name}.`;
  return {
    path: CONTACT_PATH,
    title: pageTitle(cta.long),
    description: clip(description),
    lastmod: pageUpdated.contact,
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
  const description = `Join ${brand.name} in Bengaluru, full-time and hybrid: researchers who check the source and writers who find the voice. Apply by email.`;
  return {
    path: CAREERS_PATH,
    title: pageTitle('Careers in Bengaluru: do work that matters'),
    description: clip(description),
    lastmod: pageUpdated.careers,
    jsonLd: [
      organization,
      {
        '@type': 'JobPosting',
        title: `${openRole.title} (${openRole.kind})`,
        description: [
          openRole.summary,
          ...openRole.about,
          'What you might do: ' + openRole.mightDo.join('; ') + '.',
          'What we look for: ' + openRole.lookFor.join('; ') + '.',
          'What we offer: ' + openRole.offer.join('; ') + '.',
        ]
          .map((t) => `<p>${t}</p>`)
          .join(''),
        // No validThrough: the role has no closing date. Remove the JobPosting when the role is filled.
        datePosted: openRole.posted,
        employmentType: 'FULL_TIME',
        hiringOrganization: { '@id': `${site}/#organization` },
        // A hybrid role based in Bengaluru (content/careers.ts openRole.location and type).
        jobLocation: { '@type': 'Place', address },
        directApply: false,
        url: `${abs(CAREERS_PATH)}#open-role`,
      },
      breadcrumbs([{ name: 'Careers', path: CAREERS_PATH }]),
    ],
  };
}

function blogPage(): Page {
  const description = `Notes from ${brand.name} on buying signals worth acting on, questions to answer before a new market, and LinkedIn posts that sound like you.`;
  return {
    path: BLOG_PATH,
    title: pageTitle('Blog: notes on buyers, timing and voice'),
    description: clip(description),
    lastmod: [pageUpdated.blog, ...posts.map((p) => p.updated ?? p.date)].sort().pop()!,
    jsonLd: [
      organization,
      {
        '@type': 'Blog',
        '@id': `${abs(BLOG_PATH)}#blog`,
        name: `${brand.name} blog`,
        description,
        url: abs(BLOG_PATH),
        inLanguage: 'en-IN',
        publisher: { '@id': `${site}/#organization` },
        blogPost: posts.map((p) => ({
          '@type': 'BlogPosting',
          '@id': `${abs(postPath(p.slug))}#article`,
          headline: p.title,
          url: abs(postPath(p.slug)),
          datePublished: p.date,
        })),
      },
      breadcrumbs([{ name: 'Blog', path: BLOG_PATH }]),
    ],
  };
}

function postPage(p: Post): Page {
  const path = postPath(p.slug);
  return {
    path,
    title: pageTitle(p.seoTitle ?? p.title),
    description: clip(p.excerpt),
    type: 'article',
    lastmod: p.updated ?? p.date,
    jsonLd: [
      organization,
      {
        '@type': 'BlogPosting',
        '@id': `${abs(path)}#article`,
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        dateModified: p.updated ?? p.date,
        articleSection: p.category,
        inLanguage: 'en-IN',
        wordCount: postWords(p),
        // The byline is "The Databery team", so the author is the organization. When named authors are added, this
        // becomes a Person node (name, url of an author page, sameAs LinkedIn) and the byline shows their name.
        author: { '@type': 'Organization', '@id': `${site}/#organization`, name: brand.name, url: `${site}/` },
        publisher: { '@id': `${site}/#organization` },
        isPartOf: { '@id': `${abs(BLOG_PATH)}#blog` },
        about: { '@id': `${abs(servicePath(p.service))}#service` },
        mainEntityOfPage: abs(path),
        image: postCover[p.slug] ? abs(postCover[p.slug].src) : `${site}/og-image.png`,
        // The "Sources and further reading" list shown under the article.
        ...(p.sources?.length ? { citation: p.sources.map(citation) } : {}),
      },
      breadcrumbs([
        { name: 'Blog', path: BLOG_PATH },
        { name: p.title, path },
      ]),
    ],
  };
}

/** A source the article lists, as a schema.org citation. */
const citation = (src: Source) => ({ '@type': 'CreativeWork', name: src.name, url: src.url });

/** The article's word count, from the same text the page shows. */
const postWords = (p: Post) =>
  p.sections
    .flatMap((s) => [s.heading ?? '', ...s.paragraphs, ...(s.list ?? [])])
    .map(plainText)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

function faqPage(): Page {
  const description = `Answers about ${brand.name}: which service to start with, what each one includes, how a project starts, and what happens if a signal is wrong.`;
  return {
    path: FAQ_PATH,
    title: pageTitle('FAQ: our services and how a project starts'),
    description: clip(description),
    lastmod: pageUpdated.faq,
    jsonLd: [
      organization,
      { '@type': 'WebPage', name: 'Frequently asked questions', description },
      // Every question, from the same list the page shows (content/faqs.ts).
      faqLd(faqs),
      breadcrumbs([{ name: 'FAQ', path: FAQ_PATH }]),
    ],
  };
}

function glossaryPage(): Page {
  const description =
    'Plain definitions of B2B sales terms: buying signal, trigger event, ideal customer profile, intent data, fit and timing, verified contact and more.';
  return {
    path: GLOSSARY_PATH,
    title: pageTitle('Glossary: B2B sales and buying signal terms'),
    description: clip(description),
    lastmod: pageUpdated.glossary,
    jsonLd: [
      organization,
      { '@type': 'WebPage', name: 'Glossary of B2B sales terms', description },
      {
        '@type': 'DefinedTermSet',
        '@id': `${abs(GLOSSARY_PATH)}#terms`,
        name: `${brand.name} glossary of B2B sales terms`,
        url: abs(GLOSSARY_PATH),
        hasDefinedTerm: glossary.map((t) => ({
          '@type': 'DefinedTerm',
          '@id': `${abs(GLOSSARY_PATH)}#${t.id}`,
          name: t.term,
          ...(t.aka ? { alternateName: t.aka } : {}),
          description: plainText(t.definition),
          url: `${abs(GLOSSARY_PATH)}#${t.id}`,
          inDefinedTermSet: { '@id': `${abs(GLOSSARY_PATH)}#terms` },
        })),
      },
      breadcrumbs([{ name: 'Glossary', path: GLOSSARY_PATH }]),
    ],
  };
}

function caseIndexPage(): Page {
  const description = `Illustrative examples of how an ${USE_CASE_SERVICE} finds accounts with recent buying signals, industry by industry. The companies in them are fictional.`;
  return {
    path: USE_CASES_PATH,
    title: pageTitle('Example buying signals by industry'),
    description: clip(description),
    lastmod: pageUpdated.useCases,
    jsonLd: [
      organization,
      {
        '@type': 'CollectionPage',
        name: `${brand.name} use cases`,
        description,
        url: abs(USE_CASES_PATH),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: stories.map((st, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: st.useCase.title,
            url: abs(pathToUseCase(st.id)),
          })),
        },
      },
      breadcrumbs([{ name: 'Use cases', path: USE_CASES_PATH }]),
    ],
  };
}

function useCasePage(story: Story): Page {
  const path = pathToUseCase(story.id);
  const service = serviceById('account-map')!;
  const description = `Illustrative example (${story.tag}): ${story.useCase.problem}`;
  return {
    path,
    // "Example:" marks the use case as illustrative in search results, and keeps every title under the cap with
    // the brand suffix.
    title: pageTitle(`Example: ${story.tag} buying signals`),
    description: clip(description),
    type: 'article',
    lastmod: pageUpdated.useCase,
    jsonLd: [
      organization,
      {
        '@type': 'Article',
        headline: story.useCase.title,
        description: clip(description, 300),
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
        datePublished: USE_CASES_PUBLISHED,
        dateModified: pageUpdated.useCase,
        inLanguage: 'en-IN',
        ...(industryImage[story.id] ? { image: abs(industryImage[story.id].src) } : {}),
      },
      breadcrumbs([
        { name: 'Use cases', path: USE_CASES_PATH },
        { name: story.useCase.title, path },
      ]),
    ],
  };
}

/** Written to dist/404.html, not to a path of its own. */
export const notFoundPage: Page = {
  path: '/404/',
  title: pageTitle('Page not found'),
  description: 'This page does not exist. Find our services, how we verify accounts, example buying signals, the blog and our contact details from here.',
  lastmod: pageUpdated.home,
  noindex: true,
  jsonLd: [organization],
};

/** The schema.org types that describe a page itself. */
const PAGE_TYPES = new Set(['WebPage', 'CollectionPage', 'ContactPage', 'AboutPage', 'ItemPage']);

/**
 * Ties every page into one graph: the WebSite node on every page, and one page node (WebPage unless the page already
 * has a more specific one) with an @id, isPartOf the website, its language, dateModified and its breadcrumb.
 */
function linked(page: Page): Page {
  const url = abs(page.path);
  const nodes = page.jsonLd as Record<string, unknown>[];
  const crumb = nodes.find((n) => n['@type'] === 'BreadcrumbList');
  if (crumb) crumb['@id'] = `${url}#breadcrumb`;
  let pageNode = nodes.find((n) => PAGE_TYPES.has(n['@type'] as string));
  if (!pageNode) {
    pageNode = { '@type': 'WebPage', name: page.title, description: page.description };
    nodes.push(pageNode);
  }
  Object.assign(pageNode, {
    '@id': `${url}#webpage`,
    url,
    isPartOf: { '@id': `${site}/#website` },
    inLanguage: 'en-IN',
    dateModified: page.lastmod,
    ...(crumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  });
  if (page.path === '/') pageNode.about = { '@id': `${site}/#organization` };
  // Articles point at their page.
  for (const n of nodes) {
    if (n['@type'] === 'Article' || n['@type'] === 'BlogPosting') n.mainEntityOfPage = { '@id': `${url}#webpage` };
  }
  return { ...page, jsonLd: [nodes[0], website, ...nodes.slice(1)] };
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
  faqPage(),
  glossaryPage(),
  caseIndexPage(),
  ...stories.map(useCasePage),
].map(linked);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The tags that go in a page's <head>. */
export function headTags(page: Page) {
  const url = abs(page.path);
  const image = `${site}/og-image.png`;
  const ld = plain(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': page.jsonLd,
    })
  ).replace(/</g, '\\u003c');
  return plain([
    `<link rel="preload" href="${manropeLatin}" as="font" type="font/woff2" crossorigin />`,
    `<link rel="preload" href="${interLatin}" as="font" type="font/woff2" crossorigin />`,
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    page.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${brand.name} blog" href="${abs(RSS_PATH)}" />`,
    `<meta property="og:type" content="${page.type ?? 'website'}" />`,
    `<meta property="og:site_name" content="${brand.name}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    ...(page.noindex ? [] : [`<meta property="og:url" content="${url}" />`]),
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${brand.name}: ${esc(brand.positioning)} ${esc(brand.tagline)}." />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${brand.name}: ${esc(brand.positioning)} ${esc(brand.tagline)}." />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].join('\n    '));
}

/**
 * Every crawler is welcome, for search, for AI answers and for AI training (owner decision, 15 Dec 2026). The bots
 * that matter most are named so each one sees an explicit rule, and each user agent is listed exactly once: one group
 * for the named bots, then the catch-all. Content-Signal (contentsignals.org) states the same permission for search,
 * AI input and AI training. Only /api/ (the contact form handler) is off limits.
 *
 * NOTE: Cloudflare's "managed robots.txt" (AI Crawl Control) prepends its own rules, which block AI training bots,
 * in front of this file. Turn it off in the Cloudflare dashboard, or the live file contradicts this one
 * (docs/seo-aeo-geo-plan.md, owner actions).
 */
export const ROBOTS_AGENTS = [
  // Search engines (Googlebot also crawls for AI Overviews and AI Mode; Bingbot also for Copilot)
  'Googlebot',
  'Bingbot',
  'Applebot',
  'DuckDuckBot',
  'YandexBot',
  // AI search indexes, and fetches made when a person asks an assistant
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'DuckAssistBot',
  'Meta-WebIndexer',
  'Meta-ExternalFetcher',
  'Amzn-SearchBot',
  'MistralAI-Index',
  'MistralAI-User',
  // AI training and model improvement
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
  'Amazonbot',
  'GoogleOther',
] as const;

export const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=yes';

export function robotsTxt() {
  const rules = [`Content-Signal: ${CONTENT_SIGNAL}`, 'Allow: /', 'Disallow: /api/'];
  return [
    '# Search engines and AI tools are welcome to read, cite and learn from this site.',
    '# Content signals: search, AI input and AI training are all allowed (https://contentsignals.org/).',
    '',
    ...ROBOTS_AGENTS.map((agent) => `User-agent: ${agent}`),
    ...rules,
    '',
    'User-agent: *',
    ...rules,
    '',
    `Sitemap: ${site}/sitemap.xml`,
    '',
  ].join('\n');
}

/** The blog's RSS feed, written to /blog/rss.xml. */
export const RSS_PATH = `${BLOG_PATH}rss.xml`;

const rfc822 = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

/** RSS 2.0: every article, newest first, with its summary and takeaways. */
export function rssXml() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const items = sorted
    .map((p) => {
      const url = abs(postPath(p.slug));
      const summary = [p.excerpt, ...(p.tldr ?? []).map((t) => `• ${t}`)].join('\n');
      return [
        '    <item>',
        `      <title>${esc(plain(p.title))}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(p.date)}</pubDate>`,
        `      <category>${esc(p.category)}</category>`,
        `      <description>${esc(plain(plainText(summary)))}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');
  const newest = sorted.map((p) => p.updated ?? p.date).sort().pop()!;
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${brand.name} blog</title>
    <link>${abs(BLOG_PATH)}</link>
    <atom:link href="${abs(RSS_PATH)}" rel="self" type="application/rss+xml" />
    <description>Notes on buying signals, new markets and LinkedIn posts in your voice, from ${brand.name}.</description>
    <language>en-IN</language>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

/** Sitemap priority: the home page first, then the services and other main pages, then articles and use cases. */
const priority = (p: Page) => (p.path === '/' ? '1.0' : p.type === 'article' ? '0.6' : '0.8');

/** Every page with the date its content last changed (Page.lastmod), not the build date. */
export function sitemapXml() {
  const urls = pages
    .filter((p) => !p.noindex)
    .map(
      (p) =>
        `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n    <priority>${priority(p)}</priority>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function llmsTxt() {
  return plain(llmsBody());
}

function llmsBody() {
  const serviceBlock = (s: ServiceLine) =>
    [`### [${s.name}](${abs(servicePath(s.id))})`, '', s.summary, '', ...s.highlights.map((h) => `- ${h}`)].join('\n');

  const groupBlock = ({ group, description, ids }: (typeof serviceGroups)[number]) =>
    [`## ${group}`, '', description, '', ids.map((id) => serviceBlock(serviceById(id)!)).join('\n\n')].join('\n');

  return `# ${brand.name}

> ${brand.positioning} ${brand.name}: ${brand.tagline.toLowerCase()}.

${ABOUT}

We help sales and marketing teams find the right buyers, write about what matters to them, and make sure the website those buyers visit turns them into conversations. Our services come in three groups: Find buyers, Build your brand and Plan a custom project.

## At a glance

${atAGlance.map((f) => `- ${f.label}: ${f.value}`).join('\n')}

${serviceGroups.map(groupBlock).join('\n\n')}

## How an Account Map compares with a lead database and intent data

The last two columns describe each approach in general, not any particular provider.

| | ${accountMapComparison.columns.join(' | ')} |
|---|${accountMapComparison.columns.map(() => '---').join('|')}|
${accountMapComparison.rows.map((r) => `| ${r.question} | ${r.values.join(' | ')} |`).join('\n')}

## How a project starts

1. Free 30-minute call: tell us your goal, audience and deadline.
2. Within 3 working days, if we can help, we send a written scope with a fixed price, delivery dates and milestones.

## ${ENGINE_NAME}

How each service works, step by step ([details](${abs(ENGINE_PATH)})). The same four habits sit behind every service:

${principles.map((pr) => `- **${pr.title}**: ${pr.text}`).join('\n')}

${processes
  .map((pr) => {
    const sv = serviceById(pr.id)!;
    const steps = pr.steps
      .map((st, i) => `${i + 1}. ${st.title}: ${st.text.charAt(0).toLowerCase()}${st.text.slice(1)}`)
      .join('\n');
    return `### How ${sv.name} works ([details](${abs(ENGINE_PATH)}#${pr.id}))\n\n${pr.lead}\n\n${steps}`;
  })
  .join('\n\n')}

${verification.title} ${verification.text}

## Worked example (fictional)

"Why call ABC Ltd this week?" You sell training software for new hires. In this fictional example, 200 of 1,000 companies fit your target profile. Last week's buying signals: new funding (company announcement, 3 Dec) and 40 job openings (ABC Ltd careers page, 5 Dec). Verified contact: Priya Rao, Head of HR, first call; the CFO approves the budget. Call before HR chooses a training platform for the new hires. Suggested opener: "How will you train 40 new hires over the next 2 to 3 months?"

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Glossary

Plain definitions of the terms we use ([full glossary](${abs(GLOSSARY_PATH)})):

${glossary.map((t) => `- **${t.term}** ([link](${abs(GLOSSARY_PATH)}#${t.id})): ${plainText(t.definition)}`).join('\n')}

## Use cases: illustrative examples

These show how an ${USE_CASE_SERVICE} could work in different industries. The companies in them are fictional.

${stories.map((st) => `- [${st.useCase.title}](${abs(pathToUseCase(st.id))}): ${st.tag}.`).join('\n')}

## Blog

${posts.map((p) => `- [${p.title}](${abs(postPath(p.slug))}): ${p.excerpt}`).join('\n')}

## Careers

One open role: ${openRole.title} (${openRole.kind}; ${openRole.type.toLowerCase()}; ${openRole.location}). ${openRole.summary} Our people: ${people.map((x) => x.title.toLowerCase()).join('; ')}. Apply at ${abs(CAREERS_PATH)}.

## Markets

We work with B2B companies in India, from our base in Bengaluru.

## Links

- [Home](${site}/)
- [Services](${abs(SERVICES_PATH)})
${services.map((sv) => `- [${sv.name}](${abs(servicePath(sv.id))})`).join('\n')}
- [How it works](${abs(ENGINE_PATH)})
- [FAQ](${abs(FAQ_PATH)})
- [Glossary](${abs(GLOSSARY_PATH)})
- [Use cases](${abs(USE_CASES_PATH)})
- [Blog](${abs(BLOG_PATH)})
- [Careers](${abs(CAREERS_PATH)})
- [${cta.long}](${abs(CONTACT_PATH)})
- [LinkedIn](${brand.linkedin})

## Contact

Email: ${brand.email}
Location: ${brand.location}
`;
}

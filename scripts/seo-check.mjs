// Checks the built site in dist for the basics search engines and AI tools rely on, and fails the build (exit 1) on
// any problem. Runs at the end of `npm run build`, or on its own with `npm run seo:check` after a build.
//
// Every page: a title (at most 60 characters, unique, no ™ sign), a meta description (at most 160 characters,
// unique), a canonical link to its own address (unique), exactly one <h1>, JSON-LD that parses and whose @id
// references all resolve. Site-wide: every internal link and #anchor resolves, the sitemap lists exactly the
// indexable pages, and robots.txt names the AI crawlers and the sitemap. The 404 page must be noindex instead of
// canonical.
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://databery.com';
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot'];

const errors = [];
const fail = (page, message) => errors.push(`${page}: ${message}`);

async function htmlFiles(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    if ((await stat(full)).isDirectory()) out.push(...(await htmlFiles(full)));
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
const one = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]) : undefined;
};

const pages = new Map(); // path -> html
for (const file of await htmlFiles(dist)) {
  const rel = relative(dist, file).split('\\').join('/');
  const path = rel === '404.html' ? '/404.html' : `/${rel.replace(/index\.html$/, '')}`;
  pages.set(path, await readFile(file, 'utf8'));
}

const seen = { title: new Map(), description: new Map(), canonical: new Map() };
const allIds = new Set();
const refsByPage = new Map();

for (const [path, html] of pages) {
  const head = html.slice(0, html.indexOf('</head>'));
  const title = one(head, /<title>([^<]*)<\/title>/);
  const description = one(head, /<meta name="description" content="([^"]*)"/);
  const canonical = one(head, /<link rel="canonical" href="([^"]*)"/);
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(head);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) fail(path, 'missing <title>');
  else {
    if (title.length > TITLE_MAX) fail(path, `title is ${title.length} characters (max ${TITLE_MAX}): "${title}"`);
    if (title.includes('™')) fail(path, `title contains ™: "${title}"`);
  }
  if (!description) fail(path, 'missing meta description');
  else {
    if (description.length > DESCRIPTION_MAX)
      fail(path, `description is ${description.length} characters (max ${DESCRIPTION_MAX})`);
    if (description.includes('™')) fail(path, 'description contains ™');
  }
  if (noindex) {
    if (canonical) fail(path, 'noindex page should not have a canonical link');
  } else if (!canonical) fail(path, 'missing canonical link');
  else if (canonical !== `${SITE}${path}`) fail(path, `canonical ${canonical} does not match ${SITE}${path}`);
  if (h1s !== 1) fail(path, `has ${h1s} <h1> elements (expected 1)`);

  for (const [key, value] of [
    ['title', title],
    ['description', description],
    ['canonical', canonical],
  ]) {
    if (!value) continue;
    if (seen[key].has(value)) fail(path, `duplicate ${key} (same as ${seen[key].get(value)})`);
    else seen[key].set(value, path);
  }

  const blocks = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) fail(path, 'no JSON-LD');
  const refs = new Set();
  for (const [, json] of blocks) {
    let data;
    try {
      data = JSON.parse(json);
    } catch (e) {
      fail(path, `JSON-LD does not parse: ${e.message}`);
      continue;
    }
    if (data['@context'] !== 'https://schema.org') fail(path, 'JSON-LD @context is not https://schema.org');
    const walk = (node, top) => {
      if (Array.isArray(node)) return node.forEach((n) => walk(n, false));
      if (!node || typeof node !== 'object') return;
      if (!node['@type'] && node['@id'] && Object.keys(node).length === 1) refs.add(node['@id']);
      else if (node['@id']) allIds.add(node['@id']);
      if (top && !node['@type']) fail(path, 'a top-level JSON-LD node has no @type');
      for (const v of Object.values(node)) walk(v, false);
    };
    for (const node of data['@graph'] ?? [data]) walk(node, true);
    if (JSON.stringify(data).includes('™')) fail(path, 'JSON-LD contains ™');
  }
  refsByPage.set(path, refs);
}

// Structured data must match what the page shows, and carry no ratings or reviews (owner rule: no fake trust
// signals). Every FAQ question and answer, glossary term and breadcrumb must be in the visible text; every
// BlogPosting and JobPosting must have the fields Google documents as required.
const visibleText = (html) =>
  decode(
    html
      .slice(html.indexOf('<body'))
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, ' ');
const norm = (t) => t.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
for (const [path, html] of pages) {
  const text = visibleText(html);
  const nodes = [];
  for (const [, json] of html.slice(0, html.indexOf('</head>')).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      const walk = (n) => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (!n || typeof n !== 'object') return;
        nodes.push(n);
        Object.values(n).forEach(walk);
      };
      walk(data['@graph'] ?? data);
    } catch {
      /* reported above */
    }
  }
  const types = (n) => [].concat(n['@type'] ?? []);
  for (const n of nodes) {
    const t = types(n);
    if (t.some((x) => ['AggregateRating', 'Review', 'Rating'].includes(x)) || n.aggregateRating || n.review)
      fail(path, 'JSON-LD contains a rating or review');
    if (n.offers || n.price || n.priceRange) fail(path, 'JSON-LD states an offer or price');
    if (t.includes('Question')) {
      const plainName = n.name.replace(/\s?\u2122/g, '');
      if (!text.replace(/\s?\u2122/g, '').includes(norm(plainName))) fail(path, `FAQ question not shown on the page: "${n.name}"`);
      const answer = norm(n.acceptedAnswer?.text ?? '').replace(/\s?\u2122/g, '');
      if (!answer || !text.replace(/\s?\u2122/g, '').includes(answer.slice(0, 80))) fail(path, `FAQ answer not shown on the page: "${n.name}"`);
    }
    if (t.includes('DefinedTerm') && !text.includes(norm(n.name))) fail(path, `glossary term not shown: "${n.name}"`);
    if (t.includes('BlogPosting') && n.mainEntityOfPage) {
      for (const k of ['headline', 'datePublished', 'dateModified', 'author', 'publisher', 'image'])
        if (!n[k]) fail(path, `BlogPosting has no ${k}`);
      if (n.headline && n.headline.length > 110) fail(path, 'BlogPosting headline is over 110 characters');
      if (n.author && !n.author.name) fail(path, 'BlogPosting author has no name');
      if (n.headline && !text.includes(norm(n.headline))) fail(path, 'BlogPosting headline is not the visible title');
    }
    if (t.includes('JobPosting')) {
      for (const k of ['title', 'description', 'datePosted', 'validThrough', 'hiringOrganization', 'jobLocation', 'employmentType'])
        if (!n[k]) fail(path, `JobPosting has no ${k}`);
      if (n.validThrough && n.validThrough.slice(0, 10) < new Date().toISOString().slice(0, 10))
        // A warning, not a failure: an expired role should not block an unrelated deploy.
        console.warn(`seo:check warning: ${path}: JobPosting validThrough ${n.validThrough} has passed. Update or remove openRole.closes in content/careers.ts.`);
    }
    if (t.includes('BreadcrumbList')) {
      const items = n.itemListElement ?? [];
      items.forEach((it, i) => it.position !== i + 1 && fail(path, 'breadcrumb positions are not 1, 2, 3...'));
      const last = items[items.length - 1];
      if (last && path !== '/404.html' && last.item !== `${SITE}${path}`) fail(path, `last breadcrumb is ${last.item}, not this page`);
    }
  }
}

// An @id reference may point at a node defined on another page (a use case's Article names the Account Map service).
for (const [path, refs] of refsByPage) {
  for (const ref of refs) if (!allIds.has(ref)) fail(path, `JSON-LD references ${ref}, which no page defines`);
}

// Internal links and anchors.
const SKIP = /^\/(assets|img)\/|\.(png|ico|svg|xml|webmanifest|woff2|txt|webp|jpg)$/;
for (const [path, html] of pages) {
  const body = html.slice(html.indexOf('<body'));
  for (const [, raw] of body.matchAll(/href="(\/[^"]*)"/g)) {
    const href = decode(raw);
    if (SKIP.test(href.split(/[?#]/)[0])) continue;
    const [target, fragment] = href.split('#');
    const targetPath = target.split('?')[0] || path;
    const page = pages.get(targetPath);
    if (!page) fail(path, `links to ${href}, which is not a page`);
    else if (fragment && !page.includes(`id="${fragment}"`)) fail(path, `links to ${href}, but there is no #${fragment}`);
  }
}

// Sitemap: exactly the indexable pages.
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, '')));
for (const m of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(m[1])) fail('sitemap.xml', `lastmod ${m[1]} is not YYYY-MM-DD`);
}
for (const [path, html] of pages) {
  const indexable = !/<meta name="robots" content="[^"]*noindex/.test(html);
  if (indexable && !listed.has(path)) fail('sitemap.xml', `missing ${path}`);
  if (!indexable && listed.has(path)) fail('sitemap.xml', `lists noindex page ${path}`);
}
for (const path of listed) if (!pages.has(path)) fail('sitemap.xml', `lists ${path}, which was not built`);

// robots.txt: every user agent named once, every group allowing the site with the content signals, /api/ closed.
const robots = await readFile(join(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt', 'no Sitemap line');
for (const bot of AI_BOTS) if (!robots.includes(`User-agent: ${bot}`)) fail('robots.txt', `does not name ${bot}`);
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'disallows the whole site');
const agents = [...robots.matchAll(/^User-agent:\s*(\S+)/gim)].map((m) => m[1].toLowerCase());
for (const a of new Set(agents)) if (agents.filter((x) => x === a).length > 1) fail('robots.txt', `names ${a} more than once`);
const groups = robots.split(/\n\s*\n/).filter((g) => /^User-agent:/im.test(g));
for (const g of groups) {
  if (!/^Content-Signal:\s*search=yes,\s*ai-input=yes,\s*ai-train=yes\s*$/m.test(g)) fail('robots.txt', 'a group has no Content-Signal line allowing search, ai-input and ai-train');
  if (!/^Disallow:\s*\/api\/\s*$/m.test(g)) fail('robots.txt', 'a group does not disallow /api/');
}

if (errors.length) {
  console.error(`seo:check found ${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`seo:check passed: ${pages.size} pages, ${listed.size} in the sitemap, all links and JSON-LD references resolve`);

// Writes every public page to dist as finished HTML, so search engines, AI tools and anything else that does not
// run JavaScript gets the full text. In the browser React takes over the same HTML (src/entry-client.tsx).
// Also writes 404.html, robots.txt, sitemap.xml, llms.txt and blog/rss.xml. Runs after `vite build` and `vite build --ssr`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, pages, notFoundPage, headTags, robotsTxt, sitemapXml, llmsTxt, rssXml } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);
const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-head--> or <!--app-html--> placeholder');
}

/**
 * The page's LCP image (the one <img fetchpriority="high"> Photo renders for a first-screen image) as a preload link,
 * with the same srcset and sizes, so the browser starts it alongside the CSS instead of after parsing the body.
 */
function imagePreload(body) {
  const img = body.match(/<img\b[^>]*fetchpriority="high"[^>]*>/)?.[0];
  if (!img) return '';
  const attr = (name) => img.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
  const src = attr('src');
  if (!src) return '';
  const srcset = attr('srcSet') ?? attr('srcset');
  const sizes = attr('sizes');
  return `\n    <link rel="preload" as="image" href="${src}"${srcset ? ` imagesrcset="${srcset}"` : ''}${
    sizes ? ` imagesizes="${sizes}"` : ''
  } fetchpriority="high" />`;
}

for (const page of pages) {
  const body = render(page.path);
  const html = template.replace('<!--app-head-->', headTags(page) + imagePreload(body)).replace('<!--app-html-->', body);
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${page.path}`);
}

// The page for unknown addresses. Cloudflare serves dist/404.html with a 404 status (wrangler.jsonc).
await writeFile(
  join(dist, '404.html'),
  template.replace('<!--app-head-->', headTags(notFoundPage)).replace('<!--app-html-->', render(notFoundPage.path))
);
console.log('prerendered 404.html');

// The homepage must be the finished page, not the empty app shell Vite writes first: stop the build otherwise, so a
// shell can never be deployed.
const home = await readFile(join(dist, 'index.html'), 'utf8');
const checks = {
  'canonical link': home.includes('<link rel="canonical" href="'),
  'og:image tag': home.includes('<meta property="og:image"'),
  'JSON-LD': home.includes('application/ld+json'),
  'one h1': (home.match(/<h1[ >]/g) || []).length === 1,
  'rendered body': !home.includes('<div id="root"></div>') && !home.includes('<!--app-html-->'),
};
const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([name]) => name);
if (failed.length) throw new Error(`dist/index.html is not the prerendered homepage (missing: ${failed.join(', ')})`);
console.log('checked dist/index.html: prerendered homepage');

await writeFile(join(dist, 'robots.txt'), robotsTxt());
await writeFile(join(dist, 'sitemap.xml'), sitemapXml());
await writeFile(join(dist, 'llms.txt'), llmsTxt());
await writeFile(join(dist, 'blog', 'rss.xml'), rssXml());
console.log('wrote robots.txt, sitemap.xml, llms.txt, blog/rss.xml');

await rm(ssrDir, { recursive: true, force: true });

// Tells IndexNow (Bing, Yandex, Seznam, Naver, Yep; Bing's index also feeds Copilot and other AI answers) which pages
// changed, so they are recrawled within hours instead of whenever the crawler next visits. Google does not use
// IndexNow; it reads the sitemap's lastmod instead.
//
// Run it AFTER a deploy is live, from the repository root:
//   npm run indexnow                 pages whose sitemap lastmod is within the last 7 days
//   npm run indexnow -- --days 30    a wider window
//   npm run indexnow -- --all        every page in the sitemap (first time only; don't repeat it for unchanged pages)
//   npm run indexnow -- --dry-run    list the URLs without sending them
//
// It reads the live sitemap and checks that the key file is live first. The key is public by design: it only proves
// that whoever submits URLs controls the site. It lives at /<key>.txt (public/ in this repository).
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://databery.com';
const HOST = 'databery.com';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const all = args.includes('--all');
const days = Number(args[args.indexOf('--days') + 1]) || 7;

const keyFile = (await readdir(join(root, 'public'))).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('No IndexNow key file (32 hex characters + .txt) in public/');
const key = (await readFile(join(root, 'public', keyFile), 'utf8')).trim();
if (`${key}.txt` !== keyFile) throw new Error(`public/${keyFile} must contain exactly its own name without .txt`);
const keyLocation = `${SITE}/${keyFile}`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) {
  throw new Error(`${keyLocation} is not live yet. Deploy first, then run this again.`);
}

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
const urls = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
  .filter(([, , lastmod]) => all || lastmod >= since)
  .map(([, loc]) => loc);

if (!urls.length) {
  console.log(`No pages changed since ${since}. Nothing to send.`);
  process.exit(0);
}
console.log(`${urls.length} URL(s)${all ? '' : ` changed since ${since}`}:\n${urls.join('\n')}`);
if (dryRun) process.exit(0);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList: urls }),
});
// 200: accepted. 202: accepted, key check pending. 403: key not valid. 422: URLs don't match the host. 429: too often.
console.log(`IndexNow answered ${res.status} ${res.statusText}`);
if (res.status >= 300) process.exit(1);

import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const dist = path.resolve('dist');
const htmlFiles = walk(dist);
const titles = new Map();
const descs = new Map();
const brokenLinks = [];
const noindexPages = [];
const h1Issues = [];
const jsonLdErrors = [];
const canonicalMissing = [];

for (const file of htmlFiles) {
  const rel =
    '/' +
    path
      .relative(dist, file)
      .replace(/\\/g, '/')
      .replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  const tm = html.match(/<title>([^<]+)<\/title>/);
  const title = tm ? tm[1] : '';
  if (titles.has(title)) console.log('DUP TITLE:', rel, '==', titles.get(title));
  titles.set(title, rel);

  const dm = html.match(/<meta name="description" content="([^"]+)"/);
  const desc = dm ? dm[1] : '';
  if (descs.has(desc)) console.log('DUP DESC:', rel, '==', descs.get(desc));
  descs.set(desc, rel);

  if (/noindex/i.test(html)) noindexPages.push(rel);
  if (!/<link rel="canonical" href="https:\/\/2027jichangtuijian\.blog\//.test(html)) {
    canonicalMissing.push(rel);
  }

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) h1Issues.push({ rel, h1Count });

  for (const jm of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(jm[1]);
    } catch (e) {
      jsonLdErrors.push({ rel, err: e.message });
    }
  }

  for (const hm of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = hm[1];
    if (href.startsWith('/_astro/') || href.startsWith('/pagefind/')) continue;
    const targetFile = href.endsWith('/')
      ? path.join(dist, href, 'index.html')
      : path.join(dist, href);
    const targetDir = path.join(dist, href, 'index.html');
    if (!fs.existsSync(targetFile) && !fs.existsSync(targetDir)) {
      brokenLinks.push({ from: rel, href });
    }
  }
}

const smXml = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const smUrls = [...smXml.matchAll(/<loc>https:\/\/2027jichangtuijian\.blog([^<]+)<\/loc>/g)].map(
  (m) => m[1]
);
const smMissing = smUrls.filter((u) => !fs.existsSync(path.join(dist, u, 'index.html')));
const smUnique = new Set(smUrls).size;

console.log('HTML pages checked:', htmlFiles.length);
console.log('Unique titles:', titles.size, '| Unique descs:', descs.size);
console.log('Sitemap URLs:', smUrls.length, '| Sitemap 404s:', smMissing.length);
console.log('Broken internal links:', brokenLinks.length);
if (brokenLinks.length) console.log(brokenLinks.slice(0, 15));
console.log('Noindex pages:', noindexPages.length);
console.log('Canonical missing:', canonicalMissing.length);
console.log('H1 issues:', h1Issues.length);
console.log('JSON-LD errors:', jsonLdErrors.length);
console.log('robots.txt exists:', fs.existsSync(path.join(dist, 'robots.txt')));
console.log('sitemap.xml exists:', fs.existsSync(path.join(dist, 'sitemap.xml')));
console.log('rss.xml exists:', fs.existsSync(path.join(dist, 'rss.xml')));
console.log('pagefind-ui.js exists:', fs.existsSync(path.join(dist, 'pagefind/pagefind-ui.js')));

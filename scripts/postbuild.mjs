import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const SITE_URL = 'https://2027jichangtuijian.blog';
const LASTMOD = '2026-12-10';
const distDir = path.resolve('dist');

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro' || entry.name === 'go') continue;
      out.push(...walkHtml(fullPath));
    } else if (entry.name === 'index.html') {
      out.push(fullPath);
    }
  }
  return out;
}

function getPriorityAndFreq(routePath) {
  if (routePath === '/') return { priority: '1.0', changefreq: 'daily' };
  if (['/ranking/', '/recommend/', '/plans/', '/brands/', '/comparison/'].includes(routePath)) {
    return { priority: '0.9', changefreq: 'weekly' };
  }
  if (
    routePath.startsWith('/brands/') ||
    routePath.startsWith('/articles/') ||
    ['/stable-airports/', '/cheap-airports/', '/value-airports/', '/monthly-airports/', '/annual-airports/', '/iplc-airports/', '/iepl-airports/', '/bgp-airports/', '/node-lines/', '/nodes/', '/clients/', '/tutorials/', '/knowledge/', '/guides/', '/troubleshooting/', '/faq/'].includes(routePath)
  ) {
    return { priority: '0.8', changefreq: 'weekly' };
  }
  return { priority: '0.5', changefreq: 'monthly' };
}

// 1. Generate a single, clean, direct <urlset> sitemap.xml with all indexable URLs
const htmlFiles = walkHtml(distDir);
const routes = Array.from(
  new Set(
    htmlFiles.map((file) => {
      const rel = path.relative(distDir, file).replace(/\\/g, '/');
      if (rel === 'index.html') return '/';
      return '/' + rel.replace(/index\.html$/, '');
    })
  )
).sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

const urlNodes = routes
  .map((routePath) => {
    const { priority, changefreq } = getPriorityAndFreq(routePath);
    return `  <url>\n    <loc>${SITE_URL}${routePath}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes}\n</urlset>\n`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`[postbuild] Generated direct <urlset> sitemap.xml with ${routes.length} URLs.`);

// 2. Run Pagefind indexing (cross-platform Linux / Windows)
console.log('[postbuild] Running Pagefind index generation...');
const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
execSync(`${npxBin} pagefind --site dist`, { stdio: 'inherit' });
console.log('[postbuild] Pagefind indexing complete.');

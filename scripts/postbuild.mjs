import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const distDir = path.resolve('dist');
const sitemapIndex = path.join(distDir, 'sitemap-index.xml');
const sitemapXml = path.join(distDir, 'sitemap.xml');

if (fs.existsSync(sitemapIndex)) {
  fs.copyFileSync(sitemapIndex, sitemapXml);
  console.log('[postbuild] Copied sitemap-index.xml -> sitemap.xml');
} else {
  console.warn('[postbuild] sitemap-index.xml not found in dist/');
}

console.log('[postbuild] Running Pagefind index generation...');
const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
execSync(`${npxBin} pagefind --site dist`, { stdio: 'inherit' });
console.log('[postbuild] Pagefind indexing complete.');

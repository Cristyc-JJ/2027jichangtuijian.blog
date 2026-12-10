import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://2027jichangtuijian.blog',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-12-10'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});

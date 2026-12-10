import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://2027jichangtuijian.blog',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});

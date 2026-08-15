import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sportsbanquetguide.com',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  },
  integrations: [sitemap({
    changefreq: 'weekly',
    lastmod: new Date()
  })]
});

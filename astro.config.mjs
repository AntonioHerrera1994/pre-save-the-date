import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pre-savethedate.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Descarga la página al pasar el cursor o tocar el enlace, para que el sobre abra sin esperar.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/gracias/') && !page.includes('/404'),
    }),
  ],
});

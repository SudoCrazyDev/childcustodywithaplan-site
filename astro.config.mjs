// Type-checking off: vite plugin types differ between @tailwindcss/vite and astro (harmless at runtime).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://childcustodywithaplan.com',
  // Keep the existing URL shape (/child-custody, no trailing slash) so indexed URLs keep their rankings.
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/thank-you'),
      serialize(item) {
        // Strip trailing slash to match canonical URLs.
        item.url = item.url.replace(/(?<!\.com)\/$/, '');
        const path = new URL(item.url).pathname;
        item.changefreq = 'monthly';
        item.priority = path === '/' ? 1.0 : path.startsWith('/child-custody') ? 0.9 : 0.7;
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});

import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  site: 'https://childcustodywithaplan.com',

  // Compress build output
  compressHTML: true,

  build: {
    assets: '_assets',
  },

  vite: {
    build: {
      // Raise the chunk-size warning threshold (avoids false alarms from Tailwind)
      chunkSizeWarningLimit: 600,
    },
    // Vite-level asset compression
    assetsInlineLimit: 4096,
  },
});

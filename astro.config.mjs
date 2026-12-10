// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: replace with the final production domain before launch (used for sitemap and canonical/OG URLs).
  site: 'https://larastudio.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // Emits /trabajo/index.html so Apache serves clean URLs without rewrites.
    format: 'directory',
  },
  i18n: {
    locales: ['es'],
    defaultLocale: 'es',
    routing: {
      // Spanish lives at the root; add 'en' to `locales` later to serve /en/...
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    mdx(),
    react(),
    // /sistema is an internal design-system reference page (noindex).
    sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/sistema') }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

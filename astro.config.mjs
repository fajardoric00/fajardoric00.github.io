// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE and BASE_PATH are set by the GitHub Pages workflow.
// Locally they fall back to the dev server.
const site = process.env.SITE || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  build: { inlineStylesheets: 'always' },
  // Keep only canonical (trailing-slash) URLs in the sitemap
  integrations: [sitemap({ filter: (page) => page.endsWith('/') })],
  vite: { plugins: [tailwindcss()] },
});

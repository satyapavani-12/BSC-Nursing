import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import sitemapRename from './src/integrations/sitemap-rename';
import deferScripts from './src/integrations/defer-scripts';

export default defineConfig({
  site: 'https://thenursingprep.com',
  trailingSlash: 'always',
  compressHTML: false,
  integrations: [
    mdx(),
    sitemap({
      // Private test-taking and results pages should never appear in search.
      filter: (page) =>
        !page.endsWith('/404/') && !/\/mock-exams\/[^/]+\/(take|results)\/?$/.test(page),
    }),
    sitemapRename(),
    deferScripts(),
  ],
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Keep every hoisted script in its own cacheable file instead of inlining
      // small bundles into the HTML (better caching and CSP support).
      assetsInlineLimit: 0,
    },
    resolve: {
      alias: {
        '@components': new URL('./src/components/', import.meta.url).pathname,
        '@data': new URL('./src/data/', import.meta.url).pathname,
        '@layouts': new URL('./src/layouts/', import.meta.url).pathname,
        '@styles': new URL('./src/styles/', import.meta.url).pathname,
      },
    },
  },
});

import type { AstroIntegration } from 'astro';
import { readFile, unlink, writeFile } from 'fs/promises';
import { join } from 'path';

/**
 * Astro integration that publishes a single sitemap at /sitemap.xml.
 *
 * @astrojs/sitemap writes sitemap-index.xml plus sitemap-0.xml. We keep the
 * standard /sitemap.xml URL and remove the index/chunk files so search engines
 * and the site's own metadata only ever point at one sitemap.
 */
export default function sitemapRename(): AstroIntegration {
  return {
    name: 'astro-integration-sitemap-rename',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        // Astro passes dir as a file: URL path; strip the protocol prefix
        const rawDir = typeof dir === 'string' ? dir : String(dir ?? 'dist');
        const distDir = rawDir.replace(/^file:\/+/, '').replace(/^file:/, '');
        const source = join(distDir, 'sitemap-0.xml');
        const target = join(distDir, 'sitemap.xml');

        try {
          const content = await readFile(source, 'utf-8');
          await writeFile(target, content, 'utf-8');

          await Promise.all(
            ['sitemap-index.xml', 'sitemap-0.xml'].map((file) =>
              unlink(join(distDir, file)).catch(() => undefined),
            ),
          );

          console.log('[astro-integration-sitemap-rename] Published sitemap.xml (removed index and chunk files)');
        } catch (error) {
          console.warn(
            '[astro-integration-sitemap-rename] Could not publish sitemap.xml:',
            error,
          );
        }
      },
    },
  };
}

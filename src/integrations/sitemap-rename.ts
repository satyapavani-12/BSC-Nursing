import type { AstroIntegration } from 'astro';
import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';

/**
 * Astro integration that renames the generated sitemap-0.xml to sitemap.xml
 * after the build completes. This ensures the sitemap is available at the
 * standard /sitemap.xml URL expected by search engines.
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
          console.log('[astro-integration-sitemap-rename] Renamed sitemap-0.xml → sitemap.xml');
        } catch (error) {
          console.warn(
            '[astro-integration-sitemap-rename] Could not rename sitemap-0.xml to sitemap.xml:',
            error,
          );
        }
      },
    },
  };
}

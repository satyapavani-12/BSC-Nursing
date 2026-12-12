import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

async function* htmlFiles(dir: string): AsyncGenerator<string> {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

/**
 * Every external `<script src>` should carry `defer` or `async` so it never blocks
 * parsing. Astro already defers module bundles, but writing the attribute makes the
 * intent explicit for audits and older browsers.
 */
export default function deferScripts(): AstroIntegration {
  return {
    name: 'defer-external-scripts',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let pages = 0;
        let tags = 0;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          const next = html.replace(/<script\b([^>]*\bsrc=[^>]*)>/g, (match, attrs: string) => {
            if (/\b(?:async|defer)\b/.test(attrs)) return match;
            tags += 1;
            return `<script${attrs} defer>`;
          });
          if (next !== html) {
            await writeFile(file, next, 'utf8');
            pages += 1;
          }
        }
        logger.info(`Added defer to ${tags} external script tag(s) across ${pages} page(s)`);
      },
    },
  };
}

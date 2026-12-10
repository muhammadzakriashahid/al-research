// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';
import { existsSync } from 'node:fs';

// Local-only dev highlighter (dev-tools/ is git-excluded). Skipped for builds.
const devHighlighter =
  process.argv.includes('dev') && existsSync(new URL('./dev-tools/highlighter.mjs', import.meta.url))
    ? (await import('./dev-tools/highlighter.mjs')).default()
    : null;

// https://astro.build/config
export default defineConfig({
  output: 'static',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [mdx(), ...(devHighlighter ? [devHighlighter] : [])],
});
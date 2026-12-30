import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { opportunities } from './src/data/opportunities.ts';

// Browser scripts: files up to 6 KB are written into the HTML, so a page loads one script file (the site search);
// script files get a plain hashed name, not the component's name; no source maps are published.
const clientScripts = {
  name: 'becci-client-scripts',
  hooks: {
    'astro:build:setup': ({ vite, target }) => {
      if (target !== 'client') return;
      vite.build ??= {};
      vite.build.assetsInlineLimit = 6144;
      vite.build.sourcemap = false;
      vite.build.rollupOptions ??= {};
      const out = vite.build.rollupOptions.output;
      const names = { entryFileNames: '_astro/[hash].js', chunkFileNames: '_astro/[hash].js' };
      vite.build.rollupOptions.output = Array.isArray(out) ? out.map((o) => ({ ...o, ...names })) : { ...(out ?? {}), ...names };
    },
  },
};

// Sitemap: every page except the 404 page and the /opportunities/ copies of schemes (their canonical is /schemes/).
const schemeCopies = new Set(opportunities.filter((o) => o.scheme && o.categories.includes('schemes')).map((o) => `https://becci.in/opportunities/${o.slug}/`));

export default defineConfig({
  site: 'https://becci.in',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [clientScripts, sitemap({ lastmod: new Date(), filter: (page) => !page.includes('/404') && !schemeCopies.has(page) })],
  vite: { plugins: [tailwindcss()] },
});

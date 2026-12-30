import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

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

export default defineConfig({
  site: 'https://becci.in',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [clientScripts],
  vite: { plugins: [tailwindcss()] },
});

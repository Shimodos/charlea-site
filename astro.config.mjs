// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Served from the root of its own domain, so there is no `base`.
export default defineConfig({
  site: 'https://charlea.app',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});

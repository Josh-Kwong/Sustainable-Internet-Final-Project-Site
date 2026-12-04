import { defineConfig } from 'astro/config';

// Static, zero-JS build. Pages are emitted as flat files (energy.html, water.html…)
// and CSS is inlined, so the site works from any host or sub-folder with no extra requests.
export default defineConfig({
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});

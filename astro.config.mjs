import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gridreadyhome.pages.dev',
  output: 'static',
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});

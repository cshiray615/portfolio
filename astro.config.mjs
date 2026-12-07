import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://caseyshiray.com',
  integrations: [mdx()],
  output: 'static',

  build: {
    format: 'directory',
  },

  trailingSlash: 'never',

  redirects: {
    '/work/certify': '/work/skill-passport',
  },

  vite: {
    resolve: {
      alias: {
        '~': '/src',
      },
    },
  },

  adapter: cloudflare(),
});
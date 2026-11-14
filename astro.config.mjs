import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? '', process.cwd(), '');
const site = env.SITE_URL || process.env.SITE_URL || 'http://localhost:4321';

if (!env.SITE_URL && !process.env.SITE_URL) {
  console.warn(
    '\n[nucleo-sangalo] SITE_URL não definido. O sitemap usará http://localhost:4321. Defina SITE_URL antes da publicação.\n',
  );
}

const directives = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'none'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "worker-src 'none'",
  "manifest-src 'self'",
];

if (site.startsWith('https://')) {
  directives.push('upgrade-insecure-requests');
}

export default defineConfig({
  site,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    syntaxHighlight: false,
  },
  security: {
    csp: {
      directives,
    },
  },
});

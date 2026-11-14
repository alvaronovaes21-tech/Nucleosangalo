import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? '', process.cwd(), '');
const configured = (env.SITE_URL || process.env.SITE_URL || '').trim().replace(/\/+$/, '');

const githubPagesOrigin = 'https://alvaronovaes21-tech.github.io';
const githubPagesBase = '/Nucleosangalo';

function httpsUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    return url;
  } catch {
    return null;
  }
}

const parsed = httpsUrl(configured);
const customDomain = Boolean(parsed && parsed.hostname !== 'alvaronovaes21-tech.github.io');

if (configured && !parsed) {
  console.warn(
    '\n[nucleo-sangalo] SITE_URL ignorado porque não é um endereço https válido. O build usa o GitHub Pages do repositório.\n',
  );
} else if (customDomain && parsed.pathname !== '/') {
  console.warn(
    '\n[nucleo-sangalo] SITE_URL contém um caminho. No domínio próprio do GitHub Pages o site fica na raiz; será usada só a origem.\n',
  );
} else if (!customDomain && !configured) {
  console.warn(
    `\n[nucleo-sangalo] Sem domínio próprio. Publicação em ${githubPagesOrigin}${githubPagesBase}/. Para outro domínio, defina SITE_URL e crie public/CNAME.\n`,
  );
}

const site = customDomain ? parsed.origin : githubPagesOrigin;
const base = customDomain ? undefined : githubPagesBase;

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
  ...(base ? { base } : {}),
  output: 'static',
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

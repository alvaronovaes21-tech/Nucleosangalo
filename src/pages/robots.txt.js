import { asset } from '../lib/paths';

export const prerender = true;

export function GET({ site }) {
  const origin = site ?? 'https://alvaronovaes21-tech.github.io';
  const sitemap = new URL(asset('/sitemap-index.xml'), origin);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

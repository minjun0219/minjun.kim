import { APP_DISALLOWS, APP_SITEMAPS, SITE_URL } from '@/lib/siteConfig';

export function renderRobots(): string {
  return [
    'User-Agent: *',
    'Allow: /',
    ...APP_DISALLOWS.map((path) => `Disallow: ${path}`),
    '',
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    ...APP_SITEMAPS.map((path) => `Sitemap: ${SITE_URL}${path}`),
    '',
  ].join('\n');
}

import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // The logo preview page is for us, not for search results. The logo files themselves stay crawlable.
    rules: { userAgent: '*', allow: '/', disallow: '/brand/index.html' },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

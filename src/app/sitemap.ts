import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/articles';
import { SITE_URL } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), priority: 1 },
    { url: `${SITE_URL}/writing`, lastModified: ARTICLES[0].date, priority: 0.8 },
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/writing/${a.slug}`, lastModified: a.date, priority: 0.7 })),
  ];
}

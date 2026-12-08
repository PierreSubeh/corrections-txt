import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { ALL_GUIDE_PAGES, LAST_CHECKED_ISO } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const standard = ['/spec', '/validator', '/wizard', '/registry', '/about', '/corrections'];
  return [
    { url: base, changeFrequency: 'weekly', priority: 1, lastModified: LAST_CHECKED_ISO },
    ...ALL_GUIDE_PAGES.map((p) => ({
      url: `${base}${p.path}`,
      changeFrequency: 'monthly' as const,
      priority: p.path === '/fix' ? 0.95 : p.section === 'fix' ? 0.9 : 0.8,
      lastModified: LAST_CHECKED_ISO,
    })),
    ...standard.map((p) => ({
      url: `${base}${p}`,
      changeFrequency: (p === '/registry' ? 'hourly' : 'weekly') as 'hourly' | 'weekly',
      priority: 0.6,
    })),
  ];
}

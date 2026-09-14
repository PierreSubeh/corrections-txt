import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  return ['', '/spec', '/validator', '/wizard', '/registry', '/about', '/corrections'].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === '/registry' ? 'hourly' : 'weekly',
    priority: p === '' ? 1 : 0.8,
  }));
}

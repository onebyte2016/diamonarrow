import type { MetadataRoute } from 'next'
import { path, site } from '@/content/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', 'services', 'job-seekers', 'contact'].flatMap((p) =>
    (['en', 'ar'] as const).map((l) => ({ url: site.url + path(l, p) })))
}

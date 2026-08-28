import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { siteUrl } from '@/lib/site'

/**
 * Generated from the same project list the pages render from, so a new case
 * study cannot be published and then quietly left out of the sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    { url: siteUrl, lastModified: now, priority: 1 },
    { url: `${siteUrl}/about`, lastModified: now, priority: 0.8 },
    ...projects.map((project) => ({
      url: `${siteUrl}/work/${project.slug}`,
      lastModified: now,
      priority: 0.7,
    })),
  ]
}

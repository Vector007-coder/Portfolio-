/**
 * Where this site lives.
 *
 * Needed for three things that only work with an absolute URL: the canonical
 * metadataBase, the sitemap, and the Open Graph image that social platforms
 * fetch by URL rather than by relative path.
 *
 * Set NEXT_PUBLIC_SITE_URL in the host's environment at deploy time. The
 * fallback is the local dev origin, so a forgotten variable degrades to
 * "links do not preview" rather than to a broken build.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:4300'

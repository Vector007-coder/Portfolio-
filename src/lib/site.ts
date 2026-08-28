/**
 * Where this site lives.
 *
 * Needed for three things that only work with an absolute URL: the canonical
 * metadataBase, the sitemap, and the Open Graph image that social platforms
 * fetch by URL rather than by relative path.
 *
 * Resolved in order of how much we trust it:
 *
 *  1. NEXT_PUBLIC_SITE_URL — set this once a real domain exists. It is the only
 *     one that survives moving host, so it always wins.
 *  2. VERCEL_PROJECT_PRODUCTION_URL — the project's stable production domain on
 *     Vercel, which does not change per deployment.
 *  3. VERCEL_URL — the per-deployment hostname. Correct for previews, and it
 *     means a deployment with no configuration still emits real absolute URLs
 *     rather than advertising localhost to a crawler.
 *  4. The local dev origin.
 *
 * Only referenced from server components and route handlers, so the unprefixed
 * Vercel variables are readable here; do not import this into a client
 * component without switching to a NEXT_PUBLIC_ value.
 */
const fromVercel = (host: string | undefined): string | undefined =>
  host ? `https://${host}` : undefined

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  fromVercel(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  fromVercel(process.env.VERCEL_URL) ??
  'http://localhost:4300'

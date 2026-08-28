import { profile, capabilities, isPlaceholder } from '@/content/profile'
import { siteUrl } from '@/lib/site'

/*
 * Person structured data.
 *
 * Tells a search engine that this site is about a person rather than about a
 * set of pages, which is what lets the name resolve to an entity instead of a
 * string. Built from the same profile object the pages render from, so it
 * cannot describe someone the site does not.
 *
 * Every field is omitted rather than guessed when it is still a placeholder:
 * structured data asserting "TODO" is worse than structured data that is
 * merely short.
 */
export function PersonSchema() {
  const sameAs = profile.links
    .filter((link) => !link.href.includes('TODO'))
    .map((link) => link.href)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteUrl,
    jobTitle: profile.role,
    description: profile.intro,
    knowsAbout: capabilities.map((capability) => capability.title),
    ...(isPlaceholder(profile.email) ? {} : { email: `mailto:${profile.email}` }),
    ...(isPlaceholder(profile.location)
      ? {}
      : { address: { '@type': 'PostalAddress', addressCountry: profile.location } }),
    ...(profile.portrait ? { image: `${siteUrl}${profile.portrait.src}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  return (
    <script
      type="application/ld+json"
      // Structured data has to be serialised into the document; there is no
      // React equivalent, and the content is our own object rather than input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

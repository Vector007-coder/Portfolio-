import { profile, isPlaceholder } from '@/content/profile'

/*
 * The footer carries the contact address.
 *
 * There is no dedicated contact section on this site, so this is the one
 * reliable way to reach the author — it sits on every page rather than only
 * at the bottom of the homepage.
 */
export function SiteFooter() {
  const year = new Date().getFullYear()
  const name = isPlaceholder(profile.name) ? '' : profile.name
  const hasEmail = !isPlaceholder(profile.email)
  // A link whose URL still ends in TODO would be a dead link on a live site,
  // which reads worse than having no link at all.
  const links = profile.links.filter((link) => !link.href.includes('TODO'))

  return (
    <footer className="rule-top mt-32">
      <div className="mx-auto w-full max-w-[84rem] px-6 py-10 sm:px-10">
        {hasEmail && (
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex max-w-full items-baseline gap-3 font-display text-title font-semibold tracking-tight transition-colors duration-500 hover:text-accent"
          >
            <span className="break-all">{profile.email}</span>
            <span
              aria-hidden="true"
              className="shrink-0 text-accent transition-transform duration-500 ease-out group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
            © {year}
            {name ? ` ${name}` : ''}
            {!isPlaceholder(profile.location) ? ` · ${profile.location}` : ''}
          </p>

          {links.length > 0 && (
            <ul className="flex flex-wrap items-center gap-6">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}

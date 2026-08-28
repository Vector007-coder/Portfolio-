import { profile } from '@/content/profile'
import { projects } from '@/content/projects'

/**
 * A running list of everything still holding a placeholder.
 *
 * Only rendered in development. The point is that unfinished content is
 * impossible to forget rather than something you rediscover after sending the
 * link to somebody — but a visitor should never see scaffolding, so this is
 * removed entirely from a production build.
 */
function outstanding(): string[] {
  const items: string[] = []
  const flag = (value: string, label: string) => {
    if (value.includes('TODO')) items.push(label)
  }

  flag(profile.name, 'Your name')
  flag(profile.location, 'Your location')
  flag(profile.email, 'Your email address')
  if (profile.about.some((paragraph) => paragraph.includes('TODO'))) {
    items.push('The about page copy')
  }

  const deadLinks = profile.links.filter((link) => link.href.includes('TODO'))
  if (deadLinks.length > 0) {
    items.push(`${deadLinks.length} social link${deadLinks.length === 1 ? '' : 's'} (hidden until set)`)
  }

  const withoutImages = projects.filter((project) => !project.image)
  if (withoutImages.length > 0) {
    items.push(`${withoutImages.length} project${withoutImages.length === 1 ? '' : 's'} without a screenshot`)
  }

  return items
}

export function SetupChecklist() {
  if (process.env.NODE_ENV === 'production') return null

  const items = outstanding()
  if (items.length === 0) return null

  return (
    <aside
      aria-label="Setup checklist, shown in development only"
      className="mx-auto mt-32 w-full max-w-[84rem] px-6 sm:px-10"
    >
      <div className="rounded-lg border border-dashed border-accent/40 bg-accent/[0.04] p-6">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">
          Still to fill in · development only
        </p>
        <p className="mt-3 max-w-measure text-sm leading-relaxed text-ink-soft">
          Nothing here was invented for you. Edit{' '}
          <code className="font-mono text-[0.85em]">src/content/profile.ts</code> and{' '}
          <code className="font-mono text-[0.85em]">src/content/projects.ts</code>; this panel
          disappears as each item is done, and never appears in a production build.
        </p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex items-baseline gap-2.5 text-sm text-ink-soft">
              <span aria-hidden="true" className="text-accent">
                ·
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

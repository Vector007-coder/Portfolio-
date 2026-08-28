import Link from 'next/link'
import { HeroBackdrop } from './HeroBackdrop'
import { EmailAction } from './EmailAction'
import { profile, heroLede, isPlaceholder } from '@/content/profile'
import { projects } from '@/content/projects'

/*
 * The thesis of the whole site: one sentence saying what this person does,
 * set at a size that leaves no doubt it is the point.
 *
 * The staged entrance is the only orchestrated motion on the page. Scattering
 * hover effects everywhere is what makes a site feel generated; one considered
 * moment on arrival does the opposite.
 */
export function Hero() {
  const hasEmail = !isPlaceholder(profile.email)

  return (
    <section className="relative overflow-hidden">
      <HeroBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[84rem] px-6 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-28">
        <p className="eyebrow rise" style={{ animationDelay: '0ms' }}>
          {profile.role}
        </p>

        <h1
          className="rise mt-8 max-w-[18ch] text-display font-semibold"
          style={{ animationDelay: '90ms' }}
        >
          {profile.headline}
        </h1>

        {/* Asymmetric on purpose: the lede sits in the right two-thirds, so the
            eye travels down and across rather than straight down a centre line. */}
        <div className="mt-14 grid gap-x-12 gap-y-8 sm:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4" />
          <div className="lg:col-span-7">
            <p
              className="rise max-w-measure text-lede text-ink-soft"
              style={{ animationDelay: '180ms' }}
            >
              {heroLede}
            </p>

            <div
              className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
              style={{ animationDelay: '260ms' }}
            >
              <Link
                href="#work"
                className="group inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:text-accent"
              >
                See the work
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 ease-out group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </Link>
              {hasEmail && (
                <EmailAction
                  email={profile.email}
                  className="link-underline font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-ink"
                >
                  Start a conversation
                </EmailAction>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* A single hairline closing the hero, with the count as a caption. Counts
          come from the data, so they cannot contradict the index below. */}
      <div className="relative z-10 mx-auto w-full max-w-[84rem] px-6 sm:px-10">
        <div className="rule-top flex flex-wrap items-baseline justify-between gap-4 py-5">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
            Selected work
          </span>
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
            {projects.length} {projects.length === 1 ? 'project' : 'projects'}
          </span>
        </div>
      </div>
    </section>
  )
}

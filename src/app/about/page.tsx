import type { Metadata } from 'next'
import { Portrait } from '@/components/Portrait'
import { profile, isPlaceholder } from '@/content/profile'

export const metadata: Metadata = {
  title: 'About',
  description: profile.intro,
}

export default function AboutPage() {
  const paragraphs = profile.about.filter((paragraph) => !paragraph.includes('TODO'))
  const name = isPlaceholder(profile.name) ? null : profile.name

  return (
    <div className="mx-auto w-full max-w-[84rem] px-6 py-20 sm:px-10 sm:py-28">
      <p className="eyebrow">About</p>
      <h1 className="mt-6 max-w-[18ch] text-headline font-semibold">
        {name ? name : 'A little more detail'}
      </h1>

      <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Portrait />
          <dl className="mt-10 space-y-6 border-t border-rule pt-8">
            <div>
              <dt className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                Discipline
              </dt>
              <dd className="mt-2 text-ink-soft">{profile.role}</dd>
            </div>
            {!isPlaceholder(profile.location) && (
              <div>
                <dt className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                  Based in
                </dt>
                <dd className="mt-2 text-ink-soft">{profile.location}</dd>
              </div>
            )}
            {profile.isAvailable && (
              <div>
                <dt className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                  Availability
                </dt>
                <dd className="mt-2 text-ink-soft">{profile.availabilityNote}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-rule pt-8">
            {paragraphs.length > 0 ? (
              <div className="space-y-6">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="max-w-measure text-lede text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              /* Honest rather than filled with invented biography. */
              <p className="max-w-measure rounded-lg border border-dashed border-rule px-5 py-4 font-mono text-sm text-muted">
                Your about copy goes in src/content/profile.ts. Two or three paragraphs is
                plenty — how you work, what you are good at, and what someone actually gets
                when they hire you.
              </p>
            )}
          </div>

          {!isPlaceholder(profile.email) && (
            <div className="mt-16 border-t border-rule pt-8">
              <a
                href={`mailto:${profile.email}`}
                className="link-underline font-mono text-[0.72rem] uppercase tracking-[0.18em] text-accent"
              >
                Get in touch →
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

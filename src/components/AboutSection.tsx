import Link from 'next/link'
import { aboutRemainder } from '@/content/profile'

/*
 * About, on the homepage.
 *
 * The opening paragraph already carries the hero, so this section picks up
 * from the second — repeating it here would make the page read as though it
 * lost its place. The full set is on /about, where there is no hero above it.
 *
 * Laid out against the same asymmetric grid as the hero rather than as another
 * numbered list: three list-shaped sections in a row would flatten the page
 * into a template.
 */
export function AboutSection() {
  if (aboutRemainder.length === 0) return null

  return (
    <section id="about" aria-labelledby="about-heading" className="mt-32 scroll-mt-16">
      <div className="mx-auto w-full max-w-[84rem] px-6 sm:px-10">
        <div className="rule-top pt-16">
          <p className="eyebrow">About</p>

          <h2 id="about-heading" className="mt-6 max-w-[15ch] text-headline font-semibold">
            How I work.
          </h2>

          <div className="mt-14 grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-4" />
            <div className="lg:col-span-7">
              <div className="space-y-6">
                {aboutRemainder.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="max-w-measure text-lede text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  href="/about"
                  className="link-underline font-mono text-[0.72rem] uppercase tracking-[0.18em] text-accent"
                >
                  More about me →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

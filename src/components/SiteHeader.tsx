import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'
import { EmailAction } from './EmailAction'
import { profile, isPlaceholder } from '@/content/profile'

const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
] as const

export function SiteHeader() {
  const mark = isPlaceholder(profile.name) ? 'Portfolio' : profile.name

  return (
    // Static rather than sticky: on a type-led page a persistent bar eats the
    // top of every screen and fights the hero for attention.
    <header className="border-b border-rule">
      {/*
       * Three columns rather than a flex row with space-between: the side
       * columns are each 1fr, so the middle sits on the true centre of the page
       * no matter how long the name on the left or the nav on the right gets.
       * space-between would only centre it by coincidence.
       */}
      <div className="mx-auto grid w-full max-w-[84rem] grid-cols-[1fr_auto_1fr] items-center gap-6 px-6 py-5 sm:px-10">
        <Link
          href="/"
          className="justify-self-start font-display text-[1.05rem] font-semibold tracking-tight transition-colors duration-300 hover:text-accent"
        >
          {mark}
          <span className="text-accent">.</span>
        </Link>

        {/*
         * A wordmark, not a heading — it names the artefact while the left mark
         * names the person, so it is set as far from the display face as the
         * type system allows: mono, small, and tracked wide open. At this
         * tracking it reads as a printed label rather than as another link
         * competing with the nav.
         *
         * The left padding is optical, not arbitrary: letter-spacing adds a gap
         * after the final "o" too, which drags the word visually left of centre.
         * Padding one tracking-unit back on the left cancels it.
         *
         * Hidden below md, where three groups in one bar would crowd rather
         * than compose.
         */}
        <span
          aria-hidden="true"
          className="hidden justify-self-center pl-[0.42em] font-mono text-[0.7rem] uppercase tracking-[0.42em] text-muted md:block"
        >
          Portfolio
        </span>

        <div className="flex items-center gap-6 justify-self-end sm:gap-8">
          <nav aria-label="Main">
            <ul className="flex items-center gap-6 sm:gap-8">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-300 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {/* There is no contact section to anchor to, so this is the address
                  itself rather than a link that scrolls nowhere. */}
              {!isPlaceholder(profile.email) && (
                <li>
                  <EmailAction
                    email={profile.email}
                    className="link-underline font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-300 hover:text-ink"
                  >
                    Contact
                  </EmailAction>
                </li>
              )}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

import Image from 'next/image'
import { profile } from '@/content/profile'

/*
 * The portrait, or an honest stand-in for one.
 *
 * The same principle the work index uses for missing screenshots: a drawn
 * figure in the site's own tokens is a finished piece of design, whereas a
 * stock face standing in for yours is a claim about identity rather than a
 * placeholder.
 *
 * Set profile.portrait and this swaps to the photograph with no other change.
 */

export function Portrait({
  className = '',
  priority = false,
  ratio = 'aspect-[4/5]',
}: {
  className?: string
  /** The frame's aspect. Passed as a whole class so two competing aspect
   *  utilities never end up on the same element. */
  ratio?: string
  /** Set on the hero copy only: it is the largest image in the first screen,
   *  so it is the one worth preloading. Everywhere else it would compete with
   *  the content for the same connection. */
  priority?: boolean
}) {
  const { portrait } = profile

  return (
    <figure
      className={`relative ${ratio} overflow-hidden rounded-lg border border-rule bg-raised ${className}`}
    >
      {portrait ? (
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          sizes="(min-width: 1024px) 22rem, 100vw"
          priority={priority}
          className="object-cover"
          style={{ objectPosition: portrait.position ?? 'center' }}
        />
      ) : (
        /*
         * An illustrated figure rather than a photograph.
         *
         * Drawn in the site's own tokens so it reads as part of the design
         * instead of an asset dropped into it, and so it re-colours with the
         * theme. It depicts a person without impersonating one: a stock face,
         * or somebody else's, is a claim about identity that a single meeting
         * disproves.
         */
        <svg
          viewBox="0 0 400 500"
          aria-hidden="true"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Backdrop disc, offset so the composition is not a bullseye. */}
          <circle cx="235" cy="205" r="150" className="text-rule" fill="currentColor" />

          {/* Shoulders, cropped by the frame the way a real portrait would be. */}
          <path
            d="M 55 500 C 55 392 120 340 200 340 C 280 340 345 392 345 500 Z"
            className="text-faint"
            fill="currentColor"
          />

          {/* Head. */}
          <circle cx="200" cy="228" r="88" className="text-faint" fill="currentColor" />

          {/* A single accent stroke: the one element that is not the figure,
              which is what stops it reading as an avatar icon. */}
          <rect
            x="286"
            y="96"
            width="6"
            height="150"
            rx="3"
            className="text-accent"
            fill="currentColor"
          />
        </svg>
      )}
    </figure>
  )
}

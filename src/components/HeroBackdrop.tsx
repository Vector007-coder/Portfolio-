import Image from 'next/image'
import { profile } from '@/content/profile'

/*
 * The portrait as an anchored backdrop rather than a framed picture.
 *
 * Held to the left of the hero and roughly two fifths of its width, so it is a
 * panel the type sits against — not a full-bleed background, which would put
 * artwork under every word on the screen.
 *
 * The scrims are shaped by where the text actually is, and on this page every
 * text block is left-aligned: the eyebrow, the headline and the "Selected work"
 * rule all begin at the same left margin the picture now occupies. So the wash
 * is heaviest at the top — where the eyebrow is small, faint and would
 * otherwise sit directly on neon signage — and clears downward into the one
 * genuinely empty region of the hero, the reserved column beneath the headline.
 * The picture emerges from the bottom-left rather than fighting the words above.
 *
 * Every scrim is built from the paper token, so both themes stay correct
 * without a second set of values.
 */
export function HeroBackdrop() {
  const { portrait } = profile
  if (!portrait) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[46%] select-none md:block xl:w-[42%]"
    >
      <Image
        src={portrait.src}
        alt=""
        fill
        sizes="46vw"
        priority
        className="object-cover opacity-[0.78] dark:opacity-[0.62]"
        style={{ objectPosition: '52% 0%' }}
      />

      {/* Horizontal: solid page colour at the right edge, where the lede and the
          headline's longer line reach into the panel; clear at the far left. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_left,rgb(var(--paper))_0%,rgb(var(--paper)/0.5)_38%,transparent_88%)]" />

      {/* Vertical: scoped to the eyebrow, not the whole upper half.
          The eyebrow is 0.7rem mono in a faint tone — the least survivable text
          on the page — so it needs near-solid ground. The headline does not:
          it is display-size and heavy, and covering the portrait to protect it
          left nothing of the figure but a jacket. Ending the wash just below
          the eyebrow lets the face read through the type instead. */}
      <div className="absolute inset-x-0 top-0 h-[26%] bg-[linear-gradient(to_bottom,rgb(var(--paper))_0%,rgb(var(--paper)/0.82)_58%,transparent_100%)]" />

      {/* Lands the image before the "Selected work" hairline, which is also
          left-aligned and would otherwise cross the artwork. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper to-transparent" />
    </div>
  )
}

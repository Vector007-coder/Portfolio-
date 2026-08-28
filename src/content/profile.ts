/**
 * Everything about you, in one file.
 *
 * Anything still reading TODO is something only you can supply — I have not
 * invented a name, a location or a claim about your experience, because a
 * portfolio that overstates is worse than one that is briefly incomplete.
 *
 * Search this file for TODO to find every outstanding item. In development the
 * site shows a checklist of what is still unfilled; it never renders in a
 * production build.
 */

export const TODO = 'TODO' as const

/** True when a value is still a placeholder, so the UI can adapt rather than
 *  printing the word TODO at a visitor. */
export const isPlaceholder = (value: string): boolean => value.startsWith(TODO)

export const profile = {
  /** Your name as you want it read. */
  name: 'Madumere Victor',

  /** What you do, in one line. Shown under the hero. */
  role: 'Designer and developer',

  /** Where you are. Used in the footer and the about page. */
  location: 'Cyprus',

  /**
   * The hero statement. This is the single most important sentence on the
   * site: say what you do for whom, not what you are passionate about.
   */
  headline: 'I design and build the things I ship.',

  /** Two or three sentences under the headline. Plain, specific, no adjectives
   *  you cannot defend. */
  intro:
    'I work across the whole of a product — the interface, the system underneath it, and the decisions in between. Most of what I build is for businesses who need something that works properly rather than something that merely looks finished.',

  /**
   * How you work, for someone deciding whether to hire you.
   *
   * Written to be defensible: no tenure claim, no adjective that could not be
   * evidenced from the work below.
   */
  about: [
    'I build the part of a product people actually touch. React and Next.js interfaces, put together so they still hold up once real content arrives and the page is three times longer than the mockup — the empty states, the error states, the long name that breaks a layout nobody thought to test.',
    'What you get is work that has been checked. Nothing ships here because it compiled. I drive a build through a real browser, end to end, before calling it done, and where the logic costs money if it is wrong I put tests around it. On the affiliate system I built for AGA Digital Tech that meant proving the commission rounding, the hold windows and the double-claim prevention actually behaved — rather than assuming they did.',
    'I would rather be judged on what I have shipped than on a list of technologies. The work below is the honest version of each project: what the problem was, what I built, and the decision I had to think hardest about. If you are weighing whether I am right for something, that is the fastest way to tell.',
  ],

  /**
   * Your photograph.
   *
   * Leave as null and the site renders a monogram built from your initials,
   * which is a finished design rather than a gap. Set it to a real portrait of
   * yourself when you have one:
   *
   *   portrait: { src: '/portrait.jpg', alt: 'Madumere Victor' },
   *
   * Put the file in /public. Do not point this at a stock photograph or at
   * somebody else's face — a portrait is a claim about who you are, and it is
   * the one thing on a portfolio a client can check in a single meeting.
   */
  portrait: {
    src: '/portrait.webp',
    /* Describes the picture rather than asserting it is a photograph of you —
       it is an illustrated avatar, and alt text that claimed otherwise would
       mislead exactly the readers who depend on it. */
    alt: 'Illustrated avatar: a figure in a dark hooded jacket on a neon-lit city street at night.',
    /* The subject sits high in the frame, so a centred crop clips the top of
       the head. Biasing the crop upward keeps the face intact. */
    position: '50% 10%',
  } as { readonly src: string; readonly alt: string; readonly position?: string } | null,

  /** A real address you check. */
  email: 'madumerechidera5@gmail.com',

  /**
   * Links shown in the footer and on the contact section. Delete any you do
   * not use rather than leaving a dead one — an empty profile reads worse than
   * no link at all.
   */
  links: [
    { label: 'GitHub', href: 'https://github.com/TODO' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/TODO' },
    { label: 'X', href: 'https://x.com/TODO' },
  ],

  /** Shown on the contact section. Set to false when you are not taking work. */
  isAvailable: true,
  availabilityNote: 'Taking on selected work',
} as const

/**
 * What you actually do, grouped.
 *
 * Kept to three: a list of twelve skills says nothing, and every portfolio has
 * one. Name the thing a client is buying, not the tools.
 */
export const capabilities: readonly {
  readonly title: string
  readonly body: string
  readonly tools: readonly string[]
}[] = [
  {
    title: 'Interface design',
    body: 'Deciding what a screen is for before deciding what it looks like. Layout, type and hierarchy that hold up once real content arrives, rather than only in the mockup.',
    tools: ['Figma', 'Design systems', 'Prototyping', 'Accessibility'],
  },
  {
    title: 'Front-end engineering',
    body: 'The design, built properly — responsive, keyboard-navigable, fast on a mid-range phone, and structured so the next person can change it without fear.',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Systems and back-end',
    body: 'The part users never see and notice immediately when it is wrong. APIs, data models, authentication and the security decisions that come with handling other people’s information.',
    tools: ['Node', 'Express', 'SQL', 'REST APIs'],
  },
]

/**
 * The about copy is split across two places on the homepage, so it is named
 * here rather than sliced with a bare index inside a component.
 *
 * The opening paragraph carries the hero — it is the clearest statement of
 * what the work actually is. The rest becomes the About section further down.
 * The /about page shows all of it, which is why the split lives here and not
 * in the page.
 */
export const heroLede: string = profile.about[0]
export const aboutRemainder: readonly string[] = profile.about.slice(1)

/**
 * The work.
 *
 * One real entry is seeded — the AGA Digital Tech build, described from what
 * was actually shipped. Add yours by copying its shape. Order here is the
 * order on the site, so put your strongest first rather than your newest.
 *
 * A note on outcomes: only claim a number you could evidence if asked. "Cut
 * the support inbox in half" is worth ten adjectives; an invented percentage
 * is worth less than saying nothing.
 */

export interface Project {
  slug: string
  /** Client, employer, or "Personal project". */
  client: string
  title: string
  /** One line for the index. Say what it is, not how excited you were. */
  summary: string
  year: string
  /** Your part in it. Be honest where you were one of several. */
  role: string
  /** Shown as metadata columns. Four or five is plenty. */
  stack: readonly string[]
  /** Live URL, if there is one and it is still up. */
  liveUrl?: string
  sourceUrl?: string
  /**
   * Path under /public. Leave undefined and the card falls back to a typographic
   * tile — which is better than a broken image or a stock photograph.
   */
  image?: string
  imageAlt?: string
  /** Whether it leads the homepage index. */
  isFeatured: boolean
  /** The case study. Each section is a heading and its paragraphs. */
  study: readonly { heading: string; body: readonly string[] }[]
}

export const projects: readonly Project[] = [
  {
    slug: 'aga-digital-tech',
    client: 'AGA Digital Tech Ltd',
    title: 'A marketing site, a CMS, and an affiliate programme',
    summary:
      'A full product site for a Nigerian AI and fintech company, with everything on it editable by the owner and a referral programme that handles real money.',
    year: '2026',
    role: 'Design and build — end to end',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Express', 'SQLite'],
    image: '/work/aga-digital-tech.webp',
    imageAlt:
      'The AGA Digital home page: a dark hero reading “Building the Future of Business Through Blockchain”, with a wireframe cube network filling the right half.',
    isFeatured: true,
    study: [
      {
        heading: 'The problem',
        body: [
          'AGA Digital Tech had six products across AI, payments and blockchain, and nothing to point anyone at. They needed a site that made the company legible to three quite different audiences — businesses evaluating the products, investors assessing the stage, and developers judging whether it was worth integrating with.',
          'They also needed to own it. A marketing site that requires a developer for every copy change stops being updated within a month.',
        ],
      },
      {
        heading: 'What I built',
        body: [
          'A Next.js front end with an Express and SQLite API behind it. Every page reads from the database rather than from constants in the codebase, with the shipped copy kept as a fallback so a backend outage degrades the site instead of breaking it.',
          'The admin is seventeen screens covering products, projects, news, careers, team, page copy, and the editorial blocks that are too rich for a simple list. Images are uploaded through a media library that identifies files by their actual contents, so a script renamed to .jpg never reaches the disk.',
        ],
      },
      {
        heading: 'The affiliate programme',
        body: [
          'The largest single piece: people apply, the owner approves them, they get a referral code, and when a client they introduced pays, a commission is calculated and eventually paid out.',
          'The interesting constraints were all about money being real. The commission rate is frozen onto each referral at the moment it is confirmed, so changing the default rate later cannot rewrite what somebody was already promised. Requesting a payout claims the rewards it covers inside a transaction, which is what stops the same reward being withdrawn twice. And an unrecognised referral code still records the attribution rather than losing it to a typo.',
          'Affiliates get their own accounts in a separate authentication realm from the admin — different cookies, different session tables, different middleware — and every query they make is scoped by their own id in the SQL rather than filtered afterwards.',
        ],
      },
      {
        heading: 'What it took to trust it',
        body: [
          'An append-only audit log of every decision that moves money, and a committed test suite covering the rules that cost real money if they break: cross-account scoping, the rate freeze, rounding, hold windows, and double-claim prevention.',
          'Nothing shipped on the strength of it compiling. Each phase was driven through a real browser end to end — apply, approve, refer, confirm, withdraw, settle — before it was called done.',
        ],
      },
    ],
  }
]

export const featuredProjects = projects.filter((project) => project.isFeatured)

export const findProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug)

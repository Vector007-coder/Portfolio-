import type { Config } from 'tailwindcss'

/**
 * Everything renders through these tokens rather than literal colours, so the
 * dark theme is a redefinition rather than a second set of classes scattered
 * through the markup.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        raised: 'rgb(var(--raised) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        'ink-soft': 'rgb(var(--ink-soft) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        faint: 'rgb(var(--faint) / <alpha-value>)',
        rule: 'rgb(var(--rule) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        // One scale, used everywhere. Clamped so the jump from phone to desktop
        // is a curve rather than three breakpoint steps.
        display: ['clamp(2.75rem, 1.2rem + 7vw, 8rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        headline: ['clamp(2rem, 1rem + 3.4vw, 3.75rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        title: ['clamp(1.35rem, 1rem + 1.4vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        lede: ['clamp(1.06rem, 0.98rem + 0.5vw, 1.35rem)', { lineHeight: '1.55' }],
      },
      maxWidth: {
        measure: '64ch',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config

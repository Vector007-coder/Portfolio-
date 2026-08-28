/**
 * Applies the stored theme before the first paint.
 *
 * This has to be a blocking inline script. Doing it in an effect means the
 * browser paints the system theme first and then swaps — the flash of the
 * wrong colours that gives away a bolted-on dark mode.
 */
export function ThemeScript() {
  const script = `
    try {
      var stored = localStorage.getItem('theme')
      if (stored === 'dark' || stored === 'light') {
        document.documentElement.setAttribute('data-theme', stored)
      }
    } catch (e) {}
  `.trim()

  return <script dangerouslySetInnerHTML={{ __html: script }} />
}

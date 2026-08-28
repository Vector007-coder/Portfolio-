import type { Metadata } from 'next'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ThemeScript } from '@/components/ThemeScript'
import { PersonSchema } from '@/components/PersonSchema'
import { profile, isPlaceholder } from '@/content/profile'
import { siteUrl } from '@/lib/site'
import './globals.css'

const name = isPlaceholder(profile.name) ? 'Portfolio' : profile.name

export const metadata: Metadata = {
  /* Without this, the Open Graph image resolves to a relative path and every
     social platform silently renders a blank card. */
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  title: {
    default: `${name} — ${profile.role}`,
    template: `%s — ${name}`,
  },
  description: profile.intro,
  openGraph: {
    title: `${name} — ${profile.role}`,
    description: profile.intro,
    type: 'website',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="grain min-h-screen">
        <ThemeScript />
        <PersonSchema />
        {/* First tab stop on every page: a keyboard user should not have to
            walk the whole nav to reach the content. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}

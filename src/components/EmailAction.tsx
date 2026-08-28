'use client'

import { useEffect, useRef, useState } from 'react'

/*
 * A mailto link that still does something when mailto is broken.
 *
 * A plain mailto depends on the visitor having a mail client registered for
 * the protocol. Plenty do not — webmail users, and anyone whose registration
 * has been hijacked by an unrelated installer — and for them the only contact
 * route on the site silently does nothing.
 *
 * So the click copies the address and says so, and the href stays a real
 * mailto: middle-click, right-click "copy link", and the keyboard context menu
 * all keep working, and the link is still meaningful with JavaScript disabled.
 *
 * The mailto is only suppressed when the copy actually succeeded — if the
 * clipboard is unavailable the navigation proceeds as it always did rather
 * than being swallowed.
 */
const REVERT_AFTER_MS = 2600

export function EmailAction({
  email,
  className = '',
  children,
}: {
  email: string
  className?: string
  children: React.ReactNode
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const handleClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle anything that is not a plain left click.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!navigator.clipboard?.writeText) return

    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Permission denied or no secure context: fall through to the mailto.
      return
    }

    event.preventDefault()
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), REVERT_AFTER_MS)
  }

  return (
    <a href={`mailto:${email}`} onClick={handleClick} className={className}>
      {/* Announced to screen readers when it changes, rather than silently
          swapping the label under someone who cannot see it. */}
      <span aria-live="polite">{copied ? `Copied ${email}` : children}</span>
    </a>
  )
}

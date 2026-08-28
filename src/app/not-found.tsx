import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-[84rem] px-6 py-32 sm:px-10">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 max-w-[16ch] text-headline font-semibold">
        That page does not exist.
      </h1>
      <p className="mt-6 max-w-measure text-lede text-ink-soft">
        It may have moved, or it may never have been here. The work is all one click away.
      </p>
      <Link
        href="/"
        className="link-underline mt-10 inline-block font-mono text-[0.72rem] uppercase tracking-[0.18em] text-accent"
      >
        Back to the start
      </Link>
    </section>
  )
}

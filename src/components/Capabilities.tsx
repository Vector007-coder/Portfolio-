import { capabilities } from '@/content/profile'

/*
 * Three capabilities, not a wall of logos.
 *
 * A skills cloud says only that someone has heard of things. Naming the three
 * jobs a client is actually buying — and what each one means in practice —
 * is the part that survives being read properly.
 */
export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-heading" className="mt-32">
      <div className="mx-auto w-full max-w-[84rem] px-6 sm:px-10">
        <p className="eyebrow">What I do</p>
        <h2 id="capabilities-heading" className="mt-6 max-w-[16ch] text-headline font-semibold">
          Design and engineering, by the same pair of hands.
        </h2>

        <ol className="mt-16 border-b border-rule">
          {capabilities.map((capability, index) => (
            <li
              key={capability.title}
              className="rule-top grid grid-cols-1 items-start gap-x-10 gap-y-4 py-10 lg:grid-cols-[3rem_18rem_1fr]"
            >
              <span className="font-mono text-[0.68rem] tracking-[0.18em] text-faint">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="text-title font-semibold">{capability.title}</h3>

              <div>
                <p className="max-w-measure text-ink-soft">{capability.body}</p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {capability.tools.map((tool) => (
                    <li
                      key={tool}
                      className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-faint"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

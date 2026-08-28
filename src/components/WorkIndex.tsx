import Image from 'next/image'
import Link from 'next/link'
import { projects, type Project } from '@/content/projects'

/*
 * The work, as an index rather than a card grid.
 *
 * Rows let the metadata line up into columns — year, role, stack — so the list
 * is scannable by any of them. A grid of equal cards makes every project look
 * equally important and hides exactly the detail someone hiring is reading for.
 *
 * The numbering is real: it is the order of the list, which is the order of
 * preference. It is not decoration.
 */

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const inner = (
    <>
      <span className="font-mono text-[0.68rem] tracking-[0.18em] text-faint transition-colors duration-500 group-hover:text-accent">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="min-w-0">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
          {project.client}
        </p>
        <h3 className="mt-2 max-w-[24ch] text-title font-semibold transition-colors duration-500 group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-3 max-w-measure text-ink-soft">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2">
          {project.stack.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-rule px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>

      {/* The image is optional by design: a typographic tile is honest, whereas
          a stock photograph standing in for real work is not. */}
      <div className="relative hidden aspect-[16/10] overflow-hidden rounded-lg border border-rule bg-raised lg:block">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? ''}
            fill
            sizes="15rem"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6">
            <span className="text-center font-display text-[1.6rem] font-semibold leading-tight tracking-tight text-muted">
              {project.client}
            </span>
          </div>
        )}
      </div>

      <div className="hidden shrink-0 text-right lg:block">
        <p className="font-mono text-[0.68rem] tracking-[0.18em] text-muted">{project.year}</p>
        <p className="mt-2 max-w-[14ch] font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-muted">
          {project.role}
        </p>
      </div>
    </>
  )

  const layout =
    'group grid grid-cols-1 items-start gap-x-10 gap-y-6 py-10 lg:grid-cols-[3rem_1fr_15rem_9rem]'

  return (
    <li className="rule-top">
      <Link href={`/work/${project.slug}`} className={layout}>
        {inner}
      </Link>
    </li>
  )
}

export function WorkIndex() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-[84rem] px-6 sm:px-10">
        <h2 id="work-heading" className="sr-only">
          Selected work
        </h2>
        <ol className="border-b border-rule">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </ol>
      </div>
    </section>
  )
}

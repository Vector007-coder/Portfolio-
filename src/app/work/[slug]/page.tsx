import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects, findProject } from '@/content/projects'

interface WorkPageProps {
  params: Promise<{ slug: string }>
}

/** Stubs are excluded: a case study made of TODO should not be a real URL. */
export function generateStaticParams() {
  return projects
    .filter((project) => !project.slug.startsWith('todo-'))
    .map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = findProject(slug)
  if (!project) return { title: 'Work' }
  return {
    title: `${project.title} — ${project.client}`,
    description: project.summary,
  }
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params
  const project = findProject(slug)
  if (!project || project.slug.startsWith('todo-')) notFound()

  const index = projects.findIndex((entry) => entry.slug === project.slug)
  const next = projects
    .slice(index + 1)
    .concat(projects.slice(0, index))
    .find((entry) => !entry.slug.startsWith('todo-'))

  return (
    <article>
      <header className="mx-auto w-full max-w-[84rem] px-6 pb-16 pt-16 sm:px-10 sm:pt-20">
        <Link
          href="/#work"
          className="link-underline font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-ink"
        >
          ← All work
        </Link>

        <p className="eyebrow mt-12">{project.client}</p>
        <h1 className="mt-6 max-w-[20ch] text-headline font-semibold">{project.title}</h1>
        <p className="mt-8 max-w-measure text-lede text-ink-soft">{project.summary}</p>

        {/* Facts as a definition list, which is what they are — and which gives
            screen readers the pairing that a row of divs would lose. */}
        <dl className="mt-14 grid gap-x-10 gap-y-8 border-t border-rule pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { term: 'Year', value: project.year },
            { term: 'Role', value: project.role },
            { term: 'Built with', value: project.stack.join(', ') },
          ].map((fact) => (
            <div key={fact.term}>
              <dt className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                {fact.term}
              </dt>
              <dd className="mt-2 text-ink-soft">{fact.value}</dd>
            </div>
          ))}

          {(project.liveUrl || project.sourceUrl) && (
            <div>
              <dt className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                Links
              </dt>
              <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline text-accent"
                  >
                    Live site
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline text-accent"
                  >
                    Source
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>
      </header>

      {project.image && (
        <div className="mx-auto w-full max-w-[84rem] px-6 sm:px-10">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-rule bg-raised">
            <Image
              src={project.image}
              alt={project.imageAlt ?? ''}
              fill
              sizes="(min-width: 1440px) 80rem, 100vw"
              priority
              className="object-cover"
            />
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-[84rem] px-6 py-20 sm:px-10">
        {project.study.map((section, position) => (
          <section
            key={section.heading}
            className="grid gap-x-12 gap-y-5 border-t border-rule py-12 lg:grid-cols-[3rem_16rem_1fr]"
          >
            <span className="font-mono text-[0.68rem] tracking-[0.18em] text-faint">
              {String(position + 1).padStart(2, '0')}
            </span>
            <h2 className="text-title font-semibold">{section.heading}</h2>
            <div className="space-y-5">
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="max-w-measure text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {next && next.slug !== project.slug && (
        <nav
          aria-label="Next project"
          className="mx-auto w-full max-w-[84rem] px-6 sm:px-10"
        >
          <Link href={`/work/${next.slug}`} className="group block border-t border-rule py-12">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
              Next
            </span>
            <p className="mt-4 max-w-[22ch] text-headline font-semibold transition-colors duration-500 group-hover:text-accent">
              {next.title}
            </p>
            <span className="mt-4 inline-block font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
              {next.client}
            </span>
          </Link>
        </nav>
      )}
    </article>
  )
}

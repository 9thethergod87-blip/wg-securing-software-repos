import Link from 'next/link'
import { navSections, getDoc } from '@/lib/content'

function packageId(slug: string) {
  return `@ossf/${slug.split('/').pop()}`
}

export function PublicationList() {
  return (
    <section id="publications" aria-labelledby="publications-title" className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h2 id="publications-title" className="text-2xl font-semibold tracking-tight md:text-3xl">
          Publications
        </h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Descriptive guidance and recommendations. The working group is not a governing body and does not create
          binding obligations.
        </p>
      </div>

      {navSections.map((section) => {
        const entries = section.slugs.map(getDoc).filter((doc) => doc?.summary)
        if (entries.length === 0) return null
        return (
          <div key={section.title} className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{section.title}</h3>
            <ul className="flex flex-col overflow-hidden rounded-md border border-border bg-card">
              {entries.map((doc) =>
                doc ? (
                  <li key={doc.slug} className="border-b border-border last:border-b-0">
                    <Link
                      href={`/${doc.slug}`}
                      className="group flex flex-col gap-2 px-5 py-5 transition-colors hover:bg-muted/60 md:flex-row md:items-start md:gap-8"
                    >
                      <div className="flex shrink-0 flex-col gap-1 md:w-64">
                        <span className="font-mono text-xs text-primary">{packageId(doc.slug)}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {doc.kind.toLowerCase()} · {doc.date}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold group-hover:underline group-hover:underline-offset-4">
                          {doc.title}
                        </span>
                        <span className="text-sm leading-relaxed text-muted-foreground text-pretty">{doc.summary}</span>
                      </div>
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        )
      })}
    </section>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Pencil } from 'lucide-react'
import { DocsNav } from '@/components/docs-nav'
import { TableOfContents } from '@/components/table-of-contents'
import { docs, getDoc, getSequence, REPO_URL } from '@/lib/content'
import { renderDoc } from '@/lib/markdown'

type Props = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug.split('/') }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const doc = getDoc(slug.join('/'))
  if (!doc) return {}
  const parent = doc.parent ? getDoc(doc.parent) : undefined
  return {
    title: parent ? `${doc.title} – ${parent.navTitle ?? parent.title}` : doc.title,
    description: doc.summary ?? parent?.summary,
  }
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params
  const doc = getDoc(slug.join('/'))
  if (!doc) notFound()

  const { html, headings } = await renderDoc(doc)
  const parent = doc.parent ? getDoc(doc.parent) : undefined
  const { previous, next } = getSequence(doc.slug)

  return (
    <div className="mx-auto flex w-full max-w-7xl gap-10 px-4 md:px-6">
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto py-10 md:block">
        <DocsNav />
      </aside>

      <main className="min-w-0 flex-1 py-10 md:py-14">
        <article className="mx-auto flex max-w-3xl flex-col gap-8">
          <header className="flex flex-col gap-3 border-b border-border pb-8">
            <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
              {parent ? (
                <>
                  <Link href={`/${parent.slug}`} className="text-primary hover:underline">
                    {parent.navTitle ?? parent.title}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              ) : null}
              <span>{doc.kind}</span>
              {doc.date ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{doc.date}</span>
                </>
              ) : null}
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl">{doc.title}</h1>
          </header>

          <div className="doc-prose prose max-w-none prose-headings:font-semibold" dangerouslySetInnerHTML={{ __html: html }} />

          <div className="flex flex-col gap-6 border-t border-border pt-8">
            <a
              href={`${REPO_URL}/edit/main/${doc.file.split('/').map(encodeURIComponent).join('/')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <Pencil className="size-4" aria-hidden="true" />
              Suggest an edit on GitHub
            </a>
            <nav aria-label="Pagination" className="grid gap-3 sm:grid-cols-2">
              {previous ? (
                <Link
                  href={`/${previous.slug}`}
                  className="flex flex-col gap-1 rounded-md border border-border bg-card p-4 hover:border-foreground/30"
                >
                  <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                    <ArrowLeft className="size-3" aria-hidden="true" /> Previous
                  </span>
                  <span className="text-sm font-medium">{previous.navTitle ?? previous.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/${next.slug}`}
                  className="flex flex-col items-end gap-1 rounded-md border border-border bg-card p-4 text-right hover:border-foreground/30"
                >
                  <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                    Next <ArrowRight className="size-3" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium">{next.navTitle ?? next.title}</span>
                </Link>
              ) : null}
            </nav>
          </div>
        </article>
      </main>

      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-56 shrink-0 overflow-y-auto py-14 xl:block">
        <TableOfContents headings={headings} />
      </aside>
    </div>
  )
}

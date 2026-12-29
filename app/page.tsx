import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { GetInvolved } from '@/components/get-involved'
import { PublicationList } from '@/components/publication-list'

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 py-14 md:px-6 md:py-20">
      <section aria-labelledby="hero-title" className="flex max-w-3xl flex-col gap-6">
        <p className="font-mono text-sm text-primary">OpenSSF Working Group</p>
        <h1 id="hero-title" className="text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
          Shared security practice for the people who run package repositories.
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
          A forum for maintainers of software repositories, registries, and the tools that rely on them to share
          experiences, align policy across ecosystems, and publish non-binding guidance on provenance, publishing, and
          trust.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/principles-for-package-repository-security"
            className="flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Read the maturity model
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="#publications"
            className="rounded-md border border-border bg-card px-5 py-3 text-sm font-medium hover:border-foreground/30"
          >
            Browse publications
          </Link>
        </div>
      </section>

      <PublicationList />
      <GetInvolved />
    </main>
  )
}

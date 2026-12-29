import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { REPO_URL } from '@/lib/content'
import { MobileNav } from './mobile-nav'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-ring">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-md bg-primary font-mono text-xs font-medium text-primary-foreground"
          >
            {'{ }'}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">Securing Software Repositories</span>
            <span className="font-mono text-xs text-muted-foreground">OpenSSF Working Group</span>
          </span>
        </Link>
        <nav aria-label="Site" className="hidden items-center gap-6 text-sm md:flex">
          <Link href="/#publications" className="text-muted-foreground hover:text-foreground">
            Publications
          </Link>
          <Link href="/attestations-style-guide" className="text-muted-foreground hover:text-foreground">
            Attestations style guide
          </Link>
          <Link href="/#get-involved" className="text-muted-foreground hover:text-foreground">
            Get involved
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 font-medium hover:border-foreground/30"
          >
            GitHub
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </nav>
        <MobileNav />
      </div>
    </header>
  )
}

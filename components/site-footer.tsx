import { REPO_URL } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
        <p>
          A working group of the{' '}
          <a href="https://openssf.org" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">
            Open Source Security Foundation
          </a>
          . Content licensed under the repository&apos;s{' '}
          <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">
            license
          </a>
          .
        </p>
        <p className="font-mono text-xs">Rendered from the Markdown in ossf/wg-securing-software-repos</p>
      </div>
    </footer>
  )
}

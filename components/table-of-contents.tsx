import type { Heading } from '@/lib/markdown'

export function TableOfContents({ headings }: { headings: Heading[] }) {
  if (headings.length < 2) return null
  return (
    <nav aria-label="On this page" className="flex flex-col gap-3">
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">On this page</p>
      <ul className="flex flex-col gap-1.5 border-l border-border text-sm">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={`-ml-px block border-l border-transparent leading-snug text-muted-foreground hover:border-foreground hover:text-foreground ${
                heading.depth === 3 ? 'pl-6' : 'pl-3'
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

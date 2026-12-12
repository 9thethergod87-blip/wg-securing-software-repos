'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getChildren, getDoc, navSections } from '@/lib/content'

function NavLink({ href, label, nested = false }: { href: string; label: string; nested?: boolean }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`block rounded-md border-l-2 py-1.5 text-sm leading-snug transition-colors ${
        nested ? 'pl-6' : 'pl-3'
      } ${
        active
          ? 'border-primary bg-card font-medium text-foreground'
          : 'border-transparent text-muted-foreground hover:text-foreground'
      }`}
    >
      {label}
    </Link>
  )
}

export function DocsNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6">
      <NavLink href="/" label="Overview" />
      {navSections.map((section) => (
        <div key={section.title} className="flex flex-col gap-2">
          <p className="pl-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">{section.title}</p>
          <ul className="flex flex-col gap-0.5">
            {section.slugs.map((slug) => {
              const doc = getDoc(slug)
              if (!doc) return null
              const children = getChildren(slug)
              const expanded = pathname === `/${slug}` || pathname.startsWith(`/${slug}/`)
              return (
                <li key={slug}>
                  <NavLink href={`/${slug}`} label={doc.navTitle ?? doc.title} />
                  {children.length > 0 && expanded ? (
                    <ul className="mt-0.5 flex flex-col gap-0.5">
                      {children.map((child) => (
                        <li key={child.slug}>
                          <NavLink href={`/${child.slug}`} label={child.navTitle ?? child.title} nested />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

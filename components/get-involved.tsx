import { ExternalLink } from 'lucide-react'
import { REPO_URL } from '@/lib/content'

const links = [
  {
    label: 'Join #securing_software_repos',
    description: 'Discussion happens in the OpenSSF Slack workspace.',
    href: 'https://slack.openssf.org/',
  },
  {
    label: 'Attend a meeting',
    description: 'Meeting times, agendas, and notes are listed in the repository README.',
    href: `${REPO_URL}#communication`,
  },
  {
    label: 'Read the charter',
    description: 'Scope, goals, antigoals, and how the group makes decisions.',
    href: `${REPO_URL}/blob/main/CHARTER.md`,
  },
  {
    label: 'Contribute on GitHub',
    description: 'Every page here is Markdown in the repository; open an issue or pull request.',
    href: REPO_URL,
  },
]

export function GetInvolved() {
  return (
    <section id="get-involved" aria-labelledby="get-involved-title" className="flex flex-col gap-6">
      <h2 id="get-involved-title" className="text-2xl font-semibold tracking-tight md:text-3xl">
        Get involved
      </h2>
      <ul className="grid gap-3 md:grid-cols-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col gap-1 rounded-md border border-border bg-card p-5 hover:border-foreground/30"
            >
              <span className="flex items-center gap-2 font-semibold">
                {link.label}
                <ExternalLink className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">{link.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

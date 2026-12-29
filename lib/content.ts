export type DocEntry = {
  slug: string
  file: string
  title: string
  navTitle?: string
  date?: string
  summary?: string
  kind: 'Maturity model' | 'Guidance' | 'Style guide' | 'Proposal' | 'Survey' | 'Notes'
  parent?: string
}

export type NavSection = {
  title: string
  slugs: string[]
}

export const docs: DocEntry[] = [
  {
    slug: 'principles-for-package-repository-security',
    file: 'docs/principles-for-package-repository-security.md',
    title: 'Principles for Package Repository Security',
    date: 'February 2024',
    kind: 'Maturity model',
    summary:
      'A security maturity model for package repositories, for assessing current capabilities and roadmapping future improvements.',
  },
  {
    slug: 'attestations-style-guide',
    file: 'docs/attestations-style-guide.md',
    title: 'Style Guide for Attestations UI/UX',
    navTitle: 'Attestations UI/UX style guide',
    date: 'October 2025',
    kind: 'Guidance',
    summary:
      'Guidance for package registries to improve the user experience and user interface (UI) when providing support for attestations.',
  },
  {
    slug: 'attestations-style-guide/level-a',
    file: 'docs/attestations-style-guide/level-a.md',
    title: 'Level A: Lowest requirements',
    kind: 'Style guide',
    parent: 'attestations-style-guide',
  },
  {
    slug: 'attestations-style-guide/level-aa',
    file: 'docs/attestations-style-guide/level-aa.md',
    title: 'Level AA: Medium requirements',
    kind: 'Style guide',
    parent: 'attestations-style-guide',
  },
  {
    slug: 'attestations-style-guide/level-aaa',
    file: 'docs/attestations-style-guide/level-aaa.md',
    title: 'Level AAA: Highest requirements',
    kind: 'Style guide',
    parent: 'attestations-style-guide',
  },
  {
    slug: 'attestations-style-guide/ui-details',
    file: 'docs/attestations-style-guide/ui-details.md',
    title: 'UI details',
    kind: 'Style guide',
    parent: 'attestations-style-guide',
  },
  {
    slug: 'attestations-style-guide/documentation',
    file: 'docs/attestations-style-guide/documentation.md',
    title: 'Documentation recommendations',
    kind: 'Style guide',
    parent: 'attestations-style-guide',
  },
  {
    slug: 'attestations-style-guide/pypi-case-study',
    file: 'docs/attestations-style-guide/pypi-case-study.md',
    title: 'PyPI implementation case study',
    kind: 'Style guide',
    parent: 'attestations-style-guide',
  },
  {
    slug: 'package-deletion-policies',
    file: 'docs/package-deletion-policies.md',
    title: 'Crafting a Package Deletion Policy',
    navTitle: 'Package deletion policies',
    date: 'April 2025',
    kind: 'Guidance',
    summary: 'Guidance for package registries adopting or revising a package deletion policy.',
  },
  {
    slug: 'trusted-publishers-for-all-package-repositories',
    file: 'docs/trusted-publishers-for-all-package-repositories.md',
    title: 'Trusted Publishers for All Package Repositories',
    navTitle: 'Trusted Publishers',
    date: 'July 2024',
    kind: 'Guidance',
    summary:
      'Guidance for package repositories in adopting Trusted Publishers to authenticate publishing from hosted build environments without using long-lived credentials.',
  },
  {
    slug: 'build-provenance-for-all-package-registries',
    file: 'docs/build-provenance-for-all-package-registries.md',
    title: 'Build Provenance for All Package Registries',
    navTitle: 'Build provenance',
    date: 'July 2023',
    kind: 'Guidance',
    summary:
      'Guidance for package registries in adopting build provenance to verifiably link a package back to its source code and build instructions.',
  },
  {
    slug: 'proposals/build-provenance-and-code-signing-for-homebrew',
    file: 'docs/proposals/build-provenance-and-code-signing-for-homebrew.md',
    title: 'Build Provenance and Code-signing for Homebrew',
    navTitle: 'Homebrew provenance & signing',
    date: 'July 2023',
    kind: 'Proposal',
    summary:
      'A proposal for introducing build provenance and cryptographic signatures to the Homebrew package manager.',
  },
  {
    slug: 'survey/2022',
    file: 'survey/2022/README.md',
    title: 'The Package Manager Landscape Survey',
    navTitle: 'Package manager survey (2022)',
    date: 'December 2022',
    kind: 'Survey',
    summary:
      'A survey of security mechanisms and features implemented across ecosystems as they pertain to security-critical user journeys.',
  },
  {
    slug: 'survey/2022/summary',
    file: 'survey/2022/summary.md',
    title: 'Survey summary',
    kind: 'Survey',
    parent: 'survey/2022',
  },
  {
    slug: 'meeting-notes/2022-2023',
    file: 'docs/2022-2023 Meeting Notes - OpenSSF Securing Software Repositories.md',
    title: '2022–2023 Meeting Notes',
    navTitle: 'Meeting notes 2022–2023',
    kind: 'Notes',
  },
]

export const navSections: NavSection[] = [
  { title: 'Maturity model', slugs: ['principles-for-package-repository-security'] },
  {
    title: 'Implementation guidance',
    slugs: [
      'attestations-style-guide',
      'package-deletion-policies',
      'trusted-publishers-for-all-package-repositories',
      'build-provenance-for-all-package-registries',
    ],
  },
  {
    title: 'Proposals & research',
    slugs: ['proposals/build-provenance-and-code-signing-for-homebrew', 'survey/2022', 'meeting-notes/2022-2023'],
  },
]

export const publications = docs.filter((doc) => doc.summary)

export function getDoc(slug: string) {
  return docs.find((doc) => doc.slug === slug)
}

export function getChildren(slug: string) {
  return docs.filter((doc) => doc.parent === slug)
}

export function getDocByFile(file: string) {
  return docs.find((doc) => doc.file === file)
}

export function getSequence(slug: string) {
  const ordered = navSections.flatMap((section) =>
    section.slugs.flatMap((s) => [s, ...getChildren(s).map((child) => child.slug)]),
  )
  const index = ordered.indexOf(slug)
  return {
    previous: index > 0 ? getDoc(ordered[index - 1]) : undefined,
    next: index >= 0 && index < ordered.length - 1 ? getDoc(ordered[index + 1]) : undefined,
  }
}

export const REPO_URL = 'https://github.com/ossf/wg-securing-software-repos'

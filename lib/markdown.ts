import 'server-only'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Element, Root } from 'hast'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { visit, SKIP } from 'unist-util-visit'
import { getDocByFile, type DocEntry } from './content'

export type Heading = { id: string; text: string; depth: 2 | 3 }

const CONTENT_ROOTS = ['docs/', 'survey/']
const SITE_HOST = 'repos.openssf.org'
const GITHUB_PREFIX = 'https://github.com/ossf/wg-securing-software-repos/blob/main/'

export function resolveRepoPath(urlPath: string) {
  const normalized = path.posix.normalize(urlPath).replace(/^\/+/, '')
  if (normalized.startsWith('..') || !CONTENT_ROOTS.some((root) => normalized.startsWith(root))) {
    return null
  }
  return normalized
}

function toSiteHref(repoPath: string, hash: string) {
  if (repoPath.endsWith('.md')) {
    const doc = getDocByFile(repoPath)
    return doc ? `/${doc.slug}${hash}` : `${GITHUB_PREFIX}${repoPath}${hash}`
  }
  if (path.posix.extname(repoPath)) {
    return `/raw/${repoPath.split('/').map(encodeURIComponent).join('/')}`
  }
  const withoutRoot = repoPath.replace(/^docs\//, '')
  return `/${withoutRoot}${hash}`
}

function rewriteUrl(raw: string, docFile: string): string {
  if (!raw || raw.startsWith('#') || raw.startsWith('mailto:')) return raw

  let target = raw
  if (/^https?:\/\//i.test(target)) {
    try {
      const url = new URL(target)
      if (url.hostname === SITE_HOST) {
        target = url.pathname + url.hash
      } else if (target.startsWith(GITHUB_PREFIX)) {
        const repoPath = decodeURIComponent(url.pathname.replace('/ossf/wg-securing-software-repos/blob/main/', ''))
        return getDocByFile(repoPath) ? toSiteHref(repoPath, url.hash) : raw
      } else {
        return raw
      }
    } catch {
      return raw
    }
  }

  const [pathPart, hashPart] = target.split('#')
  const hash = hashPart ? `#${hashPart}` : ''
  const decoded = decodeURIComponent(pathPart)
  const joined = decoded.startsWith('/')
    ? path.posix.join('docs', decoded)
    : path.posix.join(path.posix.dirname(docFile), decoded)
  const repoPath = resolveRepoPath(joined)
  if (!repoPath) return raw
  if (repoPath === 'docs' || repoPath === 'docs/') return '/'
  return toSiteHref(repoPath, hash)
}

function rehypeDocTransforms(options: { file: string; headings: Heading[] }) {
  return (tree: Root) => {
    let removedTitle = false
    visit(tree, 'element', (node: Element, index, parent) => {
      if (!removedTitle && node.tagName === 'h1' && parent && typeof index === 'number') {
        removedTitle = true
        parent.children.splice(index, 1)
        return [SKIP, index]
      }

      if (node.tagName === 'a' && typeof node.properties.href === 'string') {
        const href = rewriteUrl(node.properties.href, options.file)
        node.properties.href = href
        if (/^https?:\/\//.test(href)) {
          node.properties.target = '_blank'
          node.properties.rel = ['noopener', 'noreferrer']
        }
      }

      if (node.tagName === 'img' && typeof node.properties.src === 'string') {
        node.properties.src = rewriteUrl(node.properties.src, options.file)
        node.properties.loading = 'lazy'
        delete node.properties.title
      }

      if (node.tagName === 'table' && parent && typeof index === 'number') {
        parent.children[index] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'] },
          children: [node],
        }
        return SKIP
      }

      if ((node.tagName === 'h2' || node.tagName === 'h3') && typeof node.properties.id === 'string') {
        options.headings.push({
          id: node.properties.id,
          text: textContent(node),
          depth: node.tagName === 'h2' ? 2 : 3,
        })
      }
    })
  }
}

function textContent(node: Element | Root): string {
  return node.children
    .map((child) => {
      if (child.type === 'text') return child.value
      if (child.type === 'element') return textContent(child)
      return ''
    })
    .join('')
    .trim()
}

export async function renderDoc(doc: DocEntry) {
  const source = await readFile(path.join(process.cwd(), doc.file), 'utf8')
  const headings: Heading[] = []

  const html = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeDocTransforms, { file: doc.file, headings })
    .use(rehypeStringify)
    .process(source)

  return { html: String(html), headings }
}

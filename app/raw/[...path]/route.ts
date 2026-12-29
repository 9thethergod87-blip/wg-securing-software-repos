import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { resolveRepoPath } from '@/lib/markdown'

const CONTENT_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
  '.csv': 'text/csv; charset=utf-8',
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path: segments } = await params
  const repoPath = resolveRepoPath(segments.map(decodeURIComponent).join('/'))
  const contentType = repoPath ? CONTENT_TYPES[path.extname(repoPath).toLowerCase()] : undefined

  if (!repoPath || !contentType) {
    return new Response('Not found', { status: 404 })
  }

  const absolute = path.join(process.cwd(), repoPath)
  try {
    const info = await stat(absolute)
    if (!info.isFile()) throw new Error('Not a file')
    const body = await readFile(absolute)
    return new Response(body, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
        ...(contentType === 'image/svg+xml' ? { 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } : {}),
      },
    })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}

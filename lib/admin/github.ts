import 'server-only'

// Small client for GitHub's Git Data API. The site's content lives in the repository, so
// publishing = one commit, which makes Vercel rebuild the site.

const API = process.env.GITHUB_API_URL ?? 'https://api.github.com'
const OWNER = process.env.VERCEL_GIT_REPO_OWNER || 'meghanac20-prog'
const REPO = process.env.VERCEL_GIT_REPO_SLUG || 'foldhaus'

/** The branch this deployment was built from: `main` on the live site, `dev` on the preview. */
export const branch = () => process.env.VERCEL_GIT_COMMIT_REF!.trim()
const refPath = () => branch().split('/').map(encodeURIComponent).join('/')

/** An error whose message can be shown to the person using the admin page. */
export class AdminError extends Error {
  constructor(message: string, readonly status = 502) { super(message) }
}

class GitHubError extends AdminError {
  constructor(message: string, readonly githubStatus: number) { super(message) }
}

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

async function request(path: string, init: RequestInit = {}, retries = 2): Promise<Response> {
  let res: Response | undefined
  try {
    res = await fetch(`${API}/repos/${OWNER}/${REPO}${path}`, {
      ...init,
      cache: 'no-store',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${process.env.GITHUB_TOKEN!.trim()}`,
        'User-Agent': 'website-admin',
        'X-GitHub-Api-Version': '2022-11-28',
        ...init.headers,
      },
    })
  } catch { /* network problem: handled below */ }
  if (res?.ok) return res

  const limited = res && (res.status === 429 || (res.status === 403 && (
    res.headers.has('retry-after') || res.headers.get('x-ratelimit-remaining') === '0')))
  if (retries > 0 && (!res || res.status >= 500 || limited)) {
    await wait(limited ? Math.min(Number(res!.headers.get('retry-after')) || 5, 20) * 1000 : 800)
    return request(path, init, retries - 1)
  }

  const status = res?.status ?? 0
  console.error('GitHub request failed', init.method ?? 'GET', path, status, await res?.text().catch(() => ''))
  if (limited) throw new GitHubError('GitHub is busy. Wait a few minutes and try again.', status)
  if (status === 401) throw new GitHubError('The GitHub key has expired or is wrong. A new GITHUB_TOKEN is needed in Vercel.', status)
  if (status === 403) throw new GitHubError('The GitHub key is not allowed to change the website. It needs "Contents: Read and write".', status)
  if (status === 404) throw new GitHubError('GitHub could not find the website files. Check that the GitHub key has access to the website’s repository.', status)
  throw new GitHubError('GitHub did not respond as expected. Please try again in a minute.', status)
}

const json = async <T>(path: string, init?: RequestInit) => (await request(path, init)).json() as Promise<T>
const post = <T>(path: string, body: unknown, method = 'POST') =>
  json<T>(path, { method, body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } })

export interface Head { commit: string; keyExpires?: string }

export async function getHead(): Promise<Head> {
  const res = await request(`/git/ref/heads/${refPath()}`)
  const data = await res.json() as { object: { sha: string } }
  // e.g. "2027-03-01 10:00:00 UTC"
  const expires = res.headers.get('github-authentication-token-expiration')
  const date = expires ? new Date(expires.replace(' UTC', 'Z').replace(' ', 'T')) : null
  return {
    commit: data.object.sha,
    keyExpires: date && !isNaN(date.getTime()) ? date.toISOString() : undefined,
  }
}

const RAW = { headers: { Accept: 'application/vnd.github.raw+json' } }

export async function readFile(path: string, ref: string): Promise<Response> {
  return request(`/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(ref)}`, RAW)
}

export const readBlob = (sha: string) => request(`/git/blobs/${sha}`, RAW)

export async function createBlob(data: Buffer): Promise<string> {
  const { sha } = await post<{ sha: string }>('/git/blobs', { content: data.toString('base64'), encoding: 'base64' })
  return sha
}

/** Paths of all files in the repository at a commit. */
export async function listFiles(commit: string): Promise<Set<string>> {
  const { tree } = await json<{ tree: { path: string; type: string }[] }>(`/git/trees/${commit}?recursive=1`)
  return new Set(tree.filter(e => e.type === 'blob').map(e => e.path))
}

/** `sha`: put that blob at the path; `content`: write text; `null`: delete the file. */
export type FileChange = { path: string } & ({ sha: string | null } | { content: string })

/**
 * Commits the changes on top of `parent` and moves the branch to the new commit.
 * Returns null if someone else changed the branch in the meantime.
 */
export async function commit(parent: string, message: string, changes: FileChange[]): Promise<string | null> {
  const { tree } = await json<{ tree: { sha: string } }>(`/git/commits/${parent}`)
  let treeSha = tree.sha
  if (changes.length) {
    const created = await post<{ sha: string }>('/git/trees', {
      base_tree: tree.sha,
      tree: changes.map(change => ({ mode: '100644', type: 'blob', ...change })),
    })
    treeSha = created.sha
  }
  const created = await post<{ sha: string }>('/git/commits', { message, tree: treeSha, parents: [parent] })
  try {
    await post(`/git/refs/heads/${refPath()}`, { sha: created.sha, force: false }, 'PATCH')
  } catch (error) {
    if (!(error instanceof GitHubError)) throw error
    // GitHub may have moved the branch even though its answer got lost
    const { commit: head } = await getHead()
    if (head === created.sha) return created.sha
    if (head !== parent) return null
    throw error
  }
  return created.sha
}

/** Whether Vercel reported that building this commit failed. Never throws: it is only a hint. */
export async function buildFailed(sha: string): Promise<boolean> {
  const url = `${API}/repos/${OWNER}/${REPO}/commits/${sha}/status`
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'website-admin' }
  // The key may lack permission to read statuses; the repository is public, so ask without it then
  const attempts: Record<string, string>[] = [{ Authorization: `Bearer ${process.env.GITHUB_TOKEN!.trim()}` }, {}]
  for (const auth of attempts) {
    try {
      const res = await fetch(url, { headers: { ...headers, ...auth }, cache: 'no-store' })
      if (!res.ok) continue
      const { state } = await res.json() as { state: string }
      return state === 'failure' || state === 'error'
    } catch { /* try the next way */ }
  }
  return false
}

/** Turns anything thrown in an admin route into a response with a readable message. */
export function errorResponse(error: unknown): Response {
  if (error instanceof AdminError) return Response.json({ error: error.message }, { status: error.status })
  console.error(error)
  return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
}

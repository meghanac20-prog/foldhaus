'use client'

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import type { AdminContent, AdminMedia, AdminProject, ContentResponse } from '@/lib/admin/types'
import { api, ApiError, postJson, preparePhoto, uploadPhoto } from './api'
import { isBlank, isPending, listChanges, missingFields, newProject, readDraft, rebase, saveDraft } from './draft'
import ProjectEditor from './ProjectEditor'
import ProjectList from './ProjectList'
import PublishStatus from './PublishStatus'
import { Button, Dialog, Notice, Spinner } from './ui'
import { move } from './useSortable'

const UPLOADS_AT_ONCE = 3
const KEY_WARNING_DAYS = 21

type PublishAnswer = { status: 'published' | 'unchanged' | 'outdated'; commit?: string; content: AdminContent }

// The open project is in the address (#slug), so the browser's back button works
const subscribeHash = (notify: () => void) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}
const useHash = () => useSyncExternalStore(subscribeHash, () => location.hash.slice(1), () => '')

export default function AdminApp() {
  const [site, setSite] = useState<Pick<ContentResponse, 'live' | 'branch' | 'keyExpires'> | null>(null)
  const [published, setPublished] = useState<AdminContent | null>(null)
  const [projects, setProjects] = useState<AdminProject[]>([])
  const [previews, setPreviews] = useState<Record<string, string>>({})
  const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({})
  const [loadError, setLoadError] = useState<ApiError | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [restored, setRestored] = useState(false)
  const [dialog, setDialog] = useState<'publish' | 'discard' | null>(null)
  const [publishing, setPublishing] = useState(false)
  const [building, setBuilding] = useState<string | null>(null)
  const [removed, setRemoved] = useState<{ projectId: string; item: AdminMedia; index: number } | null>(null)
  const openId = useHash()

  const changes = useMemo(() => published ? listChanges(published.projects, projects) : [], [published, projects])
  const pending = projects.flatMap(p => p.media).filter(isPending)
  const failed = pending.filter(m => uploadErrors[m.key])
  const open = projects.find(p => p.id === openId)

  // ─── Loading ────────────────────────────────────────────────────────────────
  const applyContent = useCallback((content: AdminContent, draft: ReturnType<typeof readDraft>) => {
    const next = draft ? rebase(draft.base.projects, draft.projects, content.projects) : content.projects
    setPublished(content)
    setProjects(next)
    return next
  }, [])

  const load = useCallback(async () => {
    try {
      const { live, branch, keyExpires, ...content } = await api<ContentResponse>('content')
      const next = applyContent(content, readDraft())
      setSite({ live, branch, keyExpires })
      setLoadError(null)
      setRestored(listChanges(content.projects, next).length > 0)
    } catch (e) {
      setLoadError(e as ApiError)
    }
  }, [applyContent])

  useEffect(() => {
    void load()
  }, [load])

  // Keep unpublished changes in this browser
  useEffect(() => {
    if (published) saveDraft(changes.length ? { base: published, projects } : null)
  }, [published, projects, changes])

  // Photos that are still uploading would be lost
  const uploading = pending.length > 0
  useEffect(() => {
    if (!uploading && !publishing) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [uploading, publishing])

  // Each view starts at the top; leaving an untouched new project throws it away
  const [lastOpenId, setLastOpenId] = useState(openId)
  if (lastOpenId !== openId) {
    setLastOpenId(openId)
    setRemoved(null)
    setProjects(list => list.filter(p => p.id !== lastOpenId || published?.projects.some(q => q.id === p.id) || !isBlank(p)))
  }
  useEffect(() => { window.scrollTo(0, 0) }, [openId])

  // ─── Editing ────────────────────────────────────────────────────────────────
  const update = useCallback((id: string, patch: (p: AdminProject) => Partial<AdminProject>) =>
    setProjects(list => list.map(p => p.id === id ? { ...p, ...patch(p) } : p)), [])

  function addProject() {
    const project = newProject()
    setProjects(list => [...list, project])
    location.hash = project.id
  }

  function removeMedia(projectId: string, key: string) {
    const media = projects.find(p => p.id === projectId)?.media ?? []
    const index = media.findIndex(m => m.key === key)
    if (index === -1) return
    files.current.delete(key)
    update(projectId, p => ({ media: p.media.filter(m => m.key !== key) }))
    setRemoved(isPending(media[index]) ? null : { projectId, item: media[index], index })
  }

  // ─── Photo uploads: a few at a time ─────────────────────────────────────────
  const files = useRef(new Map<string, { file: File; projectId: string }>())
  const queue = useRef<string[]>([])
  const running = useRef(0)

  const runQueue = useCallback(() => {
    const work = async () => {
      running.current++
      for (let key = queue.current.shift(); key; key = queue.current.shift()) {
        const job = files.current.get(key)
        if (!job) continue
        const { file, projectId } = job
        const currentKey = key
        try {
          const photo = await preparePhoto(file)
          const url = URL.createObjectURL(photo)
          setPreviews(all => ({ ...all, [currentKey]: url }))
          const upload = await uploadPhoto(photo)
          files.current.delete(currentKey)
          update(projectId, p => ({ media: p.media.map(m => m.key === currentKey ? { ...m, upload } : m) }))
        } catch (e) {
          setUploadErrors(all => ({ ...all, [currentKey]: (e as Error).message }))
        }
      }
      running.current--
    }
    while (running.current < UPLOADS_AT_ONCE && queue.current.length) void work()
  }, [update])

  function addPhotos(projectId: string, added: File[]) {
    const items = added.map((file): AdminMedia => {
      const key = `added-${crypto.randomUUID()}`
      files.current.set(key, { file, projectId })
      queue.current.push(key)
      return { key, type: 'image' }
    })
    update(projectId, p => ({ media: [...p.media, ...items] }))
    runQueue()
  }

  function retryUpload(key: string) {
    setUploadErrors(all => Object.fromEntries(Object.entries(all).filter(([k]) => k !== key)))
    queue.current.push(key)
    runQueue()
  }

  // ─── Publishing ─────────────────────────────────────────────────────────────
  async function publish() {
    if (!published) return
    setDialog(null)
    setPublishing(true)
    setError(null)
    const position = projects.findIndex(p => p.id === openId)
    try {
      let base = published, draft = projects
      for (let attempt = 1; ; attempt++) {
        let answer: PublishAnswer
        try {
          answer = await postJson<PublishAnswer>('publish', { version: base.version, projects: draft })
        } catch (e) {
          // Changed from somewhere else meanwhile: put these changes on top and send again
          const outdated = e instanceof ApiError && e.status === 409 ? e.body as Partial<PublishAnswer> | null : null
          if (!outdated?.content || attempt >= 3) throw e
          draft = rebase(base.projects, draft, outdated.content.projects)
          base = outdated.content
          setPublished(base)
          setProjects(draft)
          continue
        }
        setPublished(answer.content)
        setProjects(answer.content.projects)
        setRemoved(null)
        setRestored(false)
        if (answer.commit) setBuilding(answer.commit)
        // A new project gets its real address when it is published
        if (position !== -1 && !answer.content.projects.some(p => p.id === openId)) {
          history.replaceState(null, '', `#${answer.content.projects[position]?.id ?? ''}`)
          window.dispatchEvent(new HashChangeEvent('hashchange'))
        }
        break
      }
    } catch (e) {
      setError(e as ApiError)
    } finally {
      setPublishing(false)
    }
  }

  function discard() {
    if (!published) return
    queue.current = []
    files.current.clear()
    setProjects(published.projects)
    setUploadErrors({})
    setRemoved(null)
    setRestored(false)
    setError(null)
    setDialog(null)
    if (openId && !published.projects.some(p => p.id === openId)) location.hash = ''
  }

  async function signOut() {
    await postJson('logout', {}).catch(() => {})
    location.replace('/admin')
  }

  // ─── View ───────────────────────────────────────────────────────────────────
  if (!published || !site) {
    return (
      <main className="flex min-h-[100dvh] items-center justify-center px-[20px]">
        {loadError ? (
          <div className="max-w-[420px]">
            <Notice tone="error">{loadError.message}</Notice>
            <Button className="mt-[16px]" onClick={() => loadError.status === 401 ? location.reload() : load()}>
              {loadError.status === 401 ? 'Sign in' : 'Try again'}
            </Button>
          </div>
        ) : (
          <p className="flex items-center gap-[12px] text-[15px] font-normal"><Spinner /> Loading the projects…</p>
        )}
      </main>
    )
  }

  const changedIds = new Set(changes.map(c => c.id))
  const incomplete = projects.map(p => ({ project: p, missing: missingFields(p) })).filter(x => x.missing.length)
  const keyDate = site.keyExpires ? new Date(site.keyExpires) : null
  const status = pending.length > failed.length
    ? `Uploading ${pending.length - failed.length} photo${pending.length - failed.length === 1 ? '' : 's'}…`
    : failed.length
      ? `${failed.length} photo${failed.length === 1 ? '' : 's'} could not be uploaded. Try again or remove ${failed.length === 1 ? 'it' : 'them'}.`
      : changes.length
        ? `${changes.length} change${changes.length === 1 ? '' : 's'} not on the website yet`
        : 'Everything is published'

  return (
    <div className="min-h-[100dvh] pb-[140px]" inert={publishing}>
      <header className="border-b border-[rgba(20,20,19,0.14)]">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-[16px] px-[16px] py-[10px] sm:px-[24px]">
          <a href="#" className="font-[family-name:var(--font-display)] text-[22px] font-medium">Foldhaus admin</a>
          <nav className="flex items-center gap-[4px] text-[14px] font-medium">
            <a href="/" target="_blank" rel="noreferrer" className="flex min-h-[44px] items-center px-[10px] hover:text-[#374D55]">Website</a>
            <button type="button" onClick={signOut} className="min-h-[44px] cursor-pointer px-[10px] hover:text-[#374D55]">Sign out</button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1040px] px-[16px] pt-[24px] sm:px-[24px]">
        <div className="mb-[24px] space-y-[12px] empty:hidden">
          {!site.live && (
            <Notice tone="warning">
              <strong className="font-semibold">Test copy.</strong> Changes published here go to the test website ({site.branch}), not to the live one.
            </Notice>
          )}
          <KeyWarning expires={keyDate} />
          {building && <PublishStatus key={building} commit={building} onRebuild={setBuilding} onDone={() => setBuilding(null)} />}
          {restored && changes.length > 0 && (
            <Notice>Your changes from last time are still here. Publish them when you are ready, or discard them.</Notice>
          )}
          {error && (
            <Notice tone="error">
              {error.status === 401
                ? <>You were signed out. Your changes are saved in this browser. <a href="/admin" className="font-medium underline">Sign in again</a></>
                : error.status === 0
                  ? <>The connection dropped while publishing, so it may or may not have worked. <button type="button" className="cursor-pointer font-medium underline" onClick={() => { setError(null); void load() }}>Check now</button></>
                  : <>{error.message} Your changes are safe and not published yet.</>}
            </Notice>
          )}
        </div>

        {open ? (
          <ProjectEditor
            key={open.id}
            project={open}
            onChange={patch => update(open.id, () => patch)}
            onDelete={() => { setProjects(list => list.filter(p => p.id !== open.id)); location.hash = '' }}
            previews={previews}
            errors={uploadErrors}
            onMove={(from, to) => update(open.id, p => ({ media: move(p.media, from, to) }))}
            onRemove={key => removeMedia(open.id, key)}
            onAdd={added => addPhotos(open.id, added)}
            onRetry={retryUpload}
          />
        ) : (
          <ProjectList
            projects={projects}
            changed={changedIds}
            previews={previews}
            onMove={(from, to) => setProjects(list => move(list, from, to))}
            onAdd={addProject}
          />
        )}
      </main>

      {/* ── Always visible: what is unpublished, and the publish button ── */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[rgba(20,20,19,0.14)] bg-[#F7F7F7] pb-[env(safe-area-inset-bottom)]">
        {removed && (
          <div className="bg-[#141413] text-[#F7F7F7]">
            <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-[16px] px-[16px] text-[14px] font-normal sm:px-[24px]">
              <span>{removed.item.type === 'video' ? 'Video' : 'Photo'} removed</span>
              <button
                type="button"
                className="min-h-[44px] cursor-pointer px-[10px] font-medium underline"
                onClick={() => {
                  update(removed.projectId, p => ({ media: [...p.media.slice(0, removed.index), removed.item, ...p.media.slice(removed.index)] }))
                  setRemoved(null)
                }}
              >
                Undo
              </button>
            </div>
          </div>
        )}
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-[12px] px-[16px] py-[12px] sm:px-[24px]">
          <p aria-live="polite" className="text-[14px] font-normal leading-[1.4]">{publishing ? 'Publishing…' : status}</p>
          <div className="flex shrink-0 gap-[8px]">
            {(changes.length > 0 || pending.length > 0) && !publishing && (
              <Button variant="outline" className="max-sm:px-[14px]" onClick={() => setDialog('discard')}>Discard</Button>
            )}
            <Button disabled={!changes.length || pending.length > 0 || publishing} onClick={() => setDialog('publish')}>
              {publishing && <Spinner light />} Publish
            </Button>
          </div>
        </div>
      </div>

      {dialog === 'publish' && (incomplete.length > 0 ? (
        <Dialog title="Not quite ready" onClose={() => setDialog(null)}>
          <ul className="space-y-[10px] text-[15px] font-normal">
            {incomplete.map(({ project, missing }) => (
              <li key={project.id}>
                <a href={`#${project.id}`} onClick={() => setDialog(null)} className="font-medium text-[#374D55] underline">{project.title.trim() || 'Project without a name'}</a>
                {' '}still needs: {missing.join(', ')}
              </li>
            ))}
          </ul>
          <Button className="mt-[20px]" onClick={() => setDialog(null)}>OK</Button>
        </Dialog>
      ) : (
        <Dialog title={site.live ? 'Publish to the website?' : 'Publish to the test website?'} onClose={() => setDialog(null)}>
          <ul className="space-y-[8px] text-[15px] font-normal leading-[1.5]">
            {changes.map(c => <li key={c.id}><strong className="font-semibold">{c.title}</strong>: {c.detail}</li>)}
          </ul>
          <p className="mt-[12px] text-[14px] font-normal text-[#3E3E3D]">It takes a minute or two to appear.</p>
          <div className="mt-[20px] flex flex-wrap gap-[12px]">
            <Button onClick={publish}>Publish now</Button>
            <Button variant="outline" onClick={() => setDialog(null)}>Not yet</Button>
          </div>
        </Dialog>
      ))}
      {dialog === 'discard' && (
        <Dialog title="Discard all changes?" onClose={() => setDialog(null)}>
          <p className="text-[15px] font-normal">Everything goes back to how it is on the website now. This can’t be undone.</p>
          <div className="mt-[20px] flex flex-wrap gap-[12px]">
            <Button variant="danger" onClick={discard}>Discard changes</Button>
            <Button variant="outline" onClick={() => setDialog(null)}>Keep editing</Button>
          </div>
        </Dialog>
      )}
    </div>
  )
}

function KeyWarning({ expires }: { expires: Date | null }) {
  const [now] = useState(Date.now)
  if (!expires || expires.getTime() - now > KEY_WARNING_DAYS * 86_400_000) return null
  return (
    <Notice tone="warning">
      The GitHub key stops working on {expires.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
      After that, nothing can be published until a new GITHUB_TOKEN is added in Vercel.
    </Notice>
  )
}

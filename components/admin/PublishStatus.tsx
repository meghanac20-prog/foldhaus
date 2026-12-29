'use client'

import { useEffect, useState } from 'react'
import { api, postJson } from './api'
import { Notice, Spinner } from './ui'

const CHECK_EVERY = 6000
const SLOW_AFTER = 8 * 60 * 1000

/** Follows a published change until visitors can see it. */
export default function PublishStatus({ commit, onRebuild, onDone }: {
  commit: string
  onRebuild: (commit: string) => void
  onDone: () => void
}) {
  const [state, setState] = useState<'building' | 'live' | 'failed' | 'slow'>('building')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (state !== 'building') return
    const started = Date.now()
    let timer: ReturnType<typeof setTimeout>
    let active = true
    const check = async () => {
      const answer = await api<{ state: typeof state }>(`status?commit=${commit}`).catch(() => null)
      if (!active) return
      if (answer && answer.state !== 'building') setState(answer.state)
      else if (Date.now() - started > SLOW_AFTER) setState('slow')
      else timer = setTimeout(check, CHECK_EVERY)
    }
    timer = setTimeout(check, CHECK_EVERY)
    return () => { active = false; clearTimeout(timer) }
  }, [commit, state])

  async function again() {
    setMessage('')
    try {
      onRebuild((await postJson<{ commit: string }>('publish', { rebuild: true })).commit)
    } catch (e) {
      setMessage((e as Error).message)
    }
  }

  const link = 'cursor-pointer font-medium underline'
  if (state === 'building') {
    return (
      <Notice>
        <span className="flex items-center gap-[12px]">
          <Spinner /> <span>Published. The website is updating, which takes a minute or two. You can keep working.</span>
        </span>
      </Notice>
    )
  }
  if (state === 'live') {
    return (
      <Notice>
        Your changes are on the website. <button type="button" onClick={onDone} className={link}>OK</button>
      </Notice>
    )
  }
  return (
    <Notice tone="warning">
      {state === 'failed'
        ? 'Your changes are saved, but the website could not update itself. The website still shows the previous version. '
        : 'Your changes are saved, but the website is taking longer than usual to update. '}
      <button type="button" onClick={again} className={link}>Try the update again</button>
      {message && <span className="block">{message}</span>}
    </Notice>
  )
}

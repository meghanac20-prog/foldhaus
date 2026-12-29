'use client'

import { useState } from 'react'
import { postJson } from './api'
import { Button, fieldClass, Notice, Spinner } from './ui'

export default function LoginForm({ missing }: { missing: string[] }) {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await postJson('login', { password })
      location.reload()
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }

  return (
    <main className="flex min-h-[100dvh] items-center justify-center px-[20px] py-[40px]">
      <div className="w-full max-w-[380px]">
        <h1 className="font-[family-name:var(--font-display)] text-[44px] font-medium leading-[1]">Foldhaus admin</h1>
        {missing.length > 0 ? (
          <div className="mt-[24px]">
            <Notice tone="warning">
              This page is not set up yet. Missing in Vercel: {missing.join(', ')}.
              {missing.includes('VERCEL_GIT_COMMIT_REF') &&
                ' (Turn on “Automatically expose System Environment Variables” in the project settings.)'}
              {' '}Redeploy after adding them.
            </Notice>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-[12px]">
            <p className="text-[15px] font-normal text-[#3E3E3D]">Sign in to edit the projects on the website.</p>
            <label htmlFor="password" className="mb-[6px] mt-[28px] block text-[14px] font-medium">Password</label>
            <input
              id="password"
              type={visible ? 'text' : 'password'}
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              autoFocus
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={fieldClass}
            />
            <label className="mt-[12px] flex items-center gap-[8px] text-[14px] font-normal">
              <input type="checkbox" checked={visible} onChange={e => setVisible(e.target.checked)} className="h-[18px] w-[18px] accent-[#374D55]" />
              Show password
            </label>
            {error && <div className="mt-[16px]"><Notice tone="error">{error}</Notice></div>}
            <Button type="submit" disabled={busy} className="mt-[20px] w-full">
              {busy && <Spinner light />} {busy ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        )}
      </div>
    </main>
  )
}

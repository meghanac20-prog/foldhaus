import type { Metadata } from 'next'
import { isSignedIn, missingSettings } from '@/lib/admin/auth'
import AdminApp from '@/components/admin/AdminApp'
import LoginForm from '@/components/admin/LoginForm'

// Private page for editing projects. Not linked from the site and hidden from search engines.
export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
}

// Always rendered per visit: a prerendered copy would keep the settings of build time
export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const signedIn = await isSignedIn()
  return signedIn ? <AdminApp /> : <LoginForm missing={missingSettings()} />
}

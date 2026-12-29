import type { Metadata } from 'next'
import { preload } from 'react-dom'
import './fonts.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://foldhaus.in'),
  title: {
    default: 'Foldhaus | Sculpting Every Corner.',
    template: '%s | Foldhaus',
  },
  description:
    'Foldhaus is a Hyderabad-based interior architecture and spatial design studio specialising in high-end residential, hospitality, and commercial environments. Concept-to-execution with a focus on spatial clarity, material precision, and build quality.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://foldhaus.in',
    siteName: 'Foldhaus',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: 'Foldhaus' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

// Fonts used above the fold; the rest load on demand (see fonts.css)
const PRELOAD_FONTS = ['montserrat-latin', 'cormorant-latin', 'cormorant-italic-latin']

export default function RootLayout({ children }: { children: React.ReactNode }) {
  for (const name of PRELOAD_FONTS) {
    preload(`/fonts/${name}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  }
  return (
    <html lang="en" className="site-fonts">
      <body>{children}</body>
    </html>
  )
}

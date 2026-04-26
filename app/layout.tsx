import type { Metadata } from 'next'
import { montserrat, cormorant } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://foldhaus.in'),
  title: {
    default: 'Foldhaus — Sculpting Every Corner.',
    template: '%s — Foldhaus',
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  )
}

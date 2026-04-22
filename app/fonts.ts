import { Montserrat, Cormorant_Garamond } from 'next/font/google'
import localFont from 'next/font/local'

export const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

/*
 * Berghan web-licensed .woff2 files go in app/fonts/.
 * Until then, Cormorant Garamond serves as the display fallback.
 * Drop Berghan-Regular.woff2 here and uncomment the block below,
 * then remove the cormorant export from the root layout.
 */
// export const berghan = localFont({
//   src: [{ path: './fonts/Berghan-Regular.woff2', weight: '400', style: 'normal' }],
//   variable: '--font-display',
//   display: 'swap',
// })

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

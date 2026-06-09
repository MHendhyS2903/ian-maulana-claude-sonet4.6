import type { Metadata } from 'next'
import { Playfair_Display, Inter, Dancing_Script } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '700', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
})

const dancing = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-script',
  weight: ['400', '600', '700'],
})

export const metadata: Metadata = {
  title: "Ian Maulana — Music for the nights you can't put into words",
  description: 'Independent pop artist from Bogor, Indonesia.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} ${dancing.variable}`}>
        {children}
      </body>
    </html>
  )
}

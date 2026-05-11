import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Northernmark Advisors | Strategic Capital. Trusted Advice.',
  description: 'Advisory across private markets, structured finance and strategic investments. A boutique capital advisory platform serving institutional clients.',
  keywords: ['private equity', 'capital advisory', 'structured finance', 'investment banking', 'M&A advisory', 'debt syndication'],
  authors: [{ name: 'Northernmark Advisors' }],
  openGraph: {
    title: 'Northernmark Advisors',
    description: 'Strategic Capital. Trusted Advice.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#F3F0EA',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Inter, Merriweather } from 'next/font/google'
import './globals.css'

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: '700',
  style: ['normal', 'italic'],
  variable: '--font-merriweather',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tools.peacefulpeakprep.com'),
  title: {
    default: 'Peaceful Peak Tools — Readiness Score & Navigator’s File',
    template: '%s · Peaceful Peak Preparedness',
  },
  description:
    'Holistic, systematic preparedness for women and families. The CARES method — calm, access, resources, empowered, secure — turns anxiety into action and readiness into peace.',
  keywords: [
    'preparedness',
    'emergency readiness',
    'CARES method',
    'family preparedness',
    'neurodiverse safety',
    'Peaceful Peak Preparedness',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Peaceful Peak Preparedness',
    title: 'Peaceful Peak Tools — Readiness Score & Navigator’s File',
    description:
      'Quiet, practical readiness tools for women and families: the Peak Readiness Score, the Navigator’s File and the CARES method.',
    images: [{ url: '/images/logo.png', width: 512, height: 512, alt: 'Peaceful Peak Preparedness circular badge' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peaceful Peak Tools — Readiness Score & Navigator’s File',
    description: 'Quiet, practical readiness tools for women and families.',
    images: ['/images/logo.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1c1f22',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${merriweather.variable} ${inter.variable} ${plexMono.variable} bg-background font-sans text-foreground antialiased`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

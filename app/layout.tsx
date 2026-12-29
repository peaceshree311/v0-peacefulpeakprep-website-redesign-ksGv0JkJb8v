import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  axes: ['opsz'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://peacefulpeakprep.com'),
  title: {
    default: 'Peaceful Peak Preparedness — Transform Panic into Purpose',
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
    title: 'Peaceful Peak Preparedness — Transform Panic into Purpose',
    description:
      'A holistic, systematic blueprint for women and families. Preparedness that feels like peace, not panic.',
    images: [{ url: '/images/hero-vista.png', width: 1200, height: 630, alt: 'A calm mountain ridge at dawn' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peaceful Peak Preparedness — Transform Panic into Purpose',
    description: 'A holistic, systematic blueprint for women and families.',
    images: ['/images/hero-vista.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0c181d',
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
        className={`${fraunces.variable} ${manrope.variable} bg-background font-sans text-foreground antialiased`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

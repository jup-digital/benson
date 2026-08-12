import React from "react"
import type { Metadata } from 'next'
import { IBM_Plex_Sans, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const _ibmPlexSans = IBM_Plex_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-plex" });

export const metadata: Metadata = {
  title: 'Benson — Ernährung & Heilpraktik für Hunde',
  description: 'Individuelle Ernährung und natürliche Heilpraktik für Hunde — ganzheitlich, undogmatisch und alltagstauglich.',
  keywords: ['Ernährungsberatung Hunde', 'Heilpraktik Hunde', 'Hundegesundheit', 'Benson'],
  authors: [{ name: 'Benson' }],
  openGraph: {
    title: 'Benson — Ernährung & Heilpraktik für Hunde',
    description: 'Individuelle Ernährung und natürliche Heilpraktik für Hunde.',
    type: 'website',
    url: 'https://agentic.ai',
    siteName: 'Agentic',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Benson — Ernährung & Heilpraktik für Hunde',
    description: 'Individuelle Ernährung und natürliche Heilpraktik für Hunde.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="bg-background">
      <body className={`${_spaceGrotesk.variable} ${_ibmPlexSans.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans"
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  title: 'Felix Decker Studio | Digitale Lösungen für Gastronomen',
  description: 'Ich helfe Gastronomen zu einer starken digitalen Präsenz – persönlich, schnell und zu fairen Preisen. Website Erstellung, Google Profil Optimierung und mehr.',
  keywords: ['Website Erstellung', 'Restaurant Website', 'Google Profil', 'Gastro Marketing', 'Digitale Speisekarte'],
  authors: [{ name: 'Felix Decker' }],
  openGraph: {
    title: 'Felix Decker Studio | Digitale Lösungen für Gastronomen',
    description: 'Ich helfe Gastronomen zu einer starken digitalen Präsenz – persönlich, schnell und zu fairen Preisen.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

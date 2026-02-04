import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Nibble Tech | Professional Software Development & IT Solutions',
  description: 'Nibble Tech is your trusted technology partner for custom software development, SaaS solutions, cloud hosting, and enterprise IT consulting. Transform your business with scalable digital solutions.',
  keywords: ['software development', 'SaaS', 'cloud hosting', 'IT consulting', 'web development', 'mobile apps', 'API development'],
  authors: [{ name: 'Nibble Tech' }],
  creator: 'Nibble Tech',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Nibble Tech',
    title: 'Nibble Tech | Professional Software Development & IT Solutions',
    description: 'Transform your business with scalable digital solutions. Custom software, SaaS platforms, and enterprise IT services.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nibble Tech | Professional Software Development',
    description: 'Transform your business with scalable digital solutions.',
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#0e4166',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

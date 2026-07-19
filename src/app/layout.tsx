import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import '@/styles/globals.css'

const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'JFXM Exports',
    template: '%s | JFXM Exports',
  },
  description: 'Commercial vehicles sourced for businesses worldwide.',
}

type RootLayoutProps = Readonly<{
  children: ReactNode
}>

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en-GB">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="focus:bg-surface sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2"
        >
          Skip to main content
        </a>
        <header className="border-b">
          <div className="mx-auto max-w-3xl px-4 py-4">
            <Link href="/" className="font-semibold">
              JFXM Exports
            </Link>
          </div>
        </header>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <footer className="border-t">
          <div className="text-muted mx-auto max-w-3xl px-4 py-4 text-sm">
            © {new Date().getFullYear()} JFXM Exports. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}

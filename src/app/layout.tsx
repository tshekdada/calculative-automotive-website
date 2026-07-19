import type { Metadata } from 'next'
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
      <body>{children}</body>
    </html>
  )
}

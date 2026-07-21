import type { ReactNode } from 'react'

import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { StickyWhatsApp } from '@/components/layout/sticky-whatsapp'
import { getSiteSettings } from '@/server/settings'

type SiteLayoutProps = Readonly<{
  children: ReactNode
}>

export default async function SiteLayout({ children }: SiteLayoutProps) {
  const settings = await getSiteSettings()

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="focus:bg-surface sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <SiteHeader settings={settings} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <StickyWhatsApp />
      <SiteFooter settings={settings} />
    </div>
  )
}

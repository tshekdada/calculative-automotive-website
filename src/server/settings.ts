import 'server-only'

import { createSanitySettingsReader } from '@/features/settings/adapters/sanity/repository'
import type { SiteSettings } from '@/features/settings/domain/site-settings'
import { contentCacheTag } from '@/lib/sanity/cache-tags'

import { createSanityServerClient } from './sanity'

let reader: ReturnType<typeof createSanitySettingsReader> | undefined

export function getSiteSettings(): Promise<SiteSettings | null> {
  if (!reader) {
    const client = createSanityServerClient()

    reader = createSanitySettingsReader((query, params) =>
      client.fetch(query, params ?? {}, {
        next: { tags: [contentCacheTag] },
      }),
    )
  }

  return reader.getSiteSettings()
}

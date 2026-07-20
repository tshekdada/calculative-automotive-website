import 'server-only'

import { createSanityContentRepository } from '@/features/content/adapters/sanity/repository'
import type { ContentRepository } from '@/features/content/domain/repository'
import { contentCacheTag } from '@/lib/sanity/cache-tags'

import { createSanityServerClient } from './sanity'

let repository: ContentRepository | undefined

export function getContentRepository(): ContentRepository {
  if (!repository) {
    const client = createSanityServerClient()

    repository = createSanityContentRepository((query, params) =>
      client.fetch(query, params ?? {}, {
        next: { tags: [contentCacheTag] },
      }),
    )
  }

  return repository
}

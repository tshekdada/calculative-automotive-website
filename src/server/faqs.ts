import 'server-only'

import { createSanityFaqsRepository } from '@/features/faqs/adapters/sanity/repository'
import type { FaqsRepository } from '@/features/faqs/domain/repository'
import { contentCacheTag } from '@/lib/sanity/cache-tags'

import { createSanityServerClient } from './sanity'

let repository: FaqsRepository | undefined

export function getFaqsRepository(): FaqsRepository {
  if (!repository) {
    const client = createSanityServerClient()

    repository = createSanityFaqsRepository((query, params) =>
      client.fetch(query, params ?? {}, {
        next: { tags: [contentCacheTag] },
      }),
    )
  }

  return repository
}

import 'server-only'

import { createSanityInventoryRepository } from '@/features/inventory/adapters/sanity/repository'
import type { InventoryRepository } from '@/features/inventory/domain/repository'
import { vehicleCacheTag } from '@/lib/sanity/cache-tags'

import { createSanityServerClient } from './sanity'

let repository: InventoryRepository | undefined

export function getInventoryRepository(): InventoryRepository {
  if (!repository) {
    const client = createSanityServerClient()

    repository = createSanityInventoryRepository((query, params) => {
      if (process.env.NODE_ENV === 'development') {
        return client.fetch(query, params ?? {}, { cache: 'no-store' })
      }

      return client.fetch(query, params ?? {}, {
        next: { tags: [vehicleCacheTag] },
      })
    })
  }

  return repository
}

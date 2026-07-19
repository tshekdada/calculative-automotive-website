import 'server-only'

import { createSanityInventoryRepository } from '@/features/inventory/adapters/sanity/repository'
import type { InventoryRepository } from '@/features/inventory/domain/repository'
import { vehicleCacheTag } from '@/lib/sanity/cache-tags'

import { createSanityServerClient } from './sanity'

let repository: InventoryRepository | undefined

export function getInventoryRepository(): InventoryRepository {
  if (!repository) {
    const client = createSanityServerClient()

    repository = createSanityInventoryRepository((query, params) =>
      client.fetch(query, params ?? {}, {
        next: { tags: [vehicleCacheTag] },
      }),
    )
  }

  return repository
}

import 'server-only'

import { createClient } from 'next-sanity'

import { createSanityInventoryRepository } from '@/features/inventory/adapters/sanity/repository'
import type { InventoryRepository } from '@/features/inventory/domain/repository'
import { getClientEnvironment } from '@/lib/env/client'

export const sanityApiVersion = '2026-07-01'

let repository: InventoryRepository | undefined

export function getInventoryRepository(): InventoryRepository {
  if (!repository) {
    const environment = getClientEnvironment()
    const client = createClient({
      projectId: environment.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: environment.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: sanityApiVersion,
      useCdn: true,
      perspective: 'published',
    })

    repository = createSanityInventoryRepository((query, params) =>
      client.fetch(query, params ?? {}),
    )
  }

  return repository
}

import 'server-only'

import { createClient, type SanityClient } from 'next-sanity'

import { getClientEnvironment } from '@/lib/env/client'
import { getServerEnvironment } from '@/lib/env/server'

type ClientOptions = Readonly<{
  /**
   * When true, the client reads draft documents using the server-side read
   * token. Only ever use from preview flows guarded by Next.js draft mode —
   * drafts must never reach public pages.
   */
  draftMode?: boolean
}>

export function createSanityServerClient({
  draftMode = false,
}: ClientOptions = {}): SanityClient {
  const clientEnvironment = getClientEnvironment()

  if (draftMode) {
    const token = getServerEnvironment().SANITY_API_READ_TOKEN

    if (!token) {
      throw new Error(
        'Draft preview requires SANITY_API_READ_TOKEN to be configured.',
      )
    }

    return createClient({
      projectId: clientEnvironment.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: clientEnvironment.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: clientEnvironment.NEXT_PUBLIC_SANITY_API_VERSION,
      useCdn: false,
      perspective: 'drafts',
      token,
    })
  }

  // The production dataset is private, so published reads also authenticate
  // when a read token is configured. The token stays server-side only.
  return createClient({
    projectId: clientEnvironment.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: clientEnvironment.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: clientEnvironment.NEXT_PUBLIC_SANITY_API_VERSION,
    useCdn: true,
    perspective: 'published',
    token: getServerEnvironment().SANITY_API_READ_TOKEN,
  })
}

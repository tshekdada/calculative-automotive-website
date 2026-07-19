import createImageUrlBuilder, {
  type SanityImageSource,
} from '@sanity/image-url'

import { getClientEnvironment } from '@/lib/env/client'

type ImageUrlConfig = Readonly<{
  projectId: string
  dataset: string
}>

function defaultConfig(): ImageUrlConfig {
  const environment = getClientEnvironment()

  return {
    projectId: environment.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: environment.NEXT_PUBLIC_SANITY_DATASET,
  }
}

export function imageUrlFor(
  source: SanityImageSource,
  config: ImageUrlConfig = defaultConfig(),
) {
  return createImageUrlBuilder(config).image(source).auto('format')
}

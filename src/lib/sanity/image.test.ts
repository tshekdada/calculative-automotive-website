import { describe, expect, it } from 'vitest'

import { imageUrlFor } from './image'

const config = { projectId: 'testproj', dataset: 'production' }

describe('imageUrlFor', () => {
  it('builds a CDN URL for an image reference', () => {
    const url = imageUrlFor(
      { asset: { _ref: 'image-abc123def-2000x1500-jpg' } },
      config,
    )
      .width(800)
      .url()

    expect(url).toContain('https://cdn.sanity.io/images/testproj/production/')
    expect(url).toContain('abc123def-2000x1500.jpg')
    expect(url).toContain('w=800')
  })

  it('always requests auto format', () => {
    const url = imageUrlFor(
      { asset: { _ref: 'image-abc123def-2000x1500-jpg' } },
      config,
    ).url()

    expect(url).toContain('auto=format')
  })
})

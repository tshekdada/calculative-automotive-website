import { describe, expect, it } from 'vitest'

import { createSanityContentRepository } from './repository'

describe('createSanityContentRepository', () => {
  it('returns a page parsed into a domain model', async () => {
    const repository = createSanityContentRepository(async () => ({
      title: 'About Us',
      slug: 'about-us',
      body: [],
    }))

    const page = await repository.getPageBySlug('about-us')

    expect(page?.title).toBe('About Us')
  })

  it('returns null when no page matches the slug', async () => {
    const repository = createSanityContentRepository(async () => null)

    expect(await repository.getPageBySlug('missing')).toBeNull()
  })
})

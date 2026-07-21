import { describe, expect, it } from 'vitest'

import {
  contentCacheTag,
  resolveCacheTags,
  vehicleCacheTag,
} from './cache-tags'

describe('resolveCacheTags', () => {
  it.each([
    'vehicle',
    'make',
    'bodyType',
    'vehicleCategory',
    'commercialVehicleType',
  ])('maps %s changes to the vehicle tag', (type) => {
    expect(resolveCacheTags(type)).toEqual([vehicleCacheTag])
  })

  it.each(['faq', 'faqCategory', 'page', 'siteSettings', 'testimonial'])(
    'maps %s changes to the content tag',
    (type) => {
      expect(resolveCacheTags(type)).toEqual([contentCacheTag])
    },
  )

  it('returns null for a type that is not allow-listed', () => {
    expect(resolveCacheTags('systemDocument')).toBeNull()
  })

  it('returns null for a missing type', () => {
    expect(resolveCacheTags(undefined)).toBeNull()
  })
})

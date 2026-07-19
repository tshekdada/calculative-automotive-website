import { describe, expect, it } from 'vitest'

import { getClientEnvironment } from './client'

const validEnvironment = {
  NEXT_PUBLIC_APP_URL: 'https://example.com',
  NEXT_PUBLIC_SANITY_PROJECT_ID: 'uuc9kdml',
  NEXT_PUBLIC_SANITY_DATASET: 'production',
}

describe('getClientEnvironment', () => {
  it('accepts a valid environment and defaults the API version', () => {
    expect(getClientEnvironment(validEnvironment)).toEqual({
      ...validEnvironment,
      NEXT_PUBLIC_SANITY_API_VERSION: '2026-07-01',
    })
  })

  it('rejects an invalid application URL', () => {
    expect(() =>
      getClientEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_APP_URL: 'not-a-url',
      }),
    ).toThrow()
  })

  it('rejects a missing Sanity project id', () => {
    expect(() =>
      getClientEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SANITY_PROJECT_ID: undefined,
      }),
    ).toThrow()
  })

  it('defaults the Sanity API version when unset', () => {
    expect(
      getClientEnvironment(validEnvironment).NEXT_PUBLIC_SANITY_API_VERSION,
    ).toBe('2026-07-01')
  })

  it('accepts an explicit Sanity API version', () => {
    expect(
      getClientEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SANITY_API_VERSION: '2025-02-19',
      }).NEXT_PUBLIC_SANITY_API_VERSION,
    ).toBe('2025-02-19')
  })

  it('rejects a malformed Sanity API version', () => {
    expect(() =>
      getClientEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SANITY_API_VERSION: 'latest-and-greatest',
      }),
    ).toThrow()
  })

  it('rejects a Sanity dataset with invalid characters', () => {
    expect(() =>
      getClientEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SANITY_DATASET: 'Not A Dataset!',
      }),
    ).toThrow()
  })
})

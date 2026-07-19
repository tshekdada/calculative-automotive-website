import { describe, expect, it } from 'vitest'

import { getClientEnvironment } from './client'

const validEnvironment = {
  NEXT_PUBLIC_APP_URL: 'https://example.com',
  NEXT_PUBLIC_SANITY_PROJECT_ID: 'uuc9kdml',
  NEXT_PUBLIC_SANITY_DATASET: 'production',
}

describe('getClientEnvironment', () => {
  it('accepts a valid environment', () => {
    expect(getClientEnvironment(validEnvironment)).toEqual(validEnvironment)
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

  it('rejects a Sanity dataset with invalid characters', () => {
    expect(() =>
      getClientEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SANITY_DATASET: 'Not A Dataset!',
      }),
    ).toThrow()
  })
})

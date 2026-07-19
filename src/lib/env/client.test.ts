import { describe, expect, it } from 'vitest'

import { getClientEnvironment } from './client'

describe('getClientEnvironment', () => {
  it('accepts a valid application URL', () => {
    expect(
      getClientEnvironment({
        NEXT_PUBLIC_APP_URL: 'https://example.com',
      }),
    ).toEqual({ NEXT_PUBLIC_APP_URL: 'https://example.com' })
  })

  it('rejects an invalid application URL', () => {
    expect(() =>
      getClientEnvironment({ NEXT_PUBLIC_APP_URL: 'not-a-url' }),
    ).toThrow()
  })
})

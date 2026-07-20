import { describe, expect, it } from 'vitest'

import { getServerEnvironment } from './server'

describe('getServerEnvironment', () => {
  it('accepts optional Sanity secrets when present', () => {
    const environment = getServerEnvironment({
      NODE_ENV: 'test',
      SANITY_API_READ_TOKEN: 'sk-read-token',
      SANITY_REVALIDATE_SECRET: 'hook-secret',
    })

    expect(environment.SANITY_API_READ_TOKEN).toBe('sk-read-token')
    expect(environment.SANITY_REVALIDATE_SECRET).toBe('hook-secret')
  })

  it('accepts an environment without optional secrets', () => {
    const environment = getServerEnvironment({ NODE_ENV: 'test' })

    expect(environment.SANITY_API_READ_TOKEN).toBeUndefined()
    expect(environment.SANITY_REVALIDATE_SECRET).toBeUndefined()
  })

  it('rejects an empty read token', () => {
    expect(() =>
      getServerEnvironment({ NODE_ENV: 'test', SANITY_API_READ_TOKEN: '' }),
    ).toThrow()
  })

  it('reads from process.env and caches the result when called with no argument', () => {
    const first = getServerEnvironment()
    const second = getServerEnvironment()

    expect(first.NODE_ENV).toBe('test')
    expect(second).toBe(first)
  })
})

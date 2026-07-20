import { describe, expect, it } from 'vitest'

import { parsePageDocument } from './map-page'

describe('parsePageDocument', () => {
  it('maps a page with a heading block and an image', () => {
    const page = parsePageDocument({
      title: 'About Us',
      slug: 'about-us',
      updatedAt: '2026-07-01T00:00:00Z',
      body: [
        {
          _type: 'block',
          style: 'h2',
          children: [{ _type: 'span', text: 'Our story' }],
        },
        {
          _type: 'image',
          url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
          alt: 'Our showroom',
        },
      ],
    })

    expect(page?.title).toBe('About Us')
    expect(page?.slug).toBe('about-us')
    expect(page?.updatedAt).toBe('2026-07-01T00:00:00Z')
    expect(page?.body).toHaveLength(2)
  })

  it('defaults body to an empty array when absent', () => {
    const page = parsePageDocument({
      title: 'Privacy Policy',
      slug: 'privacy-policy',
    })

    expect(page?.body).toEqual([])
    expect(page?.updatedAt).toBeUndefined()
  })

  it('returns null when the document is missing', () => {
    expect(parsePageDocument(null)).toBeNull()
    expect(parsePageDocument(undefined)).toBeNull()
  })

  it('parses an image with an empty alt text', () => {
    const page = parsePageDocument({
      title: 'About Us',
      slug: 'about-us',
      body: [
        {
          _type: 'image',
          url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
          alt: '',
        },
      ],
    })

    expect(page?.body[0]).toEqual({
      _type: 'image',
      url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
      alt: '',
    })
  })
})

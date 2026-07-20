import { describe, expect, it } from 'vitest'

import {
  portableTextBlocksOnlySchema,
  portableTextContentSchema,
} from './portable-text'

describe('portableTextContentSchema', () => {
  it('parses a heading block, a paragraph with marks, and an image', () => {
    const result = portableTextContentSchema.parse([
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'Our story' }],
      },
      {
        _type: 'block',
        children: [
          { _type: 'span', text: 'quality', marks: ['strong'] },
          { _type: 'span', text: ' and care' },
        ],
      },
      {
        _type: 'image',
        url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
        alt: 'Our showroom',
      },
    ])

    expect(result).toHaveLength(3)
    expect(result[2]).toEqual({
      _type: 'image',
      url: 'https://cdn.sanity.io/images/x/y/showroom.jpg',
      alt: 'Our showroom',
    })
  })

  it('parses a link markDef alongside its span', () => {
    const result = portableTextContentSchema.parse([
      {
        _type: 'block',
        markDefs: [{ _key: 'a1', _type: 'link', href: '/contact-us' }],
        children: [{ _type: 'span', text: 'contact us', marks: ['a1'] }],
      },
    ])

    expect(result[0]).toMatchObject({
      markDefs: [{ _key: 'a1', _type: 'link', href: '/contact-us' }],
    })
  })

  it('defaults to an empty array for null or undefined', () => {
    expect(portableTextContentSchema.parse(null)).toEqual([])
    expect(portableTextContentSchema.parse(undefined)).toEqual([])
  })

  it('rejects an image block missing a URL', () => {
    expect(() =>
      portableTextContentSchema.parse([{ _type: 'image', alt: 'No URL' }]),
    ).toThrow()
  })
})

describe('portableTextBlocksOnlySchema', () => {
  it('parses blocks and rejects image nodes', () => {
    const result = portableTextBlocksOnlySchema.parse([
      { _type: 'block', children: [{ _type: 'span', text: 'Plain text.' }] },
    ])

    expect(result).toHaveLength(1)
    expect(() =>
      portableTextBlocksOnlySchema.parse([
        { _type: 'image', url: 'https://cdn.sanity.io/images/x/y/z.jpg' },
      ]),
    ).toThrow()
  })

  it('defaults to an empty array for null or undefined', () => {
    expect(portableTextBlocksOnlySchema.parse(null)).toEqual([])
    expect(portableTextBlocksOnlySchema.parse(undefined)).toEqual([])
  })
})

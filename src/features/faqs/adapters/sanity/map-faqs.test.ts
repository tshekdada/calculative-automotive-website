import { describe, expect, it } from 'vitest'

import { parseFaqCategories } from './map-faqs'

describe('parseFaqCategories', () => {
  it('maps categories with their nested FAQs', () => {
    const categories = parseFaqCategories([
      {
        title: 'Shipping & Delivery',
        faqs: [
          {
            question: 'Do you ship to Botswana?',
            answer: [
              { _type: 'block', children: [{ _type: 'span', text: 'Yes.' }] },
            ],
            anchor: 'shipping-botswana',
          },
        ],
      },
    ])

    expect(categories).toHaveLength(1)
    expect(categories[0]?.title).toBe('Shipping & Delivery')
    expect(categories[0]?.faqs[0]?.question).toBe('Do you ship to Botswana?')
    expect(categories[0]?.faqs[0]?.anchor).toBe('shipping-botswana')
  })

  it('defaults a category with no FAQs to an empty list', () => {
    const categories = parseFaqCategories([{ title: 'Empty category' }])

    expect(categories[0]?.faqs).toEqual([])
  })

  it('returns an empty array when the query result is not an array', () => {
    expect(parseFaqCategories(null)).toEqual([])
    expect(parseFaqCategories(undefined)).toEqual([])
  })

  it('tolerates a FAQ with no anchor set (GROQ returns null, not undefined)', () => {
    const categories = parseFaqCategories([
      {
        title: 'General',
        faqs: [
          {
            question: 'What payment methods do you accept?',
            answer: [
              {
                _type: 'block',
                children: [{ _type: 'span', text: 'Bank transfer or card.' }],
              },
            ],
            anchor: null,
          },
        ],
      },
    ])

    expect(categories[0]?.faqs[0]?.anchor).toBeUndefined()
  })
})

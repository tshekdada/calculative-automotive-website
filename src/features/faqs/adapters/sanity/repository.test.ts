import { describe, expect, it } from 'vitest'

import { createSanityFaqsRepository, faqCategoriesQuery } from './repository'

describe('createSanityFaqsRepository', () => {
  it('lists FAQ categories parsed into domain models', async () => {
    const repository = createSanityFaqsRepository(async () => [
      {
        title: 'Pricing, VAT & Payment',
        faqs: [
          {
            question: 'Is VAT included?',
            answer: [
              {
                _type: 'block',
                children: [{ _type: 'span', text: 'Depends on destination.' }],
              },
            ],
          },
        ],
      },
    ])

    const categories = await repository.listFaqCategories()

    expect(categories).toHaveLength(1)
    expect(categories[0]?.faqs).toHaveLength(1)
  })

  it('returns an empty array when nothing is published', async () => {
    const repository = createSanityFaqsRepository(async () => null)

    expect(await repository.listFaqCategories()).toEqual([])
  })

  it('excludes FAQs that have been manually unpublished', () => {
    expect(faqCategoriesQuery).toContain('published != false')
  })
})

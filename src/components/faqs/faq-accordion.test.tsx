import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { FaqCategory } from '@/features/faqs/domain/faq'

import { FaqAccordion } from './faq-accordion'

const categories: readonly FaqCategory[] = [
  {
    title: 'Shipping & Delivery',
    faqs: [
      {
        question: 'Do you ship to Botswana?',
        answer: [
          {
            _type: 'block',
            children: [{ _type: 'span', text: 'Yes, by RoRo or container.' }],
          },
        ],
        anchor: 'shipping-botswana',
      },
      {
        question: 'How long does shipping take?',
        answer: [
          {
            _type: 'block',
            children: [{ _type: 'span', text: '6 to 10 weeks typically.' }],
          },
        ],
      },
    ],
  },
]

describe('FaqAccordion', () => {
  it('renders each category heading and question', () => {
    render(<FaqAccordion categories={categories} />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Shipping & Delivery' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Do you ship to Botswana?' }),
    ).toBeInTheDocument()
  })

  it('collapses answers by default', () => {
    render(<FaqAccordion categories={categories} />)

    expect(
      screen.getByRole('button', { name: 'Do you ship to Botswana?' }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByText('Yes, by RoRo or container.'),
    ).not.toBeInTheDocument()
  })

  it('opens one answer without closing another', () => {
    render(<FaqAccordion categories={categories} />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Do you ship to Botswana?' }),
    )
    fireEvent.click(
      screen.getByRole('button', { name: 'How long does shipping take?' }),
    )

    expect(screen.getByText('Yes, by RoRo or container.')).toBeInTheDocument()
    expect(screen.getByText('6 to 10 weeks typically.')).toBeInTheDocument()
  })

  it('sets the anchor id from the FAQ slug', () => {
    render(<FaqAccordion categories={categories} />)

    expect(document.getElementById('shipping-botswana')).toBeInTheDocument()
  })
})

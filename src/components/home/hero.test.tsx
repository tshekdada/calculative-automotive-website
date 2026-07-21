import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Hero } from './hero'

describe('Hero', () => {
  it('renders the heading and catalogue CTA', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Find Your Next Car or Truck with Confidence',
      }),
    ).toBeInTheDocument()

    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveAccessibleName('View Vehicles')
    expect(screen.queryByRole('link', { name: 'Contact Us' })).toBeNull()
    expect(
      screen.queryByRole('link', { name: 'WhatsApp +44 7869 701476' }),
    ).toBeNull()
    expect(screen.queryByRole('link', { name: 'Featured Vehicles' })).toBeNull()
  })

  it('routes "View Vehicles" to the catalogue as the dominant, primary CTA', () => {
    render(<Hero />)

    const primary = screen.getByRole('link', { name: 'View Vehicles' })
    expect(primary).toHaveAttribute('href', '/vehicles-for-sale')
    expect(primary.className).toContain('bg-navy-700')
  })
})

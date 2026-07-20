import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Hero } from './hero'

describe('Hero', () => {
  it('renders the heading and both CTAs in primary/secondary order', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Calculative Automotive' }),
    ).toBeInTheDocument()

    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveAccessibleName('View Vehicles')
    expect(links[1]).toHaveAccessibleName('Featured Vehicles')
  })

  it('routes "View Vehicles" to the catalogue as the dominant, primary CTA', () => {
    render(<Hero />)

    const primary = screen.getByRole('link', { name: 'View Vehicles' })
    expect(primary).toHaveAttribute('href', '/vehicles-for-sale')
    expect(primary.className).toContain('bg-navy-700')
  })

  it('links "Featured Vehicles" to the on-page featured section as the secondary CTA', () => {
    render(<Hero />)

    const secondary = screen.getByRole('link', { name: 'Featured Vehicles' })
    expect(secondary).toHaveAttribute('href', '#featured-vehicles')
    expect(secondary.className).not.toContain('bg-navy-700')
  })
})

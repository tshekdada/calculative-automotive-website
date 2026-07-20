import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Button, ButtonLink } from './button'

describe('Button', () => {
  it('disables itself and announces loading state', () => {
    render(<Button loading>Send enquiry</Button>)

    const button = screen.getByRole('button', { name: 'Sending…' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
  })

  it('renders its children and stays enabled when not loading', () => {
    render(<Button>Send enquiry</Button>)

    const button = screen.getByRole('button', { name: 'Send enquiry' })
    expect(button).not.toBeDisabled()
    expect(button).not.toHaveAttribute('aria-busy')
  })
})

describe('ButtonLink', () => {
  it('renders an internal navigation link by default', () => {
    render(<ButtonLink href="/vehicles-for-sale">View vehicles</ButtonLink>)

    const link = screen.getByRole('link', { name: 'View vehicles' })
    expect(link).toHaveAttribute('href', '/vehicles-for-sale')
  })

  it('renders a plain anchor with an accessible label for external links', () => {
    render(
      <ButtonLink
        href="tel:+441530589033"
        external
        ariaLabel="Call +44 1530 589033"
      >
        Call us
      </ButtonLink>,
    )

    const link = screen.getByRole('link', { name: 'Call +44 1530 589033' })
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', 'tel:+441530589033')
  })

  it('calls onClick for an internal link, e.g. to close a menu on navigate', () => {
    const onClick = vi.fn()
    render(
      <ButtonLink href="/vehicles-for-sale" onClick={onClick}>
        View vehicles
      </ButtonLink>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'View vehicles' }))

    expect(onClick).toHaveBeenCalledOnce()
  })
})

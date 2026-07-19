import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CheckboxField, TextField } from './field'

describe('form fields', () => {
  it('connects a visible label, hint and required state', () => {
    render(
      <TextField
        id="email"
        label="Email"
        type="email"
        required
        hint="We will only use this to reply."
      />,
    )

    const input = screen.getByRole('textbox', { name: /email/i })
    expect(input).toBeRequired()
    expect(input).toHaveAccessibleDescription('We will only use this to reply.')
  })

  it('exposes errors to assistive technology', () => {
    render(
      <CheckboxField
        id="consent"
        label="I agree to the privacy policy"
        error="Consent is required"
      />,
    )

    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription(
      'Consent is required',
    )
  })
})

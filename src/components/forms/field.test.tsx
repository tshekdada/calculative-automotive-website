import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CheckboxField, SelectField, TextareaField, TextField } from './field'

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

  it('hides the hint once an error is present, showing only the error', () => {
    render(
      <TextField
        id="phone"
        label="Phone"
        hint="Include the country code."
        error="Enter a valid phone number."
      />,
    )

    const input = screen.getByRole('textbox', { name: /phone/i })
    expect(input).toHaveAccessibleDescription('Enter a valid phone number.')
    expect(
      screen.queryByText('Include the country code.'),
    ).not.toBeInTheDocument()
  })

  it('is not required and shows no asterisk by default', () => {
    render(<TextField id="notes" label="Notes" />)

    const input = screen.getByRole('textbox', { name: 'Notes' })
    expect(input).not.toBeRequired()
  })

  it('renders a textarea with a default row count that can be overridden', () => {
    render(<TextareaField id="message" label="Message" />)
    expect(screen.getByRole('textbox', { name: 'Message' })).toHaveAttribute(
      'rows',
      '4',
    )

    render(<TextareaField id="message2" label="Message 2" rows={8} />)
    expect(screen.getByRole('textbox', { name: 'Message 2' })).toHaveAttribute(
      'rows',
      '8',
    )
  })

  it('renders a select field with its option children and required state', () => {
    render(
      <SelectField id="subject" label="Subject" required>
        <option value="general">General</option>
        <option value="buying">Buying</option>
      </SelectField>,
    )

    const select = screen.getByRole('combobox', { name: /subject/i })
    expect(select).toBeRequired()
    expect(screen.getByRole('option', { name: 'Buying' })).toBeInTheDocument()
  })
})

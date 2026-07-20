import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { PriceDisplay } from './price-display'

describe('PriceDisplay', () => {
  it('shows POA when price on application, ignoring any stray amount', () => {
    render(
      <PriceDisplay
        price={{ priceOnApplication: true, amountGbp: 5000, qualifier: 'none' }}
      />,
    )

    expect(screen.getByText('POA')).toBeInTheDocument()
    expect(screen.getByText('Contact us for the price')).toBeInTheDocument()
  })

  it('shows POA when no amount is present even if not flagged', () => {
    render(
      <PriceDisplay price={{ priceOnApplication: false, qualifier: 'none' }} />,
    )

    expect(screen.getByText('POA')).toBeInTheDocument()
  })

  it('formats a GBP amount with no qualifier line when qualifier is none', () => {
    render(
      <PriceDisplay
        price={{
          priceOnApplication: false,
          amountGbp: 24500,
          qualifier: 'none',
        }}
      />,
    )

    expect(screen.getByText('£24,500')).toBeInTheDocument()
    expect(screen.queryByText('Export VAT-free')).not.toBeInTheDocument()
    expect(screen.queryByText('+ VAT in UK')).not.toBeInTheDocument()
  })

  it('shows the export VAT-free qualifier line', () => {
    render(
      <PriceDisplay
        price={{
          priceOnApplication: false,
          amountGbp: 24500,
          qualifier: 'exportVatFree',
        }}
      />,
    )

    expect(screen.getByText('Export VAT-free')).toBeInTheDocument()
  })

  it('uses larger text for the detail-page size variant', () => {
    render(
      <PriceDisplay
        price={{
          priceOnApplication: false,
          amountGbp: 9995,
          qualifier: 'none',
        }}
        size="large"
      />,
    )

    expect(screen.getByText('£9,995')).toHaveClass('text-3xl')
  })
})

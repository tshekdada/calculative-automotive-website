import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { Vehicle } from '@/features/inventory/domain/vehicle'

import { VehicleCard } from './vehicle-card'

const vehicle: Vehicle = {
  id: 'truck-1',
  title: '2016 Scania P410 Tipper',
  slug: 'scania-p410-tipper-2458',
  stockNumber: '2458',
  status: 'reserved',
  make: 'Scania',
  model: 'P410',
  bodyType: 'Tipper',
  year: 2016,
  axleConfig: '8x4',
  transmission: 'automatic',
  price: {
    priceOnApplication: false,
    amountGbp: 17_950,
    qualifier: 'plusVat',
  },
  features: [],
  images: [],
  featured: false,
}

describe('VehicleCard', () => {
  it('renders one linked card with status, price and stock number', () => {
    render(<VehicleCard vehicle={vehicle} />)

    expect(
      screen.getByRole('link', { name: /2016 Scania P410 Tipper/i }),
    ).toHaveAttribute('href', '/used-trucks-for-sale/scania-p410-tipper-2458')
    expect(screen.getByText('Reserved')).toBeInTheDocument()
    expect(screen.getByText('£17,950')).toBeInTheDocument()
    expect(screen.getByText('Stock #2458')).toBeInTheDocument()
    expect(screen.getByText('Image coming soon')).toBeInTheDocument()
  })
})

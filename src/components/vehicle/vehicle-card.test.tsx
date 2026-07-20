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
    ).toHaveAttribute('href', '/vehicles-for-sale/scania-p410-tipper-2458')
    expect(screen.getByText('Reserved')).toBeInTheDocument()
    expect(screen.getByText('£17,950')).toBeInTheDocument()
    expect(screen.getByText('Stock #2458')).toBeInTheDocument()
    expect(screen.getByText('Image coming soon')).toBeInTheDocument()
  })

  it('omits the status badge for available vehicles', () => {
    render(<VehicleCard vehicle={{ ...vehicle, status: 'available' }} />)

    expect(screen.queryByText('Available')).not.toBeInTheDocument()
    expect(screen.queryByText('Reserved')).not.toBeInTheDocument()
  })

  it('shows a "New in" badge for a vehicle published within the last 14 days', () => {
    const recentlyPublished = new Date()
    recentlyPublished.setDate(recentlyPublished.getDate() - 2)

    render(
      <VehicleCard
        vehicle={{
          ...vehicle,
          publishedAt: recentlyPublished.toISOString(),
        }}
      />,
    )

    expect(screen.getByText('New in')).toBeInTheDocument()
  })

  it('does not show a "New in" badge for an older publish date', () => {
    render(
      <VehicleCard
        vehicle={{ ...vehicle, publishedAt: '2020-01-01T00:00:00Z' }}
      />,
    )

    expect(screen.queryByText('New in')).not.toBeInTheDocument()
  })

  it('renders the primary image when one is present', () => {
    render(
      <VehicleCard
        vehicle={{
          ...vehicle,
          images: [{ url: 'https://cdn.sanity.io/images/x/y/z.jpg', alt: '' }],
        }}
      />,
    )

    expect(screen.queryByText('Image coming soon')).not.toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: '2016 Scania P410 Tipper' }),
    ).toBeInTheDocument()
  })

  it('omits the spec chips row when no specs are known', () => {
    render(
      <VehicleCard
        vehicle={{
          ...vehicle,
          year: undefined,
          plateCode: undefined,
          transmission: undefined,
          mileageKm: undefined,
          colour: undefined,
        }}
      />,
    )

    expect(
      screen.queryByRole('list', { name: 'Key specifications' }),
    ).not.toBeInTheDocument()
  })
})

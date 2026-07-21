import { describe, expect, it } from 'vitest'

import { parseVehicleDocument } from './map-vehicle'

const validDocument = {
  _id: 'vehicle-1',
  title: 'Scania P410 8x4 Tipper',
  slug: 'scania-p410-8x4-tipper-2458',
  stockNumber: '2458',
  status: 'available',
  make: 'Scania',
  model: 'P410',
  bodyType: 'Tipper',
  year: 2016,
  plateCode: '66 Reg',
  axleConfig: '8x4',
  transmission: 'automatic',
  mileageKm: 412000,
  colour: 'White',
  registration: 'AB16 CDE',
  price: 24500,
  priceOnApplication: false,
  priceQualifier: 'exportVatFree',
  features: ['Steel body', 'Easy sheet'],
  images: [
    { url: 'https://cdn.sanity.io/images/x/y/z.jpg', alt: 'Front view' },
  ],
  featured: true,
  publishedAt: '2026-07-01T09:00:00Z',
}

describe('parseVehicleDocument', () => {
  it('maps a valid CMS document to a domain vehicle', () => {
    const vehicle = parseVehicleDocument(validDocument)

    expect(vehicle).toMatchObject({
      id: 'vehicle-1',
      title: 'Scania P410 8x4 Tipper',
      slug: 'scania-p410-8x4-tipper-2458',
      stockNumber: '2458',
      status: 'available',
      make: 'Scania',
      bodyType: 'Tipper',
      year: 2016,
      featured: true,
    })
    expect(vehicle.price).toEqual({
      priceOnApplication: false,
      amountGbp: 24500,
      qualifier: 'exportVatFree',
    })
    expect(vehicle.images).toHaveLength(1)
  })

  it('defaults optional collections and flags', () => {
    const { features, featured, priceOnApplication, priceQualifier, ...rest } =
      validDocument
    void features
    void featured
    void priceOnApplication
    void priceQualifier

    const vehicle = parseVehicleDocument(rest)

    expect(vehicle.features).toEqual([])
    expect(vehicle.featured).toBe(false)
    expect(vehicle.price.qualifier).toBe('none')
  })

  it('rejects a document without a stock number', () => {
    const { stockNumber, ...rest } = validDocument
    void stockNumber

    expect(() => parseVehicleDocument(rest)).toThrow()
  })

  it('rejects an unknown status', () => {
    expect(() =>
      parseVehicleDocument({ ...validDocument, status: 'withdrawn' }),
    ).toThrow()
  })

  it.each(['comingSoon', 'archived'])('accepts the %s status', (status) => {
    expect(parseVehicleDocument({ ...validDocument, status }).status).toBe(
      status,
    )
  })

  it('maps extended specification and service fields', () => {
    const vehicle = parseVehicleDocument({
      ...validDocument,
      fuelType: 'plugInHybrid',
      engineSize: '12.7L',
      powerHp: 410,
      condition: 'veryGood',
      emissionsClass: 'Euro 6',
      cabType: 'Sleeper cab',
      wheelbaseMm: 3900,
      grossVehicleWeightTonnes: 32,
      shortDescription: 'Clean 8x4 tipper, ready for export.',
      videoUrl: 'https://www.youtube.com/watch?v=abc123',
      exportAvailable: true,
      ukDeliveryAvailable: false,
      shippingQuoteAvailable: true,
      currency: 'GBP',
    })

    expect(vehicle).toMatchObject({
      fuelType: 'plugInHybrid',
      powerHp: 410,
      condition: 'veryGood',
      emissionsClass: 'Euro 6',
      wheelbaseMm: 3900,
      grossVehicleWeightTonnes: 32,
      shortDescription: 'Clean 8x4 tipper, ready for export.',
      exportAvailable: true,
      ukDeliveryAvailable: false,
    })
  })

  it('accepts richer classification values from the updated Sanity schema', () => {
    const vehicle = parseVehicleDocument({
      ...validDocument,
      bodyType: 'SUV',
      transmission: 'cvt',
      fuelType: 'other',
      condition: 'requiresAttention',
    })

    expect(vehicle).toMatchObject({
      bodyType: 'SUV',
      transmission: 'cvt',
      fuelType: 'other',
      condition: 'requiresAttention',
    })
  })

  it('rejects a non-GBP currency until multi-currency is approved', () => {
    expect(() =>
      parseVehicleDocument({ ...validDocument, currency: 'USD' }),
    ).toThrow()
  })

  it('accepts a legacy vehicle without images for the public fallback', () => {
    expect(
      parseVehicleDocument({ ...validDocument, images: [] }).images,
    ).toEqual([])
  })

  it('provides a project-owned image for a known development fixture', () => {
    const vehicle = parseVehicleDocument({
      ...validDocument,
      stockNumber: '3001',
      images: [],
    })

    expect(vehicle.images).toEqual([
      expect.objectContaining({
        url: '/images/vehicles/3001-volvo-fh-500.jpg',
      }),
    ])
  })

  it('limits legacy CMS image arrays to seven items', () => {
    const images = Array.from({ length: 8 }, (_, index) => ({
      url: `https://cdn.sanity.io/images/x/y/${index}.jpg`,
      alt: `Vehicle view ${index + 1}`,
    }))

    expect(
      parseVehicleDocument({ ...validDocument, images }).images,
    ).toHaveLength(7)
  })

  it('rejects a negative mileage', () => {
    expect(() =>
      parseVehicleDocument({ ...validDocument, mileageKm: -1 }),
    ).toThrow()
  })

  it('accepts a sold vehicle with a soldAt date', () => {
    const vehicle = parseVehicleDocument({
      ...validDocument,
      status: 'sold',
      soldAt: '2026-06-20',
    })

    expect(vehicle.status).toBe('sold')
    expect(vehicle.soldAt).toBe('2026-06-20')
  })

  it('treats Sanity nulls on optional fields as absent rather than rejecting them', () => {
    const vehicle = parseVehicleDocument({
      ...validDocument,
      plateCode: null,
      colour: null,
    })

    expect(vehicle.plateCode).toBeUndefined()
    expect(vehicle.colour).toBeUndefined()
  })
})

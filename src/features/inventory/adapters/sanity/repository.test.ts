import { describe, expect, it } from 'vitest'

import { createSanityInventoryRepository } from './repository'

const vehicleDocument = {
  _id: 'vehicle-1',
  title: 'Scania P410 8x4 Tipper',
  slug: 'scania-p410-8x4-tipper-2458',
  stockNumber: '2458',
  status: 'available',
  make: 'Scania',
  model: 'P410',
  bodyType: 'Tipper',
  images: [
    { url: 'https://cdn.sanity.io/images/x/y/z.jpg', alt: 'Front view' },
  ],
}

describe('createSanityInventoryRepository', () => {
  it('lists vehicles parsed into domain models', async () => {
    const repository = createSanityInventoryRepository(async () => [
      vehicleDocument,
    ])

    const vehicles = await repository.listVehicles()

    expect(vehicles).toHaveLength(1)
    expect(vehicles[0]?.stockNumber).toBe('2458')
  })

  it('rejects a listing containing an invalid document', async () => {
    const repository = createSanityInventoryRepository(async () => [
      { ...vehicleDocument, status: 'withdrawn' },
    ])

    await expect(repository.listVehicles()).rejects.toThrow()
  })

  it('returns a vehicle by slug', async () => {
    const repository = createSanityInventoryRepository(
      async () => vehicleDocument,
    )

    const vehicle = await repository.getVehicleBySlug(
      'scania-p410-8x4-tipper-2458',
    )

    expect(vehicle?.title).toBe('Scania P410 8x4 Tipper')
  })

  it('returns null when no vehicle matches the slug', async () => {
    const repository = createSanityInventoryRepository(async () => null)

    const vehicle = await repository.getVehicleBySlug('missing')

    expect(vehicle).toBeNull()
  })

  it('throws when the listing query does not return an array', async () => {
    const repository = createSanityInventoryRepository(async () => null)

    await expect(repository.listVehicles()).rejects.toThrow(
      'Expected the vehicle listing query to return an array',
    )
  })
})

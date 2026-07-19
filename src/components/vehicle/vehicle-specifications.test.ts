import { expect, it } from 'vitest'

import type { Vehicle } from '@/features/inventory/domain/vehicle'

import { vehicleSpecifications } from './vehicle-specifications'

it('filters empty and meaningless specification values', () => {
  const vehicle = {
    make: 'Volvo',
    model: 'FH',
    bodyType: 'Tractor unit',
    stockNumber: '3001',
    mileageKm: 0,
    powerHp: undefined,
  } as Vehicle

  const specifications = vehicleSpecifications(vehicle)

  expect(specifications).toContainEqual({ label: 'Make', value: 'Volvo' })
  expect(specifications.map(({ label }) => label)).not.toContain('Mileage')
  expect(specifications.map(({ value }) => value)).not.toContain('undefined')
})

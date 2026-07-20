import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import type { Vehicle } from '@/features/inventory/domain/vehicle'

import {
  VehicleSpecifications,
  vehicleSpecifications,
} from './vehicle-specifications'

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

it('formats mileage, power, wheelbase and gross vehicle weight with units', () => {
  const vehicle = {
    make: 'Scania',
    model: 'P410',
    bodyType: 'Tipper',
    stockNumber: '3002',
    mileageKm: 412_000,
    powerHp: 410,
    wheelbaseMm: 3900,
    grossVehicleWeightTonnes: 32,
  } as Vehicle

  const specifications = vehicleSpecifications(vehicle)

  expect(specifications).toContainEqual({
    label: 'Mileage',
    value: '412,000 km',
  })
  expect(specifications).toContainEqual({ label: 'Power', value: '410 hp' })
  expect(specifications).toContainEqual({
    label: 'Wheelbase',
    value: '3900 mm',
  })
  expect(specifications).toContainEqual({
    label: 'Gross vehicle weight',
    value: '32 tonnes',
  })
})

it('humanizes transmission and fuel type tokens, including semiAutomatic', () => {
  const vehicle = {
    make: 'DAF',
    model: 'CF',
    bodyType: 'Rigid truck',
    stockNumber: '3003',
    transmission: 'semiAutomatic',
    fuelType: 'diesel',
  } as Vehicle

  const specifications = vehicleSpecifications(vehicle)

  expect(specifications).toContainEqual({
    label: 'Transmission',
    value: 'Semi-automatic',
  })
  expect(specifications).toContainEqual({ label: 'Fuel', value: 'Diesel' })
})

it('renders a definition list pairing each label with its value', () => {
  const vehicle = {
    make: 'Volvo',
    model: 'FH',
    bodyType: 'Tractor unit',
    stockNumber: '3001',
  } as Vehicle

  render(<VehicleSpecifications vehicle={vehicle} />)

  expect(screen.getByText('Make')).toBeInTheDocument()
  expect(screen.getByText('Volvo')).toBeInTheDocument()
  expect(screen.getByText('Stock number')).toBeInTheDocument()
  expect(screen.getByText('3001')).toBeInTheDocument()
})

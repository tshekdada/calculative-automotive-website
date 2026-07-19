import type { VehiclePrice } from './price'

export const vehicleStatuses = ['available', 'reserved', 'sold'] as const

export type VehicleStatus = (typeof vehicleStatuses)[number]

export const transmissions = ['manual', 'automatic', 'semiAutomatic'] as const

export type Transmission = (typeof transmissions)[number]

export type VehicleImage = Readonly<{
  url: string
  alt: string
}>

export type Vehicle = Readonly<{
  id: string
  title: string
  slug: string
  stockNumber: string
  status: VehicleStatus
  soldAt?: string
  make: string
  model: string
  bodyType: string
  year?: number
  plateCode?: string
  axleConfig?: string
  transmission?: Transmission
  mileageKm?: number
  colour?: string
  registration?: string
  price: VehiclePrice
  features: readonly string[]
  images: readonly VehicleImage[]
  featured: boolean
  publishedAt?: string
}>

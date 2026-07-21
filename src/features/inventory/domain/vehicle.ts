import type { VehiclePrice } from './price'

export const vehicleStatuses = [
  'comingSoon',
  'available',
  'reserved',
  'sold',
  'archived',
] as const

export type VehicleStatus = (typeof vehicleStatuses)[number]

export const fuelTypes = [
  'diesel',
  'petrol',
  'electric',
  'hybrid',
  'plugInHybrid',
  'other',
] as const

export type FuelType = (typeof fuelTypes)[number]

export const vehicleConditions = [
  'new',
  'used',
  'excellent',
  'veryGood',
  'good',
  'fair',
  'requiresAttention',
] as const

export type VehicleCondition = (typeof vehicleConditions)[number]

export const transmissions = [
  'manual',
  'automatic',
  'semiAutomatic',
  'cvt',
  'other',
] as const

export type Transmission = (typeof transmissions)[number]

export type VehicleImage = Readonly<{
  url: string
  alt: string
}>

export type PortableTextBlock = Readonly<{
  _key?: string
  _type: 'block'
  style?: string
  children?: readonly Readonly<{ _key?: string; text?: string }>[]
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
  fuelType?: FuelType
  engineSize?: string
  powerHp?: number
  condition?: VehicleCondition
  emissionsClass?: string
  cabType?: string
  wheelbaseMm?: number
  grossVehicleWeightTonnes?: number
  price: VehiclePrice
  shortDescription?: string
  description?: readonly PortableTextBlock[]
  features: readonly string[]
  images: readonly VehicleImage[]
  videoUrl?: string
  exportAvailable?: boolean
  ukDeliveryAvailable?: boolean
  shippingQuoteAvailable?: boolean
  featured: boolean
  publishedAt?: string
  seoTitle?: string
  seoDescription?: string
}>

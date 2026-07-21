import { z } from 'zod'

import {
  fuelTypes,
  transmissions,
  vehicleConditions,
  vehicleStatuses,
  type Vehicle,
} from '../../domain/vehicle'

const vehicleDocumentSchema = z.object({
  _id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  stockNumber: z.string().min(1),
  status: z.enum(vehicleStatuses),
  soldAt: z.string().optional(),
  make: z.string().min(1),
  model: z.string().min(1),
  bodyType: z.string().min(1),
  year: z.number().int().optional(),
  plateCode: z.string().optional(),
  axleConfig: z.string().optional(),
  transmission: z.enum(transmissions).optional(),
  mileageKm: z.number().int().nonnegative().optional(),
  colour: z.string().optional(),
  registration: z.string().optional(),
  fuelType: z.enum(fuelTypes).optional(),
  engineSize: z.string().optional(),
  powerHp: z.number().nonnegative().optional(),
  condition: z.enum(vehicleConditions).optional(),
  emissionsClass: z.string().optional(),
  cabType: z.string().optional(),
  wheelbaseMm: z.number().nonnegative().optional(),
  grossVehicleWeightTonnes: z.number().nonnegative().optional(),
  price: z.number().nonnegative().optional(),
  // GBP-only until the client approves multi-currency display.
  currency: z.literal('GBP').optional(),
  priceOnApplication: z.boolean().default(false),
  priceQualifier: z.enum(['exportVatFree', 'plusVat', 'none']).default('none'),
  shortDescription: z.string().optional(),
  description: z
    .array(
      z.object({
        _key: z.string().optional(),
        _type: z.literal('block'),
        style: z.string().optional(),
        children: z
          .array(
            z.object({
              _key: z.string().optional(),
              text: z.string().optional(),
            }),
          )
          .optional(),
      }),
    )
    .default([]),
  features: z.array(z.string()).default([]),
  images: z.array(z.object({ url: z.url(), alt: z.string() })).default([]),
  videoUrl: z.url().optional(),
  exportAvailable: z.boolean().optional(),
  ukDeliveryAvailable: z.boolean().optional(),
  shippingQuoteAvailable: z.boolean().optional(),
  featured: z.boolean().default(false),
  publishedAt: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
})

const fixtureImages: Readonly<
  Record<string, { readonly url: string; readonly alt: string }>
> = {
  '3001': {
    url: '/images/vehicles/3001-volvo-fh-500.jpg',
    alt: 'White Volvo FH 500 tractor unit, front three-quarter view',
  },
  '3002': {
    url: '/images/vehicles/3002-daf-cf-450.jpg',
    alt: 'Blue DAF CF 450 rigid box truck, front three-quarter view',
  },
  '3003': {
    url: '/images/vehicles/3003-scania-p410.jpg',
    alt: 'Red Scania P410 tipper truck, front three-quarter view',
  },
  '3004': {
    url: '/images/vehicles/3004-mercedes-arocs.jpg',
    alt: 'Silver Mercedes-Benz Arocs rigid truck, front three-quarter view',
  },
  '3005': {
    url: '/images/vehicles/3005-man-tgx.jpg',
    alt: 'Blue MAN TGX tractor unit, front three-quarter view',
  },
  '3006': {
    url: '/images/vehicles/3006-volvo-fmx.jpg',
    alt: 'Yellow Volvo FMX tipper truck, front three-quarter view',
  },
  '3007': {
    url: '/images/home/calculative-automotive-hero.png',
    alt: 'Premium SUV on a coastal road',
  },
  '3008': {
    url: '/images/home/calculative-automotive-hero.png',
    alt: 'Premium sedan-style vehicle on a coastal road',
  },
  '3009': {
    url: '/images/home/calculative-automotive-hero.png',
    alt: 'Premium pickup-style vehicle on a coastal road',
  },
  '3010': {
    url: '/images/vehicles/3002-daf-cf-450.jpg',
    alt: 'Commercial truck, front three-quarter view',
  },
  '3011': {
    url: '/images/home/calculative-automotive-hero.png',
    alt: 'Premium luxury vehicle on a coastal road',
  },
}

export function parseVehicleDocument(data: unknown): Vehicle {
  const document = vehicleDocumentSchema.parse(withoutNulls(data))
  const fixtureImage = fixtureImages[document.stockNumber]
  const images =
    document.images.length > 0
      ? document.images.slice(0, 7)
      : fixtureImage
        ? [fixtureImage]
        : []

  return {
    id: document._id,
    title: document.title,
    slug: document.slug,
    stockNumber: document.stockNumber,
    status: document.status,
    soldAt: document.soldAt,
    make: document.make,
    model: document.model,
    bodyType: document.bodyType,
    year: document.year,
    plateCode: document.plateCode,
    axleConfig: document.axleConfig,
    transmission: document.transmission,
    mileageKm: document.mileageKm,
    colour: document.colour,
    registration: document.registration,
    fuelType: document.fuelType,
    engineSize: document.engineSize,
    powerHp: document.powerHp,
    condition: document.condition,
    emissionsClass: document.emissionsClass,
    cabType: document.cabType,
    wheelbaseMm: document.wheelbaseMm,
    grossVehicleWeightTonnes: document.grossVehicleWeightTonnes,
    price: {
      priceOnApplication: document.priceOnApplication,
      amountGbp: document.price,
      qualifier: document.priceQualifier,
    },
    shortDescription: document.shortDescription,
    description: document.description,
    features: document.features,
    images,
    videoUrl: document.videoUrl,
    exportAvailable: document.exportAvailable,
    ukDeliveryAvailable: document.ukDeliveryAvailable,
    shippingQuoteAvailable: document.shippingQuoteAvailable,
    featured: document.featured,
    publishedAt: document.publishedAt,
    seoTitle: document.seoTitle,
    seoDescription: document.seoDescription,
  }
}

function withoutNulls(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(withoutNulls)
  }

  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).flatMap(([key, entry]) =>
        entry === null ? [] : [[key, withoutNulls(entry)]],
      ),
    )
  }

  return value
}

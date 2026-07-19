import { z } from 'zod'

import {
  transmissions,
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
  price: z.number().nonnegative().optional(),
  priceOnApplication: z.boolean().default(false),
  priceQualifier: z.enum(['exportVatFree', 'plusVat', 'none']).default('none'),
  features: z.array(z.string()).default([]),
  images: z.array(z.object({ url: z.url(), alt: z.string() })).min(1),
  featured: z.boolean().default(false),
  publishedAt: z.string().optional(),
})

export function parseVehicleDocument(data: unknown): Vehicle {
  const document = vehicleDocumentSchema.parse(data)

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
    price: {
      priceOnApplication: document.priceOnApplication,
      amountGbp: document.price,
      qualifier: document.priceQualifier,
    },
    features: document.features,
    images: document.images,
    featured: document.featured,
    publishedAt: document.publishedAt,
  }
}

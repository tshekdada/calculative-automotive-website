import { defineQuery } from 'next-sanity'

import type { InventoryRepository } from '../../domain/repository'
import { parseVehicleDocument } from './map-vehicle'

export type SanityFetch = (
  query: string,
  params?: Record<string, unknown>,
) => Promise<unknown>

const vehicleProjection = `{
  _id,
  title,
  "slug": slug.current,
  stockNumber,
  status,
  soldAt,
  "make": make->name,
  model,
  "bodyType": bodyType->name,
  year,
  plateCode,
  axleConfig,
  transmission,
  mileageKm,
  colour,
  registration,
  fuelType,
  engineSize,
  powerHp,
  condition,
  emissionsClass,
  cabType,
  wheelbaseMm,
  grossVehicleWeightTonnes,
  price,
  currency,
  priceOnApplication,
  priceQualifier,
  shortDescription,
  description,
  features,
  "images": images[]{ "url": asset->url, "alt": coalesce(alt, "") },
  videoUrl,
  exportAvailable,
  ukDeliveryAvailable,
  shippingQuoteAvailable,
  featured,
  publishedAt,
  seoTitle,
  seoDescription
}`

export const listVehiclesQuery = defineQuery(
  `*[_type == "vehicle" && !(_id in path("drafts.**")) && defined(slug.current)] | order(publishedAt desc) ${vehicleProjection}`,
)

export const vehicleBySlugQuery = defineQuery(
  `*[_type == "vehicle" && !(_id in path("drafts.**")) && slug.current == $slug][0] ${vehicleProjection}`,
)

export function createSanityInventoryRepository(
  fetch: SanityFetch,
): InventoryRepository {
  return {
    async listVehicles() {
      const documents = await fetch(listVehiclesQuery)

      if (!Array.isArray(documents)) {
        throw new Error('Expected the vehicle listing query to return an array')
      }

      return documents.map(parseVehicleDocument)
    },

    async getVehicleBySlug(slug) {
      const document = await fetch(vehicleBySlugQuery, { slug })

      if (document === null || document === undefined) {
        return null
      }

      return parseVehicleDocument(document)
    },
  }
}

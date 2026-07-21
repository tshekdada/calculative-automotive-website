export const vehicleCacheTag = 'sanity:vehicle'
export const contentCacheTag = 'sanity:content'

const tagsByDocumentType: Record<string, readonly string[]> = {
  // Taxonomy changes affect vehicle projections (make/bodyType names).
  vehicle: [vehicleCacheTag],
  make: [vehicleCacheTag],
  bodyType: [vehicleCacheTag],
  vehicleCategory: [vehicleCacheTag],
  commercialVehicleType: [vehicleCacheTag],
  faq: [contentCacheTag],
  faqCategory: [contentCacheTag],
  page: [contentCacheTag],
  siteSettings: [contentCacheTag],
  testimonial: [contentCacheTag],
}

export function resolveCacheTags(
  documentType: string | undefined,
): readonly string[] | null {
  if (!documentType) {
    return null
  }

  return tagsByDocumentType[documentType] ?? null
}

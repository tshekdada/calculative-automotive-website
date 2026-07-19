import { transmissions, type Vehicle } from './vehicle'

export const VEHICLES_PER_PAGE = 12

export const NEW_IN_DAYS = 14

export const catalogueSorts = [
  'newest',
  'price-asc',
  'price-desc',
  'year-desc',
  'year-asc',
] as const

export type CatalogueSort = (typeof catalogueSorts)[number]

export type CatalogueQuery = Readonly<{
  search: string
  makes: readonly string[]
  bodyTypes: readonly string[]
  transmissions: readonly string[]
  axleConfigs: readonly string[]
  yearFrom?: number
  yearTo?: number
  priceFrom?: number
  priceTo?: number
  sort: CatalogueSort
  page: number
  includeRecentlySold: boolean
}>

export const defaultCatalogueQuery: CatalogueQuery = {
  search: '',
  makes: [],
  bodyTypes: [],
  transmissions: [],
  axleConfigs: [],
  sort: 'newest',
  page: 1,
  includeRecentlySold: false,
}

export type CatalogueResult = Readonly<{
  vehicles: readonly Vehicle[]
  totalCount: number
  totalPages: number
  page: number
}>

export type FacetOption = Readonly<{
  value: string
  label: string
  count: number
}>

export type CatalogueFacets = Readonly<{
  makes: readonly FacetOption[]
  bodyTypes: readonly FacetOption[]
  transmissions: readonly FacetOption[]
  axleConfigs: readonly FacetOption[]
  yearRange?: Readonly<{ min: number; max: number }>
}>

type RawParams = Record<string, string | string[] | undefined>

function toList(value: string | string[] | undefined): readonly string[] {
  if (value === undefined) {
    return []
  }

  const values = Array.isArray(value) ? value : [value]

  return values
    .flatMap((entry) => entry.split(','))
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean)
}

function toPositiveInteger(
  value: string | string[] | undefined,
): number | undefined {
  if (typeof value !== 'string') {
    return undefined
  }

  const parsed = Number(value)

  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined
}

export function parseCatalogueParams(params: RawParams): CatalogueQuery {
  const sortValue = typeof params.sort === 'string' ? params.sort : undefined
  const sort = (catalogueSorts as readonly string[]).includes(sortValue ?? '')
    ? (sortValue as CatalogueSort)
    : 'newest'

  const validTransmissions = toList(params.transmission).filter((entry) =>
    (transmissions as readonly string[]).includes(entry),
  )

  return {
    search:
      typeof params.search === 'string'
        ? params.search.trim()
        : typeof params.q === 'string'
          ? params.q.trim()
          : '',
    makes: toList(params.make),
    bodyTypes: toList(params.body),
    transmissions: validTransmissions,
    axleConfigs: toList(params.axle),
    yearFrom: toPositiveInteger(params.yearFrom),
    yearTo: toPositiveInteger(params.yearTo),
    priceFrom: toPositiveInteger(params.priceFrom),
    priceTo: toPositiveInteger(params.priceTo),
    sort,
    page: toPositiveInteger(params.page) ?? 1,
    includeRecentlySold: params.sold === '1' || params.sold === 'true',
  }
}

function matchesSearch(vehicle: Vehicle, search: string): boolean {
  if (!search) {
    return true
  }

  const haystack = [
    vehicle.title,
    vehicle.make,
    vehicle.model,
    vehicle.bodyType,
    vehicle.stockNumber,
    vehicle.registration,
  ]
    .join(' ')
    .toLowerCase()

  return search
    .toLowerCase()
    .split(/\s+/)
    .every((term) => haystack.includes(term))
}

function matchesFacet(
  value: string | undefined,
  selected: readonly string[],
): boolean {
  if (selected.length === 0) {
    return true
  }

  return value !== undefined && selected.includes(value.toLowerCase())
}

function matchesRange(
  value: number | undefined,
  from: number | undefined,
  to: number | undefined,
): boolean {
  if (from === undefined && to === undefined) {
    return true
  }

  if (value === undefined) {
    return false
  }

  return (
    (from === undefined || value >= from) && (to === undefined || value <= to)
  )
}

function matchesPriceRange(vehicle: Vehicle, query: CatalogueQuery): boolean {
  if (query.priceFrom === undefined && query.priceTo === undefined) {
    return true
  }

  // POA vehicles appear in every price view, labelled POA.
  if (
    vehicle.price.priceOnApplication ||
    vehicle.price.amountGbp === undefined
  ) {
    return true
  }

  return matchesRange(vehicle.price.amountGbp, query.priceFrom, query.priceTo)
}

function matchesStatus(vehicle: Vehicle, query: CatalogueQuery): boolean {
  switch (vehicle.status) {
    case 'available':
    case 'reserved':
    case 'comingSoon':
      return true
    case 'sold':
      return query.includeRecentlySold
    case 'archived':
      return false
  }
}

function publishedTime(vehicle: Vehicle): number {
  return vehicle.publishedAt ? Date.parse(vehicle.publishedAt) : 0
}

function priceForSort(vehicle: Vehicle): number | undefined {
  return vehicle.price.priceOnApplication ? undefined : vehicle.price.amountGbp
}

function compareBy(sort: CatalogueSort): (a: Vehicle, b: Vehicle) => number {
  switch (sort) {
    case 'newest':
      return (a, b) => publishedTime(b) - publishedTime(a)
    case 'price-asc':
      return (a, b) =>
        (priceForSort(a) ?? Number.POSITIVE_INFINITY) -
        (priceForSort(b) ?? Number.POSITIVE_INFINITY)
    case 'price-desc':
      return (a, b) =>
        (priceForSort(b) ?? Number.NEGATIVE_INFINITY) -
        (priceForSort(a) ?? Number.NEGATIVE_INFINITY)
    case 'year-desc':
      return (a, b) => (b.year ?? 0) - (a.year ?? 0)
    case 'year-asc':
      return (a, b) =>
        (a.year ?? Number.POSITIVE_INFINITY) -
        (b.year ?? Number.POSITIVE_INFINITY)
  }
}

export function applyCatalogueQuery(
  vehicles: readonly Vehicle[],
  query: CatalogueQuery,
): CatalogueResult {
  const filtered = vehicles
    .filter((vehicle) => matchesStatus(vehicle, query))
    .filter((vehicle) => matchesSearch(vehicle, query.search))
    .filter((vehicle) => matchesFacet(vehicle.make, query.makes))
    .filter((vehicle) => matchesFacet(vehicle.bodyType, query.bodyTypes))
    .filter((vehicle) =>
      matchesFacet(vehicle.transmission, query.transmissions),
    )
    .filter((vehicle) => matchesFacet(vehicle.axleConfig, query.axleConfigs))
    .filter((vehicle) =>
      matchesRange(vehicle.year, query.yearFrom, query.yearTo),
    )
    .filter((vehicle) => matchesPriceRange(vehicle, query))
    .sort((a, b) => {
      if (query.sort === 'newest') {
        const priority = {
          available: 0,
          comingSoon: 1,
          reserved: 2,
          sold: 3,
          archived: 4,
        }
        const statusDifference = priority[a.status] - priority[b.status]
        if (statusDifference !== 0) return statusDifference
      }
      return compareBy(query.sort)(a, b)
    })

  const totalPages = Math.max(1, Math.ceil(filtered.length / VEHICLES_PER_PAGE))
  const page = Math.min(Math.max(1, query.page), totalPages)
  const start = (page - 1) * VEHICLES_PER_PAGE

  return {
    vehicles: filtered.slice(start, start + VEHICLES_PER_PAGE),
    totalCount: filtered.length,
    totalPages,
    page,
  }
}

export function selectLatestVehicles(
  vehicles: readonly Vehicle[],
  limit: number,
): readonly Vehicle[] {
  return vehicles
    .filter((vehicle) => vehicle.status === 'available')
    .sort((a, b) => {
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1
      }

      return publishedTime(b) - publishedTime(a)
    })
    .slice(0, limit)
}

export function relatedVehicles(
  current: Vehicle,
  vehicles: readonly Vehicle[],
  limit: number,
): readonly Vehicle[] {
  return vehicles
    .filter(
      (vehicle) =>
        vehicle.id !== current.id &&
        vehicle.status === 'available' &&
        (vehicle.make === current.make ||
          vehicle.bodyType === current.bodyType),
    )
    .sort((a, b) => publishedTime(b) - publishedTime(a))
    .slice(0, limit)
}

export function isNewIn(vehicle: Vehicle, now: Date = new Date()): boolean {
  if (!vehicle.publishedAt) {
    return false
  }

  const ageMs = now.getTime() - Date.parse(vehicle.publishedAt)

  return ageMs >= 0 && ageMs <= NEW_IN_DAYS * 24 * 60 * 60 * 1000
}

function facetOptions(
  vehicles: readonly Vehicle[],
  select: (vehicle: Vehicle) => string | undefined,
): readonly FacetOption[] {
  const counts = new Map<string, { label: string; count: number }>()

  for (const vehicle of vehicles) {
    const label = select(vehicle)?.trim()

    if (!label) {
      continue
    }

    const value = label.toLowerCase()
    const existing = counts.get(value)
    counts.set(value, {
      label: existing?.label ?? label,
      count: (existing?.count ?? 0) + 1,
    })
  }

  return Array.from(counts, ([value, option]) => ({ value, ...option })).sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label),
  )
}

export function buildFacetOptions(
  vehicles: readonly Vehicle[],
): CatalogueFacets {
  const listable = vehicles.filter((vehicle) => vehicle.status !== 'archived')
  const years = listable
    .map((vehicle) => vehicle.year)
    .filter((year): year is number => year !== undefined)

  return {
    makes: facetOptions(listable, (vehicle) => vehicle.make),
    bodyTypes: facetOptions(listable, (vehicle) => vehicle.bodyType),
    transmissions: facetOptions(listable, (vehicle) => vehicle.transmission),
    axleConfigs: facetOptions(listable, (vehicle) => vehicle.axleConfig),
    yearRange:
      years.length > 0
        ? { min: Math.min(...years), max: Math.max(...years) }
        : undefined,
  }
}

export function catalogueQueryString(query: CatalogueQuery): string {
  const params = new URLSearchParams()

  if (query.search) params.set('search', query.search)
  query.makes.forEach((value) => params.append('make', value))
  query.bodyTypes.forEach((value) => params.append('body', value))
  query.transmissions.forEach((value) => params.append('transmission', value))
  query.axleConfigs.forEach((value) => params.append('axle', value))
  if (query.yearFrom !== undefined)
    params.set('yearFrom', String(query.yearFrom))
  if (query.yearTo !== undefined) params.set('yearTo', String(query.yearTo))
  if (query.priceFrom !== undefined)
    params.set('priceFrom', String(query.priceFrom))
  if (query.priceTo !== undefined) params.set('priceTo', String(query.priceTo))
  if (query.sort !== 'newest') params.set('sort', query.sort)
  if (query.page > 1) params.set('page', String(query.page))
  if (query.includeRecentlySold) params.set('sold', '1')

  return params.toString()
}

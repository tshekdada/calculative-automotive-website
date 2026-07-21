import { describe, expect, it } from 'vitest'

import {
  applyCatalogueQuery,
  catalogueQueryString,
  defaultCatalogueQuery,
  isNewIn,
  parseCatalogueParams,
  relatedVehicles,
  selectLatestVehicles,
  VEHICLES_PER_PAGE,
} from './catalogue'
import type { Vehicle } from './vehicle'

let stockCounter = 0

function vehicle(overrides: Partial<Vehicle> = {}): Vehicle {
  stockCounter += 1

  return {
    id: `vehicle-${stockCounter}`,
    title: '2016 Scania P410 Tipper',
    slug: `scania-p410-tipper-${stockCounter}`,
    stockNumber: String(2400 + stockCounter),
    status: 'available',
    make: 'Scania',
    model: 'P410',
    bodyType: 'Tipper',
    year: 2016,
    price: { priceOnApplication: false, amountGbp: 20000, qualifier: 'none' },
    features: [],
    images: [{ url: 'https://cdn.sanity.io/images/x/y/a.jpg', alt: '' }],
    featured: false,
    publishedAt: '2026-06-01T00:00:00Z',
    ...overrides,
  }
}

describe('parseCatalogueParams', () => {
  it('returns defaults for empty params', () => {
    expect(parseCatalogueParams({})).toEqual(defaultCatalogueQuery)
  })

  it('parses search, facets, sort and page', () => {
    const query = parseCatalogueParams({
      q: 'tipper',
      make: ['scania', 'volvo'],
      body: 'tipper',
      transmission: 'automatic',
      yearFrom: '2014',
      yearTo: '2018',
      priceFrom: '10000',
      priceTo: '30000',
      sort: 'price-asc',
      page: '2',
      sold: '1',
    })

    expect(query).toEqual({
      search: 'tipper',
      makes: ['scania', 'volvo'],
      bodyTypes: ['tipper'],
      transmissions: ['automatic'],
      axleConfigs: [],
      yearFrom: 2014,
      yearTo: 2018,
      priceFrom: 10000,
      priceTo: 30000,
      sort: 'price-asc',
      page: 2,
      includeRecentlySold: true,
    })
  })

  it('drops invalid values back to defaults', () => {
    const query = parseCatalogueParams({
      sort: 'not-a-sort',
      page: '-3',
      yearFrom: 'abc',
      transmission: 'rocket',
    })

    expect(query).toEqual(defaultCatalogueQuery)
  })
})

describe('applyCatalogueQuery', () => {
  it('excludes sold and archived by default and orders newest first', () => {
    const vehicles = [
      vehicle({ publishedAt: '2026-05-01T00:00:00Z' }),
      vehicle({ status: 'sold' }),
      vehicle({ status: 'archived' }),
      vehicle({ publishedAt: '2026-07-01T00:00:00Z' }),
      vehicle({ status: 'reserved' }),
      vehicle({ status: 'comingSoon' }),
    ]

    const result = applyCatalogueQuery(vehicles, defaultCatalogueQuery)

    expect(result.totalCount).toBe(4)
    expect(result.vehicles.map((entry) => entry.status)).not.toContain('sold')
    expect(result.vehicles[0]?.publishedAt).toBe('2026-07-01T00:00:00Z')
  })

  it('includes recently sold when toggled, never archived', () => {
    const vehicles = [
      vehicle(),
      vehicle({ status: 'sold' }),
      vehicle({ status: 'archived' }),
    ]

    const result = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      includeRecentlySold: true,
    })

    expect(result.totalCount).toBe(2)
  })

  it('matches search against title, make, model, body type and stock number', () => {
    const vehicles = [
      vehicle({
        stockNumber: '9999',
        title: 'DAF CF 450',
        make: 'DAF',
        model: 'CF 450',
        bodyType: 'Curtainsider',
      }),
      vehicle({ title: '2016 Scania P410 Tipper' }),
    ]

    expect(
      applyCatalogueQuery(vehicles, {
        ...defaultCatalogueQuery,
        search: '9999',
      }).totalCount,
    ).toBe(1)
    expect(
      applyCatalogueQuery(vehicles, {
        ...defaultCatalogueQuery,
        search: 'scania',
      }).totalCount,
    ).toBe(1)
  })

  it('ORs within a facet and ANDs across facets', () => {
    const vehicles = [
      vehicle({ make: 'Scania', bodyType: 'Tipper' }),
      vehicle({ make: 'Volvo', bodyType: 'Tipper' }),
      vehicle({ make: 'Scania', bodyType: 'Flatbed' }),
      vehicle({ make: 'DAF', bodyType: 'Curtainsider' }),
    ]

    const result = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      makes: ['scania', 'volvo'],
      bodyTypes: ['tipper'],
    })

    expect(result.totalCount).toBe(2)
  })

  it('filters year and price ranges, keeping POA in price views', () => {
    const vehicles = [
      vehicle({ year: 2012 }),
      vehicle({ year: 2018 }),
      vehicle({
        year: 2019,
        price: { priceOnApplication: true, qualifier: 'none' },
      }),
      vehicle({
        year: 2020,
        price: {
          priceOnApplication: false,
          amountGbp: 90000,
          qualifier: 'none',
        },
      }),
    ]

    const result = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      yearFrom: 2015,
      priceTo: 30000,
    })

    expect(result.vehicles.map((entry) => entry.year)).toEqual([2018, 2019])
  })

  it('sorts price ascending with POA last', () => {
    const vehicles = [
      vehicle({
        price: { priceOnApplication: true, qualifier: 'none' },
        stockNumber: 'POA',
      }),
      vehicle({
        price: {
          priceOnApplication: false,
          amountGbp: 30000,
          qualifier: 'none',
        },
      }),
      vehicle({
        price: {
          priceOnApplication: false,
          amountGbp: 10000,
          qualifier: 'none',
        },
      }),
    ]

    const result = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      sort: 'price-asc',
    })

    expect(
      result.vehicles.map((entry) => entry.price.amountGbp ?? 'POA'),
    ).toEqual([10000, 30000, 'POA'])
  })

  it('sorts price descending with POA last', () => {
    const vehicles = [
      vehicle({
        price: { priceOnApplication: true, qualifier: 'none' },
      }),
      vehicle({
        price: {
          priceOnApplication: false,
          amountGbp: 10000,
          qualifier: 'none',
        },
      }),
      vehicle({
        price: {
          priceOnApplication: false,
          amountGbp: 30000,
          qualifier: 'none',
        },
      }),
    ]

    const result = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      sort: 'price-desc',
    })

    expect(
      result.vehicles.map((entry) => entry.price.amountGbp ?? 'POA'),
    ).toEqual([30000, 10000, 'POA'])
  })

  it('sorts by year, newest and oldest first', () => {
    const vehicles = [
      vehicle({ year: 2014 }),
      vehicle({ year: 2020 }),
      vehicle({ year: 2017 }),
    ]

    const newestFirst = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      sort: 'year-desc',
    })
    const oldestFirst = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      sort: 'year-asc',
    })

    expect(newestFirst.vehicles.map((entry) => entry.year)).toEqual([
      2020, 2017, 2014,
    ])
    expect(oldestFirst.vehicles.map((entry) => entry.year)).toEqual([
      2014, 2017, 2020,
    ])
  })

  it('paginates twelve per page and clamps the page number', () => {
    const vehicles = Array.from({ length: 30 }, () => vehicle())

    const pageTwo = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      page: 2,
    })
    const clamped = applyCatalogueQuery(vehicles, {
      ...defaultCatalogueQuery,
      page: 99,
    })

    expect(VEHICLES_PER_PAGE).toBe(12)
    expect(pageTwo.vehicles).toHaveLength(12)
    expect(pageTwo.totalPages).toBe(3)
    expect(clamped.page).toBe(3)
    expect(clamped.vehicles).toHaveLength(6)
  })
})

describe('selectLatestVehicles', () => {
  it('returns only available vehicles, featured first then newest, capped', () => {
    const vehicles = [
      vehicle({ publishedAt: '2026-07-10T00:00:00Z' }),
      vehicle({ status: 'reserved' }),
      vehicle({ featured: true, publishedAt: '2026-01-01T00:00:00Z' }),
      vehicle({ status: 'sold' }),
      vehicle({ publishedAt: '2026-07-12T00:00:00Z' }),
    ]

    const latest = selectLatestVehicles(vehicles, 2)

    expect(latest).toHaveLength(2)
    expect(latest[0]?.featured).toBe(true)
    expect(latest[1]?.publishedAt).toBe('2026-07-12T00:00:00Z')
  })
})

describe('relatedVehicles', () => {
  it('returns available vehicles sharing make or body type, excluding self', () => {
    const current = vehicle({ make: 'Scania', bodyType: 'Tipper' })
    const vehicles = [
      current,
      vehicle({ make: 'Scania', bodyType: 'Flatbed' }),
      vehicle({ make: 'Volvo', bodyType: 'Tipper' }),
      vehicle({ make: 'Volvo', bodyType: 'Tipper', status: 'reserved' }),
      vehicle({ make: 'DAF', bodyType: 'Curtainsider' }),
    ]

    const related = relatedVehicles(current, vehicles, 4)

    expect(related).toHaveLength(2)
    expect(related.map((entry) => entry.id)).not.toContain(current.id)
  })
})

describe('buildFacetOptions', () => {
  it('derives options with counts from listable vehicles only', async () => {
    const { buildFacetOptions } = await import('./catalogue')
    const vehicles = [
      vehicle({ make: 'Scania', bodyType: 'Tipper', year: 2014 }),
      vehicle({ make: 'Scania', bodyType: 'Flatbed', year: 2018 }),
      vehicle({ make: 'Volvo', bodyType: 'Tipper', year: 2016 }),
      vehicle({ make: 'DAF', bodyType: 'Tipper', status: 'archived' }),
      vehicle({ make: 'Toyota', bodyType: 'SUV', year: 2022 }),
      vehicle({ make: 'BMW', bodyType: 'Sedan', year: 2020 }),
      vehicle({ make: 'Ford', bodyType: 'Pickup', year: 2021 }),
      vehicle({ make: 'Ford', bodyType: 'Commercial Truck', year: 2019 }),
      vehicle({ make: 'Range Rover', bodyType: 'Luxury Vehicle', year: 2021 }),
    ]

    const facets = buildFacetOptions(vehicles)

    expect(facets.makes).toEqual([
      { value: 'ford', label: 'Ford', count: 2 },
      { value: 'scania', label: 'Scania', count: 2 },
      { value: 'bmw', label: 'BMW', count: 1 },
      { value: 'range rover', label: 'Range Rover', count: 1 },
      { value: 'toyota', label: 'Toyota', count: 1 },
      { value: 'volvo', label: 'Volvo', count: 1 },
    ])
    expect(facets.bodyTypes[0]).toEqual({
      value: 'tipper',
      label: 'Tipper',
      count: 2,
    })
    expect(facets.bodyTypes).toEqual(
      expect.arrayContaining([
        { value: 'suv', label: 'SUV', count: 1 },
        { value: 'sedan', label: 'Sedan', count: 1 },
        { value: 'pickup', label: 'Pickup', count: 1 },
        {
          value: 'commercial truck',
          label: 'Commercial Truck',
          count: 1,
        },
        {
          value: 'luxury vehicle',
          label: 'Luxury Vehicle',
          count: 1,
        },
      ]),
    )
    expect(facets.yearRange).toEqual({ min: 2014, max: 2022 })
  })
})

describe('isNewIn', () => {
  it('is true within fourteen days of publish and false after', () => {
    const now = new Date('2026-07-19T00:00:00Z')

    expect(isNewIn(vehicle({ publishedAt: '2026-07-10T00:00:00Z' }), now)).toBe(
      true,
    )
    expect(isNewIn(vehicle({ publishedAt: '2026-06-01T00:00:00Z' }), now)).toBe(
      false,
    )
    expect(isNewIn(vehicle({ publishedAt: undefined }), now)).toBe(false)
  })
})

describe('catalogue URL state', () => {
  it('serialises non-default filters into a shareable query string', () => {
    const value = catalogueQueryString({
      ...defaultCatalogueQuery,
      search: 'FH 500',
      makes: ['volvo'],
      axleConfigs: ['6x2'],
      sort: 'price-asc',
      page: 2,
    })

    expect(new URLSearchParams(value).get('search')).toBe('FH 500')
    expect(new URLSearchParams(value).get('make')).toBe('volvo')
    expect(new URLSearchParams(value).get('axle')).toBe('6x2')
    expect(new URLSearchParams(value).get('sort')).toBe('price-asc')
    expect(new URLSearchParams(value).get('page')).toBe('2')
  })

  it('serialises year/price ranges, body type, transmission and recently-sold', () => {
    const value = catalogueQueryString({
      ...defaultCatalogueQuery,
      bodyTypes: ['tipper'],
      transmissions: ['automatic'],
      yearFrom: 2015,
      yearTo: 2020,
      priceFrom: 10000,
      priceTo: 30000,
      includeRecentlySold: true,
    })
    const params = new URLSearchParams(value)

    expect(params.get('body')).toBe('tipper')
    expect(params.get('transmission')).toBe('automatic')
    expect(params.get('yearFrom')).toBe('2015')
    expect(params.get('yearTo')).toBe('2020')
    expect(params.get('priceFrom')).toBe('10000')
    expect(params.get('priceTo')).toBe('30000')
    expect(params.get('sold')).toBe('1')
  })

  it('omits default values from the query string', () => {
    const value = catalogueQueryString(defaultCatalogueQuery)

    expect(value).toBe('')
  })

  it('searches registration values', () => {
    const result = applyCatalogueQuery(
      [vehicle({ registration: 'YX21 VOL' }), vehicle()],
      { ...defaultCatalogueQuery, search: 'YX21' },
    )

    expect(result.totalCount).toBe(1)
  })
})

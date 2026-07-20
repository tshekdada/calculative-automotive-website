import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2026-07-01' })

// Matches the vehicles the Playwright suite (tests/e2e/catalogue.spec.ts)
// exercises by title, slug, and status. Run
// `node scripts/upload-vehicle-fixture-images.mjs` afterwards to attach
// photos from public/images/vehicles/ by stock number.
const vehicles = [
  {
    _id: 'vehicle-e2e-volvo-fh500',
    stockNumber: '3001',
    title: '2021 Volvo FH 500 6x2 Tractor Unit',
    slug: 'volvo-fh-500-6x2-tractor-unit-3001',
    status: 'available',
    make: 'make-volvo',
    model: 'FH 500',
    bodyType: 'body-tractor-unit',
    year: 2021,
    plateCode: '21 Reg',
    axleConfig: '6x2',
    transmission: 'automatic',
    mileageKm: 412000,
    colour: 'White',
    registration: 'YX21 VOL',
    price: 48950,
    priceQualifier: 'exportVatFree',
    features: ['Euro 6', 'Globetrotter cab', 'Air conditioning'],
    featured: true,
    publishedAt: '2026-07-01T09:00:00Z',
    shortDescription:
      'Euro 6 Volvo tractor unit with sleeper cab and automatic transmission.',
  },
  {
    _id: 'vehicle-e2e-daf-cf450',
    stockNumber: '3002',
    title: '2018 DAF CF 450 4x2 Rigid Truck',
    slug: 'daf-cf-450-4x2-rigid-truck-3002',
    status: 'available',
    make: 'make-daf',
    model: 'CF 450',
    bodyType: 'body-rigid',
    year: 2018,
    plateCode: '18 Reg',
    axleConfig: '4x2',
    transmission: 'manual',
    mileageKm: 528400,
    colour: 'Blue',
    registration: 'KM18 DAF',
    price: 29950,
    priceQualifier: 'plusVat',
    features: ['Box body', 'Tail lift'],
    featured: false,
    publishedAt: '2026-06-20T09:00:00Z',
    shortDescription:
      'Well-maintained rigid truck, ready for UK delivery or export.',
  },
  {
    _id: 'vehicle-e2e-man-tgx',
    stockNumber: '3005',
    title: '2017 MAN TGX 26.480 6x2 Tractor Unit',
    slug: 'man-tgx-tractor-unit-3005',
    status: 'sold',
    soldAt: '2026-07-10',
    make: 'make-man',
    model: 'TGX 26.480',
    bodyType: 'body-tractor-unit',
    year: 2017,
    plateCode: '17 Reg',
    axleConfig: '6x2',
    transmission: 'automatic',
    mileageKm: 601200,
    colour: 'Blue',
    registration: 'FJ17 MAN',
    price: 22950,
    priceQualifier: 'exportVatFree',
    features: ['Euro 6', 'XLX cab'],
    featured: false,
    publishedAt: '2026-05-01T09:00:00Z',
    shortDescription:
      'Tidy MAN tractor unit, well specified for long-haul work.',
  },
  {
    _id: 'vehicle-e2e-mercedes-arocs',
    stockNumber: '3004',
    title: '2019 Mercedes-Benz Arocs 6x4 Rigid Truck',
    slug: 'mercedes-benz-arocs-rigid-truck-3004',
    status: 'reserved',
    make: 'make-mercedes-benz',
    model: 'Arocs',
    bodyType: 'body-rigid',
    year: 2019,
    plateCode: '19 Reg',
    axleConfig: '6x4',
    transmission: 'automatic',
    mileageKm: 289000,
    colour: 'Silver',
    registration: 'BV19 MBA',
    price: 41950,
    priceQualifier: 'none',
    features: ['Tipper gear', 'Steel body'],
    featured: false,
    publishedAt: '2026-06-25T09:00:00Z',
    shortDescription:
      'Robust 6x4 rigid, recently reserved by a returning customer.',
  },
]

for (const vehicle of vehicles) {
  const { _id, make, bodyType, slug, ...fields } = vehicle

  const existing = await client.fetch(`*[_id == $id][0]._id`, { id: _id })

  if (existing) {
    console.log(`Skipped stock ${fields.stockNumber}: already exists`)
    continue
  }

  await client.create({
    _id,
    _type: 'vehicle',
    ...fields,
    slug: { _type: 'slug', current: slug },
    make: { _type: 'reference', _ref: make },
    bodyType: { _type: 'reference', _ref: bodyType },
    currency: 'GBP',
    priceOnApplication: false,
    images: [],
  })

  console.log(`Seeded stock ${fields.stockNumber}: ${fields.title}`)
}

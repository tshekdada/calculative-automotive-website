import { createReadStream } from 'node:fs'
import { resolve } from 'node:path'

import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2026-07-01' })

const fixtures = [
  {
    stockNumber: '3001',
    filename: '3001-volvo-fh-500.jpg',
    alt: 'White Volvo FH 500 tractor unit, front three-quarter view',
  },
  {
    stockNumber: '3002',
    filename: '3002-daf-cf-450.jpg',
    alt: 'Blue DAF CF 450 rigid box truck, front three-quarter view',
  },
  {
    stockNumber: '3003',
    filename: '3003-scania-p410.jpg',
    alt: 'Red Scania P410 tipper truck, front three-quarter view',
  },
  {
    stockNumber: '3004',
    filename: '3004-mercedes-arocs.jpg',
    alt: 'Silver Mercedes-Benz Arocs rigid truck, front three-quarter view',
  },
  {
    stockNumber: '3005',
    filename: '3005-man-tgx.jpg',
    alt: 'Blue MAN TGX tractor unit, front three-quarter view',
  },
  {
    stockNumber: '3006',
    filename: '3006-volvo-fmx.jpg',
    alt: 'Yellow Volvo FMX tipper truck, front three-quarter view',
  },
]

for (const fixture of fixtures) {
  const vehicle = await client.fetch(
    `*[_type == "vehicle" && stockNumber == $stockNumber][0]{
      _id,
      "imageCount": count(images)
    }`,
    { stockNumber: fixture.stockNumber },
  )

  if (!vehicle) {
    console.log(`Skipped stock ${fixture.stockNumber}: vehicle not found`)
    continue
  }

  if (vehicle.imageCount > 0) {
    console.log(`Skipped stock ${fixture.stockNumber}: already has images`)
    continue
  }

  const path = resolve('public/images/vehicles', fixture.filename)
  const asset = await client.assets.upload('image', createReadStream(path), {
    filename: fixture.filename,
  })

  await client
    .patch(vehicle._id)
    .set({
      images: [
        {
          _key: `primary-${fixture.stockNumber}`,
          _type: 'image',
          alt: fixture.alt,
          asset: {
            _type: 'reference',
            _ref: asset._id,
          },
        },
      ],
    })
    .commit()

  console.log(`Uploaded and attached image to stock ${fixture.stockNumber}`)
}

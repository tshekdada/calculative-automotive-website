import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import { PriceDisplay } from '@/components/vehicle/price-display'
import { VehicleGallery } from '@/components/vehicle/vehicle-gallery'
import { VehicleGrid } from '@/components/vehicle/vehicle-grid'
import { VehicleSpecifications } from '@/components/vehicle/vehicle-specifications'
import { VehicleStatusBadge } from '@/components/vehicle/vehicle-status-badge'
import { formatVehiclePrice } from '@/features/inventory/domain/price'
import { relatedVehicles } from '@/features/inventory/domain/catalogue'
import type {
  PortableTextBlock,
  Vehicle,
} from '@/features/inventory/domain/vehicle'
import { getInventoryRepository } from '@/server/inventory'
import { getSiteSettings } from '@/server/settings'

type VehiclePageProps = Readonly<{
  params: Promise<{ slug: string }>
}>

export async function generateMetadata({
  params,
}: VehiclePageProps): Promise<Metadata> {
  const { slug } = await params
  if (!validSlug(slug)) return {}

  const vehicle = await getInventoryRepository().getVehicleBySlug(slug)
  if (!vehicle || vehicle.status === 'archived') return {}

  const price = formatVehiclePrice(vehicle.price)
  const title = vehicle.seoTitle ?? `${vehicle.title} for Sale`
  const description =
    vehicle.seoDescription ??
    vehicle.shortDescription ??
    `${vehicle.title}, stock #${vehicle.stockNumber}, ${price}. Contact JFXM Exports for details.`
  const image = vehicle.images[0]

  return {
    title,
    description,
    alternates: { canonical: `/used-trucks-for-sale/${vehicle.slug}` },
    openGraph: {
      title,
      description,
      type: 'website',
      images: image
        ? [{ url: image.url, alt: image.alt || vehicle.title }]
        : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [image.url] : undefined,
    },
  }
}

export default async function VehiclePage({ params }: VehiclePageProps) {
  const { slug } = await params
  if (!validSlug(slug)) notFound()

  const [vehicle, settings] = await Promise.all([
    getInventoryRepository().getVehicleBySlug(slug),
    getSiteSettings(),
  ])

  if (!vehicle || vehicle.status === 'archived') notFound()

  const action = statusAction(vehicle)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(vehicleStructuredData(vehicle)).replace(
            /</g,
            '\\u003c',
          ),
        }}
      />
      <Container className="py-6">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Used Trucks For Sale', href: '/used-trucks-for-sale' },
            { label: vehicle.title },
          ]}
        />
      </Container>
      <Section className="pt-4">
        <Container>
          <div className="mb-8 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold md:text-4xl">
                {vehicle.title}
              </h1>
              <VehicleStatusBadge status={vehicle.status} />
            </div>
            <p className="text-sm text-slate-600">
              Stock #{vehicle.stockNumber}
              {vehicle.registration
                ? ` · Registration ${vehicle.registration}`
                : ''}
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
            <VehicleGallery images={vehicle.images} title={vehicle.title} />
            <aside className="rounded-card bg-grey-50 h-fit border border-slate-200 p-6">
              {vehicle.status !== 'sold' ? (
                <PriceDisplay price={vehicle.price} size="large" />
              ) : null}
              <h2 className="mt-6 text-xl font-semibold">{action.heading}</h2>
              <p className="mt-2 text-slate-600">{action.message}</p>
              <div className="mt-6 grid gap-3">
                <ButtonLink href={action.href}>{action.label}</ButtonLink>
                {settings?.phone ? (
                  <ButtonLink
                    href={`tel:${settings.phone}`}
                    variant="secondary"
                    external
                  >
                    Call {settings.phone}
                  </ButtonLink>
                ) : null}
                {settings?.whatsappHref ? (
                  <ButtonLink
                    href={settings.whatsappHref}
                    variant="whatsapp"
                    external
                  >
                    WhatsApp us
                  </ButtonLink>
                ) : null}
              </div>
              {settings?.openingHours ? (
                <p className="mt-4 text-sm text-slate-600">
                  {settings.openingHours}
                </p>
              ) : null}
            </aside>
          </div>
        </Container>
      </Section>
      <Section tone="muted">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Specifications</h2>
            <div className="mt-5">
              <VehicleSpecifications vehicle={vehicle} />
            </div>
          </div>
          <div className="space-y-8">
            {vehicle.shortDescription ||
            (vehicle.description?.length ?? 0) > 0 ? (
              <div>
                <h2 className="text-2xl font-semibold">About this vehicle</h2>
                {vehicle.shortDescription ? (
                  <p className="mt-4 text-lg">{vehicle.shortDescription}</p>
                ) : null}
                <PortableDescription blocks={vehicle.description ?? []} />
              </div>
            ) : null}
            {vehicle.features.length > 0 ? (
              <div>
                <h2 className="text-2xl font-semibold">Features</h2>
                <ul className="mt-4 grid list-disc gap-2 pl-5 sm:grid-cols-2">
                  {vehicle.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <Availability vehicle={vehicle} />
          </div>
        </Container>
      </Section>
      <Section id="enquiry">
        <Container className="rounded-card border border-slate-200 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-semibold">{action.label}</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Online enquiry submission is being prepared. For now, call or
            WhatsApp us and quote stock #{vehicle.stockNumber}.
          </p>
        </Container>
      </Section>
      <Suspense fallback={null}>
        <SimilarVehicles vehicle={vehicle} />
      </Suspense>
      <Container className="pb-12">
        <Link
          href={'/used-trucks-for-sale' as Route}
          className="text-navy-600 font-semibold hover:underline"
        >
          ← Back to inventory
        </Link>
      </Container>
    </>
  )
}

async function SimilarVehicles({ vehicle }: { vehicle: Vehicle }) {
  const vehicles = await getInventoryRepository().listVehicles()
  const similar = relatedVehicles(vehicle, vehicles, 4)
  if (similar.length === 0) return null

  return (
    <Section id="similar-vehicles" tone="muted">
      <Container>
        <h2 className="mb-6 text-2xl font-semibold">
          Similar available vehicles
        </h2>
        <VehicleGrid vehicles={similar} />
      </Container>
    </Section>
  )
}

function PortableDescription({
  blocks,
}: {
  blocks: readonly PortableTextBlock[]
}) {
  if (blocks.length === 0) return null
  return (
    <div className="mt-4 space-y-3">
      {blocks.map((block, index) => {
        const text =
          block.children?.map((child) => child.text ?? '').join('') ?? ''
        if (!text) return null
        return block.style === 'h3' ? (
          <h3 key={block._key ?? index} className="text-xl font-semibold">
            {text}
          </h3>
        ) : (
          <p key={block._key ?? index}>{text}</p>
        )
      })}
    </div>
  )
}

function Availability({ vehicle }: { vehicle: Vehicle }) {
  const items = [
    vehicle.exportAvailable ? 'Available for export' : undefined,
    vehicle.ukDeliveryAvailable ? 'UK delivery available' : undefined,
    vehicle.shippingQuoteAvailable ? 'Shipping quote available' : undefined,
  ].filter((value): value is string => Boolean(value))
  if (items.length === 0) return null

  return (
    <div>
      <h2 className="text-2xl font-semibold">Buying and delivery</h2>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item}>✓ {item}</li>
        ))}
      </ul>
    </div>
  )
}

function statusAction(vehicle: Vehicle) {
  switch (vehicle.status) {
    case 'available':
      return {
        heading: 'Available',
        message: 'Contact us to discuss this vehicle.',
        label: 'Enquire About This Vehicle',
        href: '#enquiry',
      }
    case 'comingSoon':
      return {
        heading: 'Coming soon',
        message:
          'This vehicle is not yet available. Register your interest for an update.',
        label: 'Register Interest',
        href: '#enquiry',
      }
    case 'reserved':
      return {
        heading: 'Reserved',
        message:
          'This vehicle is currently reserved. Ask us about similar stock.',
        label: 'Contact Us About Similar Vehicles',
        href: '#enquiry',
      }
    case 'sold':
      return {
        heading: 'Sold',
        message:
          'This truck has sold. Browse currently available alternatives.',
        label: 'Find a Similar Vehicle',
        href: '#similar-vehicles',
      }
    case 'archived':
      return { heading: '', message: '', label: '', href: '' }
  }
}

function validSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
}

function vehicleStructuredData(vehicle: Vehicle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: vehicle.title,
    sku: vehicle.stockNumber,
    image: vehicle.images.map((image) => image.url),
    description: vehicle.shortDescription,
    brand: { '@type': 'Brand', name: vehicle.make },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'GBP',
      price: vehicle.price.priceOnApplication
        ? undefined
        : vehicle.price.amountGbp,
      availability:
        vehicle.status === 'available'
          ? 'https://schema.org/InStock'
          : vehicle.status === 'sold'
            ? 'https://schema.org/SoldOut'
            : 'https://schema.org/LimitedAvailability',
    },
  }
}

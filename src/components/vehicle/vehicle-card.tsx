import type { Route } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { PriceDisplay } from '@/components/vehicle/price-display'
import { VehicleStatusBadge } from '@/components/vehicle/vehicle-status-badge'
import { isNewIn } from '@/features/inventory/domain/catalogue'
import type { Vehicle } from '@/features/inventory/domain/vehicle'
import { classNames } from '@/lib/class-names'

type VehicleCardProps = Readonly<{
  vehicle: Vehicle
}>

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const image = vehicle.images[0]
  const specs = [
    vehicle.plateCode ?? (vehicle.year ? String(vehicle.year) : undefined),
    vehicle.transmission ? transmissionLabel(vehicle.transmission) : undefined,
    vehicle.mileageKm
      ? `${vehicle.mileageKm.toLocaleString('en-GB')} km`
      : undefined,
    vehicle.colour,
  ].filter((spec): spec is string => Boolean(spec))
  const subtitle = [vehicle.axleConfig, vehicle.bodyType]
    .filter(Boolean)
    .join(' ')

  return (
    <article className="h-full">
      <Link
        href={`/used-trucks-for-sale/${vehicle.slug}` as Route}
        className="group rounded-card shadow-card hover:shadow-card-hover flex h-full flex-col overflow-hidden border border-slate-100 bg-white transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5"
      >
        <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
          {image ? (
            <Image
              src={image.url}
              alt={image.alt || vehicle.title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className={classNames(
                'object-cover transition-transform duration-150 group-hover:scale-[1.03]',
                vehicle.status === 'sold' && 'opacity-60',
              )}
            />
          ) : (
            <VehicleImagePlaceholder />
          )}
          {vehicle.status !== 'available' ? (
            <div className="absolute top-2 left-2">
              <VehicleStatusBadge status={vehicle.status} />
            </div>
          ) : null}
          {isNewIn(vehicle) ? (
            <Badge variant="new" className="absolute top-2 right-2">
              New in
            </Badge>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h3 className="text-navy-900 line-clamp-2 text-xl font-semibold">
            {vehicle.title}
          </h3>
          {subtitle ? (
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          ) : null}
          {specs.length > 0 ? (
            <ul
              className="mt-3 flex flex-wrap gap-2"
              aria-label="Key specifications"
            >
              {specs.slice(0, 4).map((spec) => (
                <li
                  key={spec}
                  className="rounded-button bg-grey-50 px-2 py-1 text-xs text-slate-600"
                >
                  {spec}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-auto pt-5">
            <PriceDisplay price={vehicle.price} />
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <span className="text-xs text-slate-600">
                Stock #{vehicle.stockNumber}
              </span>
              <span className="text-navy-600 text-sm font-semibold">
                View details →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}

function transmissionLabel(
  value: NonNullable<Vehicle['transmission']>,
): string {
  return value === 'semiAutomatic'
    ? 'Semi-automatic'
    : `${value[0]?.toUpperCase()}${value.slice(1)}`
}

function VehicleImagePlaceholder() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 text-slate-400">
      <svg viewBox="0 0 64 40" className="w-16" aria-hidden="true">
        <path
          d="M4 8h37v24H4zM41 16h10l9 9v7H41zM13 32a6 6 0 1 0 12 0M44 32a6 6 0 1 0 12 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-sm">Image coming soon</span>
    </div>
  )
}

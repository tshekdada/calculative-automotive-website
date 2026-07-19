import type { Vehicle } from '@/features/inventory/domain/vehicle'

export type VehicleSpecification = Readonly<{
  label: string
  value: string
}>

export function vehicleSpecifications(
  vehicle: Vehicle,
): readonly VehicleSpecification[] {
  const values: readonly [string, string | number | undefined][] = [
    ['Year', vehicle.year],
    ['Plate', vehicle.plateCode],
    ['Make', vehicle.make],
    ['Model', vehicle.model],
    ['Body type', vehicle.bodyType],
    ['Axle configuration', vehicle.axleConfig],
    ['Transmission', formatToken(vehicle.transmission)],
    [
      'Mileage',
      vehicle.mileageKm
        ? `${vehicle.mileageKm.toLocaleString('en-GB')} km`
        : undefined,
    ],
    ['Colour', vehicle.colour],
    ['Registration', vehicle.registration],
    ['Fuel', formatToken(vehicle.fuelType)],
    ['Engine', vehicle.engineSize],
    ['Power', vehicle.powerHp ? `${vehicle.powerHp} hp` : undefined],
    ['Emissions', vehicle.emissionsClass],
    ['Cab', vehicle.cabType],
    [
      'Wheelbase',
      vehicle.wheelbaseMm ? `${vehicle.wheelbaseMm} mm` : undefined,
    ],
    [
      'Gross vehicle weight',
      vehicle.grossVehicleWeightTonnes
        ? `${vehicle.grossVehicleWeightTonnes} tonnes`
        : undefined,
    ],
    ['Stock number', vehicle.stockNumber],
  ]

  return values
    .filter((entry): entry is [string, string | number] => {
      const value = entry[1]
      return (
        value !== undefined && value !== null && value !== '' && value !== 0
      )
    })
    .map(([label, value]) => ({ label, value: String(value) }))
}

export function VehicleSpecifications({ vehicle }: { vehicle: Vehicle }) {
  const specifications = vehicleSpecifications(vehicle)

  return (
    <dl className="rounded-card grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2">
      {specifications.map((specification) => (
        <div key={specification.label} className="bg-white p-4">
          <dt className="text-sm font-medium text-slate-600">
            {specification.label}
          </dt>
          <dd className="tnum text-navy-900 mt-1 font-semibold">
            {specification.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function formatToken(value: string | undefined): string | undefined {
  if (!value) return undefined
  if (value === 'semiAutomatic') return 'Semi-automatic'
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}

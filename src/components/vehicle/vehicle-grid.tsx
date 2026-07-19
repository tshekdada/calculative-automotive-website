import type { Vehicle } from '@/features/inventory/domain/vehicle'

import { VehicleCard } from './vehicle-card'

type VehicleGridProps = Readonly<{
  vehicles: readonly Vehicle[]
}>

export function VehicleGrid({ vehicles }: VehicleGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  )
}

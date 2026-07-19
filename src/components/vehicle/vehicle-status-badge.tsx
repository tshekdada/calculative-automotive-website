import { Badge, type BadgeVariant } from '@/components/ui/badge'
import type { VehicleStatus } from '@/features/inventory/domain/vehicle'

const labels: Record<VehicleStatus, string> = {
  comingSoon: 'Coming soon',
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold',
  archived: 'No longer available',
}

const variants: Record<VehicleStatus, BadgeVariant> = {
  comingSoon: 'comingSoon',
  available: 'available',
  reserved: 'reserved',
  sold: 'sold',
  archived: 'neutral',
}

type VehicleStatusBadgeProps = Readonly<{
  status: VehicleStatus
}>

export function VehicleStatusBadge({ status }: VehicleStatusBadgeProps) {
  return <Badge variant={variants[status]}>{labels[status]}</Badge>
}

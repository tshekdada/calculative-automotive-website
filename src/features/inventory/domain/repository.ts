import type { Vehicle } from './vehicle'

export type InventoryRepository = Readonly<{
  listVehicles(): Promise<readonly Vehicle[]>
  getVehicleBySlug(slug: string): Promise<Vehicle | null>
}>

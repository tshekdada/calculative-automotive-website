import { Hero } from '@/components/home/hero'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { VehicleGrid } from '@/components/vehicle/vehicle-grid'
import { selectLatestVehicles } from '@/features/inventory/domain/catalogue'
import { getInventoryRepository } from '@/server/inventory'

const FEATURED_VEHICLES_LIMIT = 8

export default async function HomePage() {
  const vehicles = await getInventoryRepository().listVehicles()
  const featured = selectLatestVehicles(vehicles, FEATURED_VEHICLES_LIMIT)

  return (
    <>
      <Hero />
      <Section id="featured-vehicles" tone="muted">
        <Container>
          <h2 className="text-2xl font-semibold">Latest Trucks In Stock</h2>
          {featured.length > 0 ? (
            <div className="mt-6">
              <VehicleGrid vehicles={featured} />
            </div>
          ) : (
            <p className="mt-4 text-slate-600">
              New stock is on its way — check back soon, or contact us for
              what&rsquo;s coming in.
            </p>
          )}
        </Container>
      </Section>
    </>
  )
}

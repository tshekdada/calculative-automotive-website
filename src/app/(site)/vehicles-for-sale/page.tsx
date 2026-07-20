import type { Metadata, Route } from 'next'
import Link from 'next/link'

import { CatalogueFilters } from '@/components/catalogue/catalogue-filters'
import { CatalogueSortControl } from '@/components/catalogue/catalogue-sort'
import { MobileCatalogueFilters } from '@/components/catalogue/mobile-catalogue-filters'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Pagination } from '@/components/ui/pagination'
import { VehicleGrid } from '@/components/vehicle/vehicle-grid'
import {
  applyCatalogueQuery,
  buildFacetOptions,
  catalogueQueryString,
  parseCatalogueParams,
} from '@/features/inventory/domain/catalogue'
import { getInventoryRepository } from '@/server/inventory'

export const metadata: Metadata = {
  title: 'Vehicles For Sale',
  description:
    'Browse quality cars and trucks sourced from the UK for export to Botswana, Zimbabwe, Namibia, and South Africa.',
  alternates: { canonical: '/vehicles-for-sale' },
}

type CataloguePageProps = Readonly<{
  searchParams: Promise<Record<string, string | string[] | undefined>>
}>

export default async function CataloguePage({
  searchParams,
}: CataloguePageProps) {
  const rawParams = await searchParams
  const query = parseCatalogueParams(rawParams)
  const allVehicles = await getInventoryRepository().listVehicles()
  const result = applyCatalogueQuery(allVehicles, query)
  const facets = buildFacetOptions(allVehicles)
  const queryString = catalogueQueryString(query)

  return (
    <>
      <Section className="border-b border-slate-100 pb-8">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl">Vehicles For Sale</h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-600">
            Browse quality cars and trucks for export to Southern Africa. Search
            by make, model, body type, registration, or stock number.
          </p>
        </Container>
      </Section>
      <Section className="pt-8">
        <Container>
          <div className="mb-5 lg:hidden">
            <MobileCatalogueFilters
              key={queryString}
              facets={facets}
              query={query}
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            <aside
              className="rounded-card bg-grey-50 hidden h-fit border border-slate-100 p-5 lg:block"
              aria-label="Vehicle filters"
            >
              <CatalogueFilters
                key={queryString}
                facets={facets}
                query={query}
                idPrefix="desktop-catalogue"
              />
            </aside>
            <div>
              <div className="mb-6 flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <p aria-live="polite" className="text-navy-900 font-semibold">
                  {result.totalCount === 1
                    ? '1 vehicle found'
                    : `${result.totalCount} vehicles found`}
                </p>
                <CatalogueSortControl
                  sort={query.sort}
                  queryString={queryString}
                />
              </div>
              {result.vehicles.length > 0 ? (
                <>
                  <VehicleGrid vehicles={result.vehicles} />
                  <div className="mt-10">
                    <Pagination
                      currentPage={result.page}
                      totalPages={result.totalPages}
                      hrefForPage={(page) => {
                        const pageQuery = catalogueQueryString({
                          ...query,
                          page,
                        })
                        return `/vehicles-for-sale${pageQuery ? `?${pageQuery}` : ''}`
                      }}
                    />
                  </div>
                </>
              ) : (
                <div className="rounded-card bg-grey-50 border border-slate-200 p-8 text-center">
                  <h2 className="text-2xl font-semibold">
                    No vehicles match your filters
                  </h2>
                  <p className="mt-2 text-slate-600">
                    Clear the filters or contact us about the vehicle you need.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <Link
                      className="rounded-button bg-navy-700 px-5 py-3 font-semibold text-white"
                      href={'/vehicles-for-sale' as Route}
                    >
                      Clear filters
                    </Link>
                    <Link
                      className="rounded-button border-navy-700 text-navy-700 border px-5 py-3 font-semibold"
                      href={'/contact-us' as Route}
                    >
                      Contact us
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}

import type {
  CatalogueFacets,
  CatalogueQuery,
} from '@/features/inventory/domain/catalogue'

type CatalogueFiltersProps = Readonly<{
  facets: CatalogueFacets
  query: CatalogueQuery
  idPrefix?: string
}>

export function CatalogueFilters({
  facets,
  idPrefix = 'catalogue',
  query,
}: CatalogueFiltersProps) {
  const searchId = `${idPrefix}-search`

  return (
    <form action="/used-trucks-for-sale" className="space-y-5">
      <div>
        <label htmlFor={searchId} className="font-medium">
          Search stock
        </label>
        <input
          id={searchId}
          name="search"
          type="search"
          defaultValue={query.search}
          placeholder="e.g. Volvo FH or stock number"
          className="rounded-card mt-2 min-h-12 w-full border-[1.5px] border-slate-100 px-3.5"
        />
      </div>
      <Facet
        title="Make"
        name="make"
        options={facets.makes}
        selected={query.makes}
      />
      <Facet
        title="Body type"
        name="body"
        options={facets.bodyTypes}
        selected={query.bodyTypes}
      />
      <Facet
        title="Transmission"
        name="transmission"
        options={facets.transmissions}
        selected={query.transmissions}
      />
      <Facet
        title="Axle configuration"
        name="axle"
        options={facets.axleConfigs}
        selected={query.axleConfigs}
      />
      <div className="grid grid-cols-2 gap-3">
        <NumberFilter
          label="Year from"
          name="yearFrom"
          value={query.yearFrom}
        />
        <NumberFilter label="Year to" name="yearTo" value={query.yearTo} />
        <NumberFilter
          label="Min price"
          name="priceFrom"
          value={query.priceFrom}
        />
        <NumberFilter label="Max price" name="priceTo" value={query.priceTo} />
      </div>
      <label className="flex min-h-11 items-center gap-3">
        <input
          type="checkbox"
          name="sold"
          value="1"
          defaultChecked={query.includeRecentlySold}
          className="accent-navy-700 size-5"
        />
        Include recently sold
      </label>
      <input type="hidden" name="sort" value={query.sort} />
      <div className="grid gap-2">
        <button
          className="rounded-button bg-navy-700 min-h-12 px-5 font-semibold text-white"
          type="submit"
        >
          Apply filters
        </button>
        <Link
          href={'/used-trucks-for-sale' as Route}
          className="rounded-button border-navy-700 text-navy-700 inline-flex min-h-11 items-center justify-center border font-semibold"
        >
          Clear filters
        </Link>
      </div>
    </form>
  )
}

type FacetProps = Readonly<{
  title: string
  name: string
  options: CatalogueFacets['makes']
  selected: readonly string[]
}>

function Facet({ name, options, selected, title }: FacetProps) {
  if (options.length === 0) return null

  return (
    <fieldset>
      <legend className="text-navy-900 font-semibold">{title}</legend>
      <div className="mt-2 space-y-1">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-11 items-center gap-3"
          >
            <input
              type="checkbox"
              name={name}
              value={option.value}
              defaultChecked={selected.includes(option.value)}
              className="accent-navy-700 size-5"
            />
            <span className="flex flex-1 justify-between gap-3">
              {option.label}
              <span className="text-slate-600">{option.count}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function NumberFilter({
  label,
  name,
  value,
}: {
  label: string
  name: string
  value?: number
}) {
  return (
    <label className="text-sm font-medium">
      {label}
      <input
        type="number"
        min="1"
        name={name}
        defaultValue={value}
        className="rounded-card mt-1 min-h-11 w-full border border-slate-100 px-3"
      />
    </label>
  )
}
import type { Route } from 'next'
import Link from 'next/link'

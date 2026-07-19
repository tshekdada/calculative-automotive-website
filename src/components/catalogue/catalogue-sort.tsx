import type { CatalogueSort } from '@/features/inventory/domain/catalogue'

export function CatalogueSortControl({
  sort,
  queryString,
}: {
  sort: CatalogueSort
  queryString: string
}) {
  return (
    <form action="/used-trucks-for-sale" className="flex items-center gap-2">
      {Array.from(new URLSearchParams(queryString)).map(
        ([name, value], index) =>
          name === 'sort' || name === 'page' ? null : (
            <input
              key={`${name}-${value}-${index}`}
              type="hidden"
              name={name}
              value={value}
            />
          ),
      )}
      <label htmlFor="catalogue-sort" className="text-sm font-medium">
        Sort
      </label>
      <select
        id="catalogue-sort"
        name="sort"
        defaultValue={sort}
        className="rounded-card min-h-11 border border-slate-100 bg-white px-3"
        onChange={undefined}
      >
        <option value="newest">Latest added</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="year-desc">Year: newest first</option>
        <option value="year-asc">Year: oldest first</option>
      </select>
      <button
        type="submit"
        className="rounded-button border-navy-700 min-h-11 border px-3 font-semibold"
      >
        Update
      </button>
    </form>
  )
}

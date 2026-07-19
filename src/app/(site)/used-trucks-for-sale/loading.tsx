import { Container } from '@/components/layout/container'

export default function CatalogueLoading() {
  return (
    <Container className="py-12" aria-busy="true" aria-label="Loading vehicles">
      <div className="h-10 w-72 animate-pulse rounded bg-slate-100" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="rounded-card overflow-hidden border border-slate-100"
          >
            <div className="aspect-4/3 animate-pulse bg-slate-100" />
            <div className="space-y-3 p-4">
              <div className="h-6 animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
              <div className="h-6 w-1/3 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </Container>
  )
}

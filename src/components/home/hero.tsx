import { ButtonLink } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:py-24">
      <h1 className="text-3xl font-bold sm:text-4xl">Calculative Automotive</h1>
      <p className="mt-4 text-lg text-slate-600">
        Quality cars and trucks, sourced from the UK for export to Botswana,
        Zimbabwe, Namibia, and South Africa.
      </p>
      <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <ButtonLink href="/vehicles-for-sale" className="w-full sm:w-auto">
          View Vehicles
        </ButtonLink>
        <ButtonLink
          href="#featured-vehicles"
          variant="secondary"
          className="w-full sm:w-auto"
        >
          Featured Vehicles
        </ButtonLink>
      </div>
    </section>
  )
}

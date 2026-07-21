import Image from 'next/image'

import { ButtonLink } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-black text-white md:min-h-[660px]">
      <Image
        src="/images/home/calculative-automotive-hero.png"
        alt="Premium SUV on a coastal road"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center md:object-[60%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 via-45% to-black/10" />
      <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-black via-black/70 to-transparent md:w-3/4" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-7xl items-center px-4 py-12 sm:px-6 md:min-h-[660px] lg:px-8">
        <div className="max-w-3xl bg-black/35 p-5 backdrop-blur-[1px] sm:p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-white uppercase sm:text-sm sm:tracking-[0.24em]">
            UK vehicles for Southern Africa
          </p>
          <h1 className="mt-4 text-4xl leading-tight font-bold text-balance sm:text-5xl lg:text-6xl">
            Find Your Next Car or Truck with Confidence
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white">
            Quality vehicles. Honest pricing. Reliable service.
          </p>
          <p className="mt-4 max-w-2xl leading-7 text-white">
            At Calculative Automotive, we source and supply carefully selected
            cars and trucks from the UK to Botswana and across Southern Africa,
            giving you value, reliability, and peace of mind.
          </p>
          <div className="mt-8 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row">
            <ButtonLink href="/vehicles-for-sale" className="w-full sm:w-auto">
              View Vehicles
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

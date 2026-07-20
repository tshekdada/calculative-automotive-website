import type { Route } from 'next'
import Link from 'next/link'

export default function VehicleNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">This vehicle is no longer listed</h1>
      <p className="mt-3 text-slate-600">
        It may have been removed or the address may be incorrect.
      </p>
      <Link
        href={'/vehicles-for-sale' as Route}
        className="rounded-button bg-navy-700 mt-6 inline-flex min-h-12 items-center px-6 font-semibold text-white"
      >
        Browse current vehicles
      </Link>
    </div>
  )
}

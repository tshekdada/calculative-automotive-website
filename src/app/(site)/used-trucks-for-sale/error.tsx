'use client'

import { Button } from '@/components/ui/button'

export default function CatalogueError({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">We could not load the trucks</h1>
      <p className="mt-3 text-slate-600">
        Please try again. You can still call us using the number in the header.
      </p>
      <Button className="mt-6" onClick={reset}>
        Try again
      </Button>
    </div>
  )
}

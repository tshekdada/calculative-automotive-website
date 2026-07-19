'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import type {
  CatalogueFacets,
  CatalogueQuery,
} from '@/features/inventory/domain/catalogue'

import { CatalogueFilters } from './catalogue-filters'

type MobileCatalogueFiltersProps = Readonly<{
  facets: CatalogueFacets
  query: CatalogueQuery
}>

export function MobileCatalogueFilters({
  facets,
  query,
}: MobileCatalogueFiltersProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    sheetRef.current?.querySelector<HTMLElement>('button, input')?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="rounded-button bg-navy-700 flex min-h-12 w-full items-center justify-between px-5 font-semibold text-white lg:hidden"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span>Filters</span>
        <span aria-hidden="true">☰</span>
      </button>
      {open
        ? createPortal(
            <div className="fixed inset-0 z-[100] h-dvh w-screen lg:hidden">
              <button
                type="button"
                className="mobile-menu-backdrop bg-navy-900/65 absolute inset-0"
                aria-label="Close filters"
                onClick={() => setOpen(false)}
              />
              <div
                ref={sheetRef}
                role="dialog"
                aria-modal="true"
                aria-label="Vehicle filters"
                className="mobile-menu-sheet sm:rounded-l-sheet absolute inset-y-0 right-0 flex h-dvh w-full flex-col bg-white sm:max-w-md"
              >
                <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-3">
                  <h2 className="text-xl font-semibold">Filters</h2>
                  <button
                    type="button"
                    className="rounded-button inline-flex size-11 items-center justify-center text-3xl"
                    aria-label="Close filters"
                    onClick={() => {
                      setOpen(false)
                      triggerRef.current?.focus()
                    }}
                  >
                    ×
                  </button>
                </div>
                <div className="bg-grey-50 flex-1 overflow-y-auto overscroll-contain p-5">
                  <CatalogueFilters
                    facets={facets}
                    query={query}
                    idPrefix="mobile-catalogue"
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}

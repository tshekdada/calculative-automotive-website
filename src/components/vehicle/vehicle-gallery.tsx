'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import type { VehicleImage } from '@/features/inventory/domain/vehicle'
import { classNames } from '@/lib/class-names'

type VehicleGalleryProps = Readonly<{
  images: readonly VehicleImage[]
  title: string
}>

export function VehicleGallery({ images, title }: VehicleGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) => wrap(index - 1, images.length))
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) => wrap(index + 1, images.length))
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [images.length])

  if (images.length === 0) {
    return (
      <div className="rounded-card flex aspect-4/3 items-center justify-center bg-slate-100 text-slate-600">
        Images coming soon
      </div>
    )
  }

  const activeImage = images[activeIndex] ?? images[0]
  if (!activeImage) return null

  function move(offset: number) {
    setActiveIndex((index) => wrap(index + offset, images.length))
  }

  return (
    <div>
      <div className="rounded-card relative aspect-4/3 overflow-hidden bg-slate-100">
        <button
          type="button"
          className="absolute inset-0 z-10 cursor-zoom-in"
          aria-label={`Open image ${activeIndex + 1} of ${images.length} in full screen`}
          onClick={() => dialogRef.current?.showModal()}
        />
        <Image
          src={activeImage.url}
          alt={activeImage.alt || `${title}, image ${activeIndex + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />
        <GalleryControls
          activeIndex={activeIndex}
          count={images.length}
          onPrevious={() => move(-1)}
          onNext={() => move(1)}
        />
      </div>
      {images.length > 1 ? (
        <div
          className="mt-3 flex gap-2 overflow-x-auto pb-2"
          aria-label="Vehicle image thumbnails"
        >
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              className={classNames(
                'rounded-button relative aspect-4/3 w-24 shrink-0 overflow-hidden border-2',
                index === activeIndex
                  ? 'border-navy-600'
                  : 'border-transparent',
              )}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            >
              <Image
                src={image.url}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
      <dialog
        ref={dialogRef}
        className="bg-navy-900 backdrop:bg-navy-900/90 m-auto h-screen w-screen max-w-none p-4 text-white open:flex open:items-center open:justify-center"
        aria-label={`${title} image gallery`}
      >
        <button
          type="button"
          className="rounded-button text-navy-900 absolute top-4 right-4 z-20 inline-flex size-11 items-center justify-center bg-white"
          aria-label="Close full-screen gallery"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        <div className="relative h-[85vh] w-full">
          <Image
            src={activeImage.url}
            alt={activeImage.alt || `${title}, image ${activeIndex + 1}`}
            fill
            sizes="100vw"
            className="object-contain"
          />
          <GalleryControls
            activeIndex={activeIndex}
            count={images.length}
            onPrevious={() => move(-1)}
            onNext={() => move(1)}
          />
        </div>
      </dialog>
    </div>
  )
}

type GalleryControlsProps = Readonly<{
  activeIndex: number
  count: number
  onPrevious: () => void
  onNext: () => void
}>

function GalleryControls({
  activeIndex,
  count,
  onNext,
  onPrevious,
}: GalleryControlsProps) {
  return (
    <>
      <span className="rounded-button bg-navy-900/80 absolute right-3 bottom-3 z-20 px-3 py-1 text-sm text-white">
        {activeIndex + 1} / {count}
      </span>
      {count > 1 ? (
        <>
          <button
            type="button"
            className="rounded-button text-navy-900 absolute top-1/2 left-3 z-20 inline-flex size-11 -translate-y-1/2 items-center justify-center bg-white/90 text-2xl"
            aria-label="Previous image"
            onClick={onPrevious}
          >
            ‹
          </button>
          <button
            type="button"
            className="rounded-button text-navy-900 absolute top-1/2 right-3 z-20 inline-flex size-11 -translate-y-1/2 items-center justify-center bg-white/90 text-2xl"
            aria-label="Next image"
            onClick={onNext}
          >
            ›
          </button>
        </>
      ) : null}
    </>
  )
}

function wrap(index: number, length: number): number {
  if (length === 0) return 0
  return (index + length) % length
}

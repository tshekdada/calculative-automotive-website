import type { HTMLAttributes } from 'react'

import { classNames } from '@/lib/class-names'

export type BadgeVariant =
  'neutral' | 'available' | 'reserved' | 'sold' | 'new' | 'comingSoon'

const variants: Record<BadgeVariant, string> = {
  neutral: 'border border-slate-200 bg-grey-50 text-navy-900',
  available: 'bg-green-50 text-green-700',
  reserved: 'bg-orange-50 text-orange-700',
  sold: 'bg-red-700 text-white',
  new: 'bg-amber-500 text-navy-900',
  comingSoon: 'bg-slate-100 text-navy-700',
}

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
}

export function Badge({
  className,
  variant = 'neutral',
  ...props
}: BadgeProps) {
  return (
    <span
      className={classNames(
        'rounded-button inline-flex px-2.5 py-1 text-xs leading-tight font-semibold tracking-[0.04em] uppercase',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}

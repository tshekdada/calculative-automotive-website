import type { HTMLAttributes } from 'react'

import { classNames } from '@/lib/class-names'

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={classNames(
        'rounded-card shadow-card border border-slate-100 bg-white',
        className,
      )}
      {...props}
    />
  )
}

import type { HTMLAttributes } from 'react'

import { classNames } from '@/lib/class-names'

type SectionProps = HTMLAttributes<HTMLElement> & {
  tone?: 'default' | 'muted' | 'dark'
}

const tones = {
  default: 'bg-white text-navy-900',
  muted: 'bg-grey-50 text-navy-900',
  dark: 'bg-navy-900 text-white',
}

export function Section({
  className,
  tone = 'default',
  ...props
}: SectionProps) {
  return (
    <section
      className={classNames('py-12 md:py-16', tones[tone], className)}
      {...props}
    />
  )
}

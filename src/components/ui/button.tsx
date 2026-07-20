import type { Route } from 'next'
import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { classNames } from '@/lib/class-names'

export type ButtonVariant =
  'primary' | 'secondary' | 'ghost' | 'whatsapp' | 'destructive'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-navy-700 text-white hover:bg-navy-600',
  secondary:
    'border-[1.5px] border-navy-700 bg-white text-navy-700 hover:bg-grey-50',
  ghost: 'bg-transparent text-navy-600 hover:underline',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-dark',
  destructive: 'bg-transparent text-red-700 hover:bg-red-50',
}

export function buttonClassName(
  variant: ButtonVariant = 'primary',
  className?: string,
): string {
  return classNames(
    'inline-flex min-h-12 items-center justify-center gap-2 rounded-button px-6 py-3 text-center text-base font-semibold leading-tight transition-[color,background-color,box-shadow] duration-150 disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    className,
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  loading?: boolean
}

export function Button({
  children,
  className,
  disabled,
  loading = false,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner /> : children}
    </button>
  )
}

type ButtonLinkProps = Readonly<{
  href: string
  children: ReactNode
  variant?: ButtonVariant
  className?: string
  external?: boolean
  ariaLabel?: string
  onClick?: () => void
}>

export function ButtonLink({
  ariaLabel,
  children,
  className,
  external = false,
  href,
  onClick,
  variant = 'primary',
}: ButtonLinkProps) {
  const props = {
    className: buttonClassName(variant, className),
    'aria-label': ariaLabel,
    onClick,
  }

  return external ? (
    <a href={href} {...props}>
      {children}
    </a>
  ) : (
    <Link href={href as Route} {...props}>
      {children}
    </Link>
  )
}

export function Spinner() {
  return (
    <>
      <span
        className="size-5 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
        aria-hidden="true"
      />
      <span>Sending…</span>
    </>
  )
}

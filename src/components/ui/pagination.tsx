import type { Route } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { classNames } from '@/lib/class-names'

type PaginationProps = Readonly<{
  currentPage: number
  totalPages: number
  hrefForPage: (page: number) => string
}>

export function Pagination({
  currentPage,
  hrefForPage,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = pageWindow(currentPage, totalPages)

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <PageLink
        href={hrefForPage(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        rel="prev"
      >
        Previous
      </PageLink>
      {pages.map((page, index) =>
        page === 'ellipsis' ? (
          <span key={`ellipsis-${index}`} className="px-2" aria-hidden="true">
            …
          </span>
        ) : (
          <PageLink
            key={page}
            href={hrefForPage(page)}
            current={page === currentPage}
          >
            {page}
          </PageLink>
        ),
      )}
      <PageLink
        href={hrefForPage(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        rel="next"
      >
        Next
      </PageLink>
    </nav>
  )
}

type PageLinkProps = Readonly<{
  href: string
  children: ReactNode
  current?: boolean
  disabled?: boolean
  rel?: 'prev' | 'next'
}>

function PageLink({
  children,
  current = false,
  disabled = false,
  href,
  rel,
}: PageLinkProps) {
  const className = classNames(
    'inline-flex min-h-11 min-w-11 items-center justify-center rounded-button border border-slate-200 px-3 font-semibold',
    current && 'border-navy-700 bg-navy-700 text-white',
    disabled && 'pointer-events-none opacity-40',
  )

  return (
    <Link
      href={href as Route}
      className={className}
      aria-current={current ? 'page' : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      rel={rel}
    >
      {children}
    </Link>
  )
}

function pageWindow(
  currentPage: number,
  totalPages: number,
): readonly (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = new Set([
    1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ])
  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b)
  const result: (number | 'ellipsis')[] = []

  sorted.forEach((page, index) => {
    const previous = sorted[index - 1]
    if (previous !== undefined && page - previous > 1) result.push('ellipsis')
    result.push(page)
  })

  return result
}

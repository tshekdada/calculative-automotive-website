import type { Route } from 'next'
import Link from 'next/link'

type Breadcrumb = Readonly<{ label: string; href?: string }>

type BreadcrumbsProps = Readonly<{
  items: readonly Breadcrumb[]
}>

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        {items.map((item, index) => {
          const current = index === items.length - 1

          return (
            <li
              key={`${item.label}-${item.href ?? 'current'}`}
              className="flex items-center gap-2"
            >
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href && !current ? (
                <Link
                  href={item.href as Route}
                  className="hover:text-navy-700 hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={current ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

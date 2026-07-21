'use client'

import { useId, useState } from 'react'

import { PortableText } from '@/components/content/portable-text'
import type { Faq, FaqCategory } from '@/features/faqs/domain/faq'
import { classNames } from '@/lib/class-names'

type FaqAccordionProps = Readonly<{
  categories: readonly FaqCategory[]
}>

export function FaqAccordion({ categories }: FaqAccordionProps) {
  return (
    <div className="space-y-10">
      {categories.map((category) => (
        <div key={category.title}>
          <h2 className="text-2xl font-semibold">{category.title}</h2>
          <div className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200">
            {category.faqs.map((faq) => (
              <FaqItem key={faq.anchor ?? faq.question} faq={faq} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function FaqItem({ faq }: { faq: Faq }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div id={faq.anchor} className="scroll-mt-24 py-4">
      <button
        type="button"
        className="text-navy-900 flex min-h-11 w-full items-center justify-between gap-4 text-left font-semibold"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{faq.question}</span>
        <span
          aria-hidden="true"
          className={classNames(
            'shrink-0 transition-transform duration-200',
            open && 'rotate-180',
          )}
        >
          ▾
        </span>
      </button>
      {open ? (
        <div id={panelId} className="mt-3 text-slate-600">
          <PortableText content={faq.answer} />
        </div>
      ) : null}
    </div>
  )
}

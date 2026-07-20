import type { PortableTextBlock } from '@/lib/sanity/portable-text'

export type Faq = Readonly<{
  question: string
  answer: readonly PortableTextBlock[]
  anchor?: string
}>

export type FaqCategory = Readonly<{
  title: string
  faqs: readonly Faq[]
}>

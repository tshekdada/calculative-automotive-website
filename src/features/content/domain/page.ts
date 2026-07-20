import type { PortableTextContent } from '@/lib/sanity/portable-text'

export type ContentPage = Readonly<{
  title: string
  slug: string
  body: PortableTextContent
  updatedAt?: string
}>

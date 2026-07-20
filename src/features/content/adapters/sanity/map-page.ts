import { z } from 'zod'

import { portableTextContentSchema } from '@/lib/sanity/portable-text'

import type { ContentPage } from '../../domain/page'

const pageDocumentSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  body: portableTextContentSchema,
  updatedAt: z.string().optional(),
})

export function parsePageDocument(data: unknown): ContentPage | null {
  if (data === null || data === undefined) {
    return null
  }

  const document = pageDocumentSchema.parse(data)

  return {
    title: document.title,
    slug: document.slug,
    body: document.body,
    updatedAt: document.updatedAt,
  }
}

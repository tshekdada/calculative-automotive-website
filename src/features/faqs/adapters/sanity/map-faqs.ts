import { z } from 'zod'

import { portableTextBlocksOnlySchema } from '@/lib/sanity/portable-text'

import type { FaqCategory } from '../../domain/faq'

const faqSchema = z.object({
  question: z.string().min(1),
  answer: portableTextBlocksOnlySchema,
  anchor: z
    .string()
    .nullish()
    .transform((value) => value ?? undefined),
})

const faqCategoryDocumentSchema = z.object({
  title: z.string().min(1),
  faqs: z
    .array(faqSchema)
    .nullish()
    .transform((value) => value ?? []),
})

const faqCategoriesSchema = z
  .array(faqCategoryDocumentSchema)
  .nullish()
  .transform((value) => value ?? [])

export function parseFaqCategories(data: unknown): readonly FaqCategory[] {
  return faqCategoriesSchema.parse(data)
}

import { defineQuery } from 'next-sanity'

import type { FaqsRepository } from '../../domain/repository'
import { parseFaqCategories } from './map-faqs'

export type SanityFetch = (
  query: string,
  params?: Record<string, unknown>,
) => Promise<unknown>

export const faqCategoriesQuery = defineQuery(
  `*[_type == "faqCategory"] | order(order asc){
    title,
    "faqs": *[
      _type == "faq" &&
      references(^._id) &&
      !(_id in path("drafts.**")) &&
      published != false
    ] | order(order asc){
      question,
      answer,
      "anchor": anchor.current
    }
  }`,
)

export function createSanityFaqsRepository(fetch: SanityFetch): FaqsRepository {
  return {
    async listFaqCategories() {
      return parseFaqCategories(await fetch(faqCategoriesQuery))
    },
  }
}

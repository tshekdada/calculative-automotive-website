import type { FaqCategory } from './faq'

export type FaqsRepository = Readonly<{
  listFaqCategories(): Promise<readonly FaqCategory[]>
}>

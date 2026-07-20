import type { ContentPage } from './page'

export type ContentRepository = Readonly<{
  getPageBySlug(slug: string): Promise<ContentPage | null>
}>

import { defineQuery } from 'next-sanity'

import type { ContentRepository } from '../../domain/repository'
import { parsePageDocument } from './map-page'

export type SanityFetch = (
  query: string,
  params?: Record<string, unknown>,
) => Promise<unknown>

export const pageBySlugQuery = defineQuery(
  `*[_type == "page" && !(_id in path("drafts.**")) && slug.current == $slug][0]{
    title,
    "slug": slug.current,
    "updatedAt": _updatedAt,
    body[]{
      ...,
      _type == "image" && !defined(asset) => null,
      _type == "image" => { "url": asset->url, "alt": coalesce(alt, "") }
    }
  }`,
)

export function createSanityContentRepository(
  fetch: SanityFetch,
): ContentRepository {
  return {
    async getPageBySlug(slug) {
      const document = await fetch(pageBySlugQuery, { slug })
      return parsePageDocument(document)
    },
  }
}

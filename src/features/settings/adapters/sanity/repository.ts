import { defineQuery } from 'next-sanity'

import type { SiteSettings } from '../../domain/site-settings'
import { parseSiteSettingsDocument } from './map-settings'

export type SanityFetch = (
  query: string,
  params?: Record<string, unknown>,
) => Promise<unknown>

export const siteSettingsQuery = defineQuery(
  `*[_type == "siteSettings"][0]{
    businessName,
    phone,
    whatsappNumber,
    email,
    addressLines,
    openingHours,
    appointmentNotice,
    socialLinks,
    shippingDestinations,
    organisationLegalName,
    vatNumber,
    companyRegNumber,
    footerText,
    sellHeading,
    sellProposition,
    sellAcceptedTypes,
    sellConfirmationMessage,
    requestHeading,
    requestIntro,
    requestConfirmationMessage
  }`,
)

export function createSanitySettingsReader(fetch: SanityFetch) {
  return {
    async getSiteSettings(): Promise<SiteSettings | null> {
      return parseSiteSettingsDocument(await fetch(siteSettingsQuery))
    },
  }
}

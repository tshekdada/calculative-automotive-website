import { z } from 'zod'

import { portableTextBlocksOnlySchema } from '@/lib/sanity/portable-text'
import type { SiteSettings } from '../../domain/site-settings'

const optionalString = z
  .string()
  .nullish()
  .transform((value) => value ?? undefined)

const settingsDocumentSchema = z.object({
  businessName: optionalString,
  phone: optionalString,
  whatsappNumber: optionalString,
  email: optionalString,
  addressLines: z
    .array(z.string())
    .nullish()
    .transform((value) => value ?? []),
  openingHours: optionalString,
  appointmentNotice: optionalString,
  socialLinks: z
    .object({ facebook: optionalString, linkedin: optionalString })
    .nullish()
    .transform(
      (value): { facebook?: string; linkedin?: string } => value ?? {},
    ),
  shippingDestinations: z
    .array(z.object({ country: z.string(), flag: optionalString }))
    .nullish()
    .transform((value) => value ?? []),
  organisationLegalName: optionalString,
  vatNumber: optionalString,
  companyRegNumber: optionalString,
  footerText: optionalString,
  sellHeading: optionalString,
  sellProposition: portableTextBlocksOnlySchema,
  sellAcceptedTypes: z
    .array(z.string())
    .nullish()
    .transform((value) => value ?? []),
  sellConfirmationMessage: optionalString,
  requestHeading: optionalString,
  requestIntro: portableTextBlocksOnlySchema,
  requestConfirmationMessage: optionalString,
})

function toWhatsAppHref(number: string | undefined): string | undefined {
  if (!number) {
    return undefined
  }

  // "+44 (0) 7827 342 388" becomes 447827342388: drop the domestic "(0)" then all
  // remaining non-digits.
  const digits = number.replace(/\(0\)/g, '').replace(/\D/g, '')

  return digits ? `https://wa.me/${digits}` : undefined
}

export function parseSiteSettingsDocument(data: unknown): SiteSettings | null {
  if (data === null || data === undefined) {
    return null
  }

  const document = settingsDocumentSchema.parse(data)

  return {
    businessName: document.businessName,
    phone: document.phone,
    whatsappNumber: document.whatsappNumber,
    whatsappHref: toWhatsAppHref(document.whatsappNumber),
    email: document.email,
    addressLines: document.addressLines,
    openingHours: document.openingHours,
    appointmentNotice: document.appointmentNotice,
    socialLinks: {
      facebook: document.socialLinks.facebook,
      linkedin: document.socialLinks.linkedin,
    },
    shippingDestinations: document.shippingDestinations,
    organisationLegalName: document.organisationLegalName,
    vatNumber: document.vatNumber,
    companyRegNumber: document.companyRegNumber,
    footerText: document.footerText,
    sellHeading: document.sellHeading,
    sellProposition: document.sellProposition,
    sellAcceptedTypes: document.sellAcceptedTypes,
    sellConfirmationMessage: document.sellConfirmationMessage,
    requestHeading: document.requestHeading,
    requestIntro: document.requestIntro,
    requestConfirmationMessage: document.requestConfirmationMessage,
  }
}

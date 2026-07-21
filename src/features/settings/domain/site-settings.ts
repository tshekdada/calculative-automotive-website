import type { PortableTextBlock } from '@/lib/sanity/portable-text'

export type SocialLinks = Readonly<{
  facebook?: string
  linkedin?: string
}>

export type ShippingDestination = Readonly<{
  country: string
  flag?: string
}>

export type SiteSettings = Readonly<{
  businessName?: string
  phone?: string
  whatsappNumber?: string
  /** `https://wa.me/…` link derived from the WhatsApp number. */
  whatsappHref?: string
  email?: string
  addressLines: readonly string[]
  openingHours?: string
  appointmentNotice?: string
  socialLinks: SocialLinks
  shippingDestinations: readonly ShippingDestination[]
  organisationLegalName?: string
  vatNumber?: string
  companyRegNumber?: string
  footerText?: string
  sellHeading?: string
  sellProposition: readonly PortableTextBlock[]
  sellAcceptedTypes: readonly string[]
  sellConfirmationMessage?: string
  requestHeading?: string
  requestIntro: readonly PortableTextBlock[]
  requestConfirmationMessage?: string
}>

import { faq, faqCategory } from './faq'
import { page } from './page'
import { siteSettings } from './site-settings'
import { bodyType, make } from './taxonomies'
import { testimonial } from './testimonial'
import { vehicle } from './vehicle'

export const schemaTypes = [
  vehicle,
  make,
  bodyType,
  faqCategory,
  faq,
  testimonial,
  page,
  siteSettings,
]

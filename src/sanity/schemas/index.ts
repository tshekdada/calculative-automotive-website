import { faq, faqCategory } from './faq'
import { page } from './page'
import { siteSettings } from './site-settings'
import {
  bodyType,
  commercialVehicleType,
  make,
  vehicleCategory,
} from './taxonomies'
import { testimonial } from './testimonial'
import { vehicle } from './vehicle'

export const schemaTypes = [
  vehicle,
  make,
  bodyType,
  vehicleCategory,
  commercialVehicleType,
  faqCategory,
  faq,
  testimonial,
  page,
  siteSettings,
]

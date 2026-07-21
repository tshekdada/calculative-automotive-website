import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { getClientEnvironment } from '@/lib/env/client'

import { schemaTypes } from './schemas'
import { structure } from './structure'

const environment = getClientEnvironment()

const controlledPageTemplates = [
  {
    id: 'page-about-us',
    title: 'About Us page',
    schemaType: 'page',
    value: {
      pageType: 'about',
      title: 'About Us',
      slug: { _type: 'slug', current: 'about-us' },
      body: [],
    },
  },
  {
    id: 'page-privacy-policy',
    title: 'Privacy Policy page',
    schemaType: 'page',
    value: {
      pageType: 'privacyPolicy',
      title: 'Privacy Policy',
      slug: { _type: 'slug', current: 'privacy-policy' },
      body: [],
    },
  },
  {
    id: 'page-cookie-policy',
    title: 'Cookie Policy page',
    schemaType: 'page',
    value: {
      pageType: 'cookiePolicy',
      title: 'Cookie Policy',
      slug: { _type: 'slug', current: 'cookie-policy' },
      body: [],
    },
  },
  {
    id: 'page-terms-and-conditions',
    title: 'Terms & Conditions page',
    schemaType: 'page',
    value: {
      pageType: 'termsConditions',
      title: 'Terms & Conditions',
      slug: { _type: 'slug', current: 'terms-and-conditions' },
      body: [],
    },
  },
]

export const sanityConfig = defineConfig({
  name: 'calculative-automotive',
  title: 'Calculative Automotive',
  basePath: '/studio',
  projectId: environment.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: environment.NEXT_PUBLIC_SANITY_DATASET,
  plugins: [
    structureTool({ structure }),
    ...(process.env.NODE_ENV === 'development' ? [visionTool()] : []),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...controlledPageTemplates,
      ...templates.filter(
        (template) =>
          template.schemaType !== 'siteSettings' &&
          template.schemaType !== 'page',
      ),
    ],
  },
  document: {
    actions: (actions, context) =>
      context.schemaType === 'siteSettings'
        ? actions.filter(
            (action) =>
              action.action !== 'delete' && action.action !== 'duplicate',
          )
        : actions,
  },
})

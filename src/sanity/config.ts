import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { getClientEnvironment } from '@/lib/env/client'

import { schemaTypes } from './schemas'
import { structure } from './structure'

const environment = getClientEnvironment()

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
    templates: (templates) =>
      templates.filter((template) => template.schemaType !== 'siteSettings'),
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

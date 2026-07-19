import 'server-only'

import { z } from 'zod'

const serverEnvironmentSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  SANITY_API_READ_TOKEN: z.string().min(1).optional(),
  SANITY_REVALIDATE_SECRET: z.string().min(1).optional(),
})

export type ServerEnvironment = z.infer<typeof serverEnvironmentSchema>

let cachedEnvironment: ServerEnvironment | undefined

export function getServerEnvironment(
  environment?: Record<string, string | undefined>,
): ServerEnvironment {
  if (environment) {
    return serverEnvironmentSchema.parse({
      NODE_ENV: environment.NODE_ENV,
      SANITY_API_READ_TOKEN: environment.SANITY_API_READ_TOKEN,
      SANITY_REVALIDATE_SECRET: environment.SANITY_REVALIDATE_SECRET,
    })
  }

  cachedEnvironment ??= serverEnvironmentSchema.parse({
    NODE_ENV: process.env.NODE_ENV,
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN || undefined,
    SANITY_REVALIDATE_SECRET: process.env.SANITY_REVALIDATE_SECRET || undefined,
  })

  return cachedEnvironment
}

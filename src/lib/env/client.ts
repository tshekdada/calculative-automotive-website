import { z } from 'zod'

const clientEnvironmentSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url(),
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().min(1),
  NEXT_PUBLIC_SANITY_DATASET: z.string().regex(/^[a-z0-9][a-z0-9_-]*$/),
  NEXT_PUBLIC_SANITY_API_VERSION: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .default('2026-07-01'),
})

export type ClientEnvironment = z.infer<typeof clientEnvironmentSchema>

// Values must be read as literal process.env.NEXT_PUBLIC_* expressions:
// the bundler inlines those into client code, while dynamic access on the
// process.env object is empty in the browser.
const defaultEnvironment: Record<string, string | undefined> = {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
  NEXT_PUBLIC_SANITY_API_VERSION: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
}

export function getClientEnvironment(
  environment: Record<string, string | undefined> = defaultEnvironment,
): ClientEnvironment {
  return clientEnvironmentSchema.parse({
    NEXT_PUBLIC_APP_URL: environment.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SANITY_PROJECT_ID: environment.NEXT_PUBLIC_SANITY_PROJECT_ID,
    NEXT_PUBLIC_SANITY_DATASET: environment.NEXT_PUBLIC_SANITY_DATASET,
    NEXT_PUBLIC_SANITY_API_VERSION: environment.NEXT_PUBLIC_SANITY_API_VERSION,
  })
}

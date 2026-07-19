import { z } from 'zod'

const clientEnvironmentSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url(),
})

export type ClientEnvironment = z.infer<typeof clientEnvironmentSchema>

export function getClientEnvironment(
  environment: Record<string, string | undefined> = process.env,
): ClientEnvironment {
  return clientEnvironmentSchema.parse({
    NEXT_PUBLIC_APP_URL: environment.NEXT_PUBLIC_APP_URL,
  })
}

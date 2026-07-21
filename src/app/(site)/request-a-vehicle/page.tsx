import type { Metadata } from 'next'

import { PortableText } from '@/components/content/portable-text'
import {
  CheckboxField,
  TextField,
  TextareaField,
} from '@/components/forms/field'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'Request a Vehicle',
  description:
    "Can't find what you're looking for? Tell us the make, model, year, and your budget.",
  alternates: { canonical: '/request-a-vehicle' },
}

export default async function RequestAVehiclePage() {
  const settings = await getSiteSettings()

  return (
    <>
      <Section className="pb-8">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            {settings?.requestHeading ?? 'Request a Vehicle'}
          </h1>
          {settings && settings.requestIntro.length > 0 ? (
            <div className="mt-4 text-lg text-slate-600">
              <PortableText content={settings.requestIntro} />
            </div>
          ) : (
            <p className="mt-4 text-lg text-slate-600">
              Tell us the make, model, year, and your budget, and our team will
              source the right vehicle for you.
            </p>
          )}
        </Container>
      </Section>
      <Section tone="muted">
        <Container className="max-w-2xl">
          <form className="space-y-5" aria-describedby="request-form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="request-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="request-email"
                name="email"
                type="email"
                label="Email"
                required
              />
            </div>
            <TextField
              id="request-phone"
              name="phone"
              type="tel"
              label="Phone (optional)"
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <TextField id="request-make" name="make" label="Make" required />
              <TextField
                id="request-model"
                name="model"
                label="Model"
                required
              />
              <TextField id="request-year" name="year" label="Year (approx.)" />
            </div>
            <TextField id="request-budget" name="budget" label="Budget (GBP)" />
            <TextareaField
              id="request-notes"
              name="notes"
              label="Anything else we should know?"
              hint="Body type, mileage, must-have features."
            />
            <CheckboxField
              id="request-consent"
              name="consent"
              label="I agree to be contacted about this request."
              required
            />
            <div>
              <Button type="submit" disabled>
                Send Request
              </Button>
              <p
                id="request-form-status"
                className="mt-2 text-sm text-slate-600"
              >
                Online submission is coming soon. Please contact us directly in
                the meantime.
              </p>
            </div>
          </form>
        </Container>
      </Section>
    </>
  )
}

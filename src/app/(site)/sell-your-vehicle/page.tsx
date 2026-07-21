import type { Metadata } from 'next'

import { PortableText } from '@/components/content/portable-text'
import {
  CheckboxField,
  SelectField,
  TextField,
  TextareaField,
} from '@/components/forms/field'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button, ButtonLink } from '@/components/ui/button'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'Sell Your Vehicle',
  description:
    'Sell your car, truck, trailer or plant to Calculative Automotive.',
  alternates: { canonical: '/sell-your-vehicle' },
}

export default async function SellYourVehiclePage() {
  const settings = await getSiteSettings()

  return (
    <>
      <Section className="pb-8">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            {settings?.sellHeading ?? 'Sell Your Vehicle'}
          </h1>
          {settings && settings.sellProposition.length > 0 ? (
            <div className="mt-4 text-lg text-slate-600">
              <PortableText content={settings.sellProposition} />
            </div>
          ) : null}
          {settings && settings.sellAcceptedTypes.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {settings.sellAcceptedTypes.map((type) => (
                <li
                  key={type}
                  className="rounded-button bg-grey-50 text-navy-900 border border-slate-200 px-3 py-1 text-sm font-semibold"
                >
                  {type}
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </Section>
      <Section tone="muted">
        <Container className="max-w-2xl">
          <form className="space-y-5" aria-describedby="sell-form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="sell-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="sell-company"
                name="company"
                label="Company (optional)"
              />
            </div>
            <TextField
              id="sell-email"
              name="email"
              type="email"
              label="Email"
              required
            />
            <TextField
              id="sell-phone"
              name="phone"
              type="tel"
              label="Telephone"
              required
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <TextField id="sell-make" name="make" label="Make" required />
              <TextField id="sell-model" name="model" label="Model" required />
              <TextField id="sell-year" name="year" label="Year" required />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="sell-mileage"
                name="mileage"
                label="Mileage (km)"
              />
              <SelectField id="sell-gearbox" name="gearbox" label="Gearbox">
                <option value="manual">Manual</option>
                <option value="automatic">Automatic</option>
              </SelectField>
            </div>
            <TextareaField
              id="sell-notes"
              name="notes"
              label="Anything else we should know?"
              hint="Condition, service history, photos you can share separately."
            />
            <CheckboxField
              id="sell-consent"
              name="consent"
              label="I agree to be contacted about this vehicle."
              required
            />
            <div>
              <Button type="submit" disabled>
                Get a Price For Your Vehicle
              </Button>
              <p id="sell-form-status" className="mt-2 text-sm text-slate-600">
                Online submission is coming soon. For now, call or WhatsApp us.
                Details are below.
              </p>
            </div>
          </form>
        </Container>
      </Section>
      <Section>
        <Container className="rounded-card flex flex-wrap items-center justify-between gap-4 border border-slate-200 p-6 md:p-8">
          <div>
            <h2 className="text-2xl font-semibold">Prefer to talk?</h2>
            <p className="mt-1 text-slate-600">Call or WhatsApp us directly.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {settings?.phone ? (
              <ButtonLink
                href={`tel:${settings.phone}`}
                external
                variant="secondary"
              >
                Call {settings.phone}
              </ButtonLink>
            ) : null}
            {settings?.whatsappHref ? (
              <ButtonLink
                href={settings.whatsappHref}
                external
                variant="whatsapp"
              >
                WhatsApp us
              </ButtonLink>
            ) : null}
          </div>
        </Container>
      </Section>
    </>
  )
}

import type { Metadata } from 'next'

import {
  CheckboxField,
  SelectField,
  TextField,
  TextareaField,
} from '@/components/forms/field'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Calculative Automotive.',
  alternates: { canonical: '/contact-us' },
}

export default async function ContactUsPage() {
  const settings = await getSiteSettings()

  return (
    <Section>
      <Container>
        <h1 className="text-3xl font-bold md:text-4xl">Contact Us</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_3fr]">
          <Card className="h-fit space-y-4 p-6">
            {settings?.appointmentNotice ? (
              <p className="text-navy-900 font-semibold">
                {settings.appointmentNotice}
              </p>
            ) : null}
            <dl className="space-y-3 text-slate-600">
              {settings?.phone ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Phone</dt>
                  <dd>
                    <a className="underline" href={`tel:${settings.phone}`}>
                      {settings.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings?.whatsappHref ? (
                <div>
                  <dt className="text-navy-900 font-semibold">WhatsApp</dt>
                  <dd>
                    <a className="underline" href={settings.whatsappHref}>
                      {settings.whatsappNumber}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings?.email ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Email</dt>
                  <dd>
                    <a className="underline" href={`mailto:${settings.email}`}>
                      {settings.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings?.addressLines && settings.addressLines.length > 0 ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Address</dt>
                  <dd>
                    {settings.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </dd>
                </div>
              ) : null}
              {settings?.openingHours ? (
                <div>
                  <dt className="text-navy-900 font-semibold">Opening hours</dt>
                  <dd>{settings.openingHours}</dd>
                </div>
              ) : null}
              {settings?.vatNumber ? (
                <div>
                  <dt className="text-navy-900 font-semibold">VAT No</dt>
                  <dd>{settings.vatNumber}</dd>
                </div>
              ) : null}
              {settings?.companyRegNumber ? (
                <div>
                  <dt className="text-navy-900 font-semibold">
                    Company Reg No
                  </dt>
                  <dd>{settings.companyRegNumber}</dd>
                </div>
              ) : null}
            </dl>
          </Card>
          <form className="space-y-5" aria-describedby="contact-form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="contact-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="contact-email"
                name="email"
                type="email"
                label="Email"
                required
              />
            </div>
            <TextField
              id="contact-phone"
              name="phone"
              type="tel"
              label="Phone (optional)"
            />
            <SelectField
              id="contact-subject"
              name="subject"
              label="Subject"
              required
            >
              <option value="general">General</option>
              <option value="buying">Buying a vehicle</option>
              <option value="selling">Selling a vehicle</option>
              <option value="shipping">Shipping & export</option>
              <option value="other">Other</option>
            </SelectField>
            <TextareaField
              id="contact-message"
              name="message"
              label="Message"
              required
            />
            <CheckboxField
              id="contact-consent"
              name="consent"
              label="I agree to be contacted about my enquiry."
              required
            />
            <div>
              <Button type="submit" disabled>
                Send Message
              </Button>
              <p
                id="contact-form-status"
                className="mt-2 text-sm text-slate-600"
              >
                Online submission is coming soon. Please call, WhatsApp, or
                email us directly in the meantime.
              </p>
            </div>
          </form>
        </div>
      </Container>
    </Section>
  )
}

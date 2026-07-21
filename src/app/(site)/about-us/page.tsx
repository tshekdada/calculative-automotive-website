import type { Metadata, Route } from 'next'
import Link from 'next/link'

import { PortableText } from '@/components/content/portable-text'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import { getContentRepository } from '@/server/content'
import { getSiteSettings } from '@/server/settings'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'About Calculative Automotive, quality cars and trucks sourced from the UK for export to Southern Africa.',
  alternates: { canonical: '/about-us' },
}

export default async function AboutUsPage() {
  const [page, settings] = await Promise.all([
    getContentRepository().getPageBySlug('about-us'),
    getSiteSettings(),
  ])

  const facts = [
    settings?.addressLines && settings.addressLines.length > 0
      ? settings.addressLines.join(', ')
      : undefined,
    settings?.openingHours,
    settings?.vatNumber ? `VAT No ${settings.vatNumber}` : undefined,
    settings?.companyRegNumber
      ? `Company Reg No ${settings.companyRegNumber}`
      : undefined,
  ].filter((value): value is string => Boolean(value))

  return (
    <>
      <Section className="pb-8">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl">
            {page?.title ?? 'About Us'}
          </h1>
          {page ? (
            <div className="mt-6 max-w-3xl">
              <PortableText content={page.body} />
            </div>
          ) : (
            <p className="mt-6 max-w-2xl text-lg text-slate-600">
              We&rsquo;re putting the finishing touches on our story. In the
              meantime,{' '}
              <Link
                className="text-navy-600 underline"
                href={'/contact-us' as Route}
              >
                get in touch
              </Link>{' '}
              and we&rsquo;d be happy to help.
            </p>
          )}
        </Container>
      </Section>
      {facts.length > 0 ? (
        <Section tone="muted">
          <Container>
            <h2 className="text-2xl font-semibold">Company details</h2>
            <ul className="mt-4 space-y-2 text-slate-600">
              {facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
      <Section>
        <Container className="rounded-card border border-slate-200 bg-white p-6 text-center md:p-8">
          <h2 className="text-2xl font-semibold">
            Ready to find your next vehicle?
          </h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/vehicles-for-sale">View Vehicles</ButtonLink>
            <ButtonLink href="/contact-us" variant="secondary">
              Contact Us
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  )
}

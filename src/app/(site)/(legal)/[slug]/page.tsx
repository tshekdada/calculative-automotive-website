import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PortableText } from '@/components/content/portable-text'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { getContentRepository } from '@/server/content'

const legalPages = {
  'privacy-policy': 'Privacy Policy',
  'cookie-policy': 'Cookie Policy',
  'terms-and-conditions': 'Terms & Conditions',
} as const

type LegalSlug = keyof typeof legalPages

type LegalPageProps = Readonly<{
  params: Promise<{ slug: string }>
}>

function isLegalSlug(slug: string): slug is LegalSlug {
  return Object.hasOwn(legalPages, slug)
}

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: LegalPageProps): Promise<Metadata> {
  const { slug } = await params
  if (!isLegalSlug(slug)) return {}

  return {
    title: legalPages[slug],
    alternates: { canonical: `/${slug}` },
  }
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params
  if (!isLegalSlug(slug)) notFound()

  const page = await getContentRepository().getPageBySlug(slug)

  return (
    <Section>
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold md:text-4xl">{legalPages[slug]}</h1>
        {page?.updatedAt ? (
          <p className="mt-2 text-sm text-slate-600">
            Last updated {formatUpdatedAt(page.updatedAt)}
          </p>
        ) : null}
        {page ? (
          <div className="mt-6">
            <PortableText content={page.body} />
          </div>
        ) : (
          <p className="mt-6 text-lg text-slate-600">
            This page is being finalised. Contact us if you need this
            information sooner.
          </p>
        )}
      </Container>
    </Section>
  )
}

function formatUpdatedAt(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(
    new Date(iso),
  )
}

import type { Metadata, Route } from 'next'
import Link from 'next/link'

import { FaqAccordion } from '@/components/faqs/faq-accordion'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import type { FaqCategory } from '@/features/faqs/domain/faq'
import { getFaqsRepository } from '@/server/faqs'

export const metadata: Metadata = {
  title: 'FAQs',
  description:
    'Answers to common questions about buying, selling, and shipping vehicles with Calculative Automotive.',
  alternates: { canonical: '/faqs' },
}

export default async function FaqsPage() {
  const categories = await getFaqsRepository().listFaqCategories()
  const hasFaqs = categories.some((category) => category.faqs.length > 0)

  return (
    <>
      <Section className="pb-8">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">
            Answers to common questions about buying, selling, and shipping.
          </p>
        </Container>
      </Section>
      <Section tone="muted">
        <Container>
          {hasFaqs ? (
            <>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(faqStructuredData(categories)).replace(
                    /</g,
                    '\\u003c',
                  ),
                }}
              />
              <FaqAccordion categories={categories} />
            </>
          ) : (
            <p className="text-lg text-slate-600">
              We&rsquo;re still putting our FAQs together. In the meantime,{' '}
              <Link
                className="text-navy-600 underline"
                href={'/contact-us' as Route}
              >
                contact us
              </Link>{' '}
              with any questions.
            </p>
          )}
        </Container>
      </Section>
      <Section>
        <Container className="rounded-card border border-slate-200 bg-white p-6 text-center md:p-8">
          <h2 className="text-2xl font-semibold">
            Can&rsquo;t find your answer?
          </h2>
          <p className="mt-2 text-slate-600">
            Call, WhatsApp, or send us a message.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact-us">Contact Us</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  )
}

function faqStructuredData(categories: readonly FaqCategory[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: categories.flatMap((category) =>
      category.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
            .flatMap(
              (block) => block.children?.map((child) => child.text ?? '') ?? [],
            )
            .join(' '),
        },
      })),
    ),
  }
}

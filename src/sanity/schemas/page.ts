import { defineField, defineType } from 'sanity'

const managedPageSlugs = [
  'about-us',
  'privacy-policy',
  'cookie-policy',
  'terms-and-conditions',
]

const legalPageTypes = ['privacyPolicy', 'cookiePolicy', 'termsConditions']

const pageTypeSlugMap: Record<string, string> = {
  about: 'about-us',
  privacyPolicy: 'privacy-policy',
  cookiePolicy: 'cookie-policy',
  termsConditions: 'terms-and-conditions',
}

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  description:
    'Edit the copy and images for About and legal pages here. The route, layout, navigation, and forms are fixed in code.',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'legal', title: 'Legal review' },
    { name: 'seo', title: 'Search (SEO)' },
  ],
  fields: [
    defineField({
      name: 'pageType',
      title: 'Page type',
      type: 'string',
      group: 'content',
      description: 'Choose the fixed website page this content belongs to.',
      options: {
        list: [
          { title: 'About Us', value: 'about' },
          { title: 'Privacy Policy', value: 'privacyPolicy' },
          { title: 'Cookie Policy', value: 'cookiePolicy' },
          { title: 'Terms & Conditions', value: 'termsConditions' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      description: 'Fixed website route. Keep this matched to the page type.',
      options: { source: 'title' },
      validation: (rule) =>
        rule.required().custom(async (value, context) => {
          if (!value?.current) {
            return true
          }

          if (!managedPageSlugs.includes(value.current)) {
            return `Use one of: ${managedPageSlugs.join(', ')}.`
          }

          const pageType = String(context.document?.pageType ?? '')
          const expectedSlug = pageTypeSlugMap[pageType]

          if (expectedSlug && value.current !== expectedSlug) {
            return `The ${pageType} page must use /${expectedSlug}.`
          }

          const client = context.getClient({ apiVersion: '2026-07-01' })
          const id = context.document?._id?.replace(/^drafts\./, '')
          const duplicates = await client.fetch<number>(
            'count(*[_type == "page" && slug.current == $slug && !(_id in [$id, "drafts." + $id])])',
            { slug: value.current, id },
          )

          return duplicates === 0 ? true : 'A page already uses this slug.'
        }),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      description:
        'Main page content shown under the page title on the website.',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
          ],
          marks: {
            annotations: [
              {
                type: 'object',
                name: 'link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (rule) => rule.required(),
                  }),
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
            }),
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'reviewedBy',
      title: 'Reviewed by',
      type: 'string',
      group: 'legal',
      hidden: ({ document }) =>
        !legalPageTypes.includes(String(document?.pageType ?? '')),
    }),
    defineField({
      name: 'reviewedAt',
      title: 'Reviewed date',
      type: 'date',
      group: 'legal',
      hidden: ({ document }) =>
        !legalPageTypes.includes(String(document?.pageType ?? '')),
    }),
    defineField({
      name: 'nextReviewAt',
      title: 'Next review date',
      type: 'date',
      group: 'legal',
      hidden: ({ document }) =>
        !legalPageTypes.includes(String(document?.pageType ?? '')),
    }),
    defineField({
      name: 'seoTitle',
      title: 'Search result title',
      type: 'string',
      group: 'seo',
      validation: (rule) =>
        rule
          .max(60)
          .warning('Titles over 60 characters get cut off in Google.'),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Search result description',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (rule) =>
        rule
          .max(160)
          .warning('Descriptions over 160 characters get cut off in Google.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      pageType: 'pageType',
    },
    prepare({ title, slug, pageType }) {
      return {
        title: title ?? 'Untitled page',
        subtitle: [pageType, slug && `/${slug}`].filter(Boolean).join(' · '),
      }
    },
  },
})

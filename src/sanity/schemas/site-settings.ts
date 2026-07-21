import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'company', title: 'Business details', default: true },
    { name: 'contact', title: 'Contact details' },
    { name: 'homepage', title: 'Homepage' },
    { name: 'export', title: 'Export information' },
    { name: 'sell', title: 'Sell your vehicle' },
    { name: 'requestVehicle', title: 'Request a vehicle' },
    { name: 'seo', title: 'Search (SEO)' },
    { name: 'operations', title: 'Operations' },
  ],
  fields: [
    defineField({
      name: 'businessName',
      title: 'Business name',
      type: 'string',
      group: 'company',
      description: 'The public trading name, e.g. "Calculative Automotive".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'phone',
      title: 'Landline',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'Mobile / WhatsApp number',
      type: 'string',
      group: 'contact',
      description:
        'Used for wa.me links. Official WhatsApp status is pending client confirmation.',
    }),
    defineField({
      name: 'email',
      title: 'Enquiry email',
      type: 'string',
      group: 'contact',
      description: 'Where website enquiries are sent.',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'salesEmail',
      title: 'Sales email',
      type: 'string',
      group: 'contact',
      description:
        'Optional separate address for sales; leave empty to use the enquiry email.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'addressLines',
      title: 'Address lines',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'contact',
    }),
    defineField({
      name: 'openingHours',
      title: 'Opening hours',
      type: 'string',
      group: 'contact',
      description: 'e.g. "Mon-Sat 9.00-17.00, Sunday closed".',
    }),
    defineField({
      name: 'appointmentNotice',
      title: 'Appointment notice',
      type: 'string',
      group: 'contact',
      description: 'e.g. "Viewing strictly by appointment only".',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'object',
      group: 'contact',
      fields: [
        defineField({ name: 'facebook', title: 'Facebook URL', type: 'url' }),
        defineField({ name: 'linkedin', title: 'LinkedIn URL', type: 'url' }),
      ],
    }),
    defineField({
      name: 'organisationLegalName',
      title: 'Legal name',
      type: 'string',
      group: 'company',
      description: 'Registered company name for the footer and terms.',
    }),
    defineField({
      name: 'footerText',
      title: 'Footer text',
      type: 'string',
      group: 'company',
      description: 'Optional short line shown in the website footer.',
    }),
    defineField({
      name: 'vatNumber',
      title: 'VAT number',
      type: 'string',
      group: 'company',
    }),
    defineField({
      name: 'companyRegNumber',
      title: 'Company registration number',
      type: 'string',
      group: 'company',
    }),
    defineField({
      name: 'heroHeading',
      title: 'Hero heading',
      type: 'string',
      group: 'homepage',
    }),
    defineField({
      name: 'heroSubline',
      title: 'Hero subline',
      type: 'string',
      group: 'homepage',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      group: 'homepage',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
      ],
    }),
    defineField({
      name: 'homepageServices',
      title: 'Homepage services',
      type: 'array',
      group: 'homepage',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'exportInformation',
      title: 'Export information block',
      type: 'array',
      of: [{ type: 'block' }],
      group: 'export',
      description: 'Shared on every vehicle detail page.',
    }),
    defineField({
      name: 'exportSteps',
      title: 'Export steps',
      type: 'array',
      group: 'export',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'shippingDestinations',
      title: 'Countries we ship to',
      type: 'array',
      group: 'export',
      description: 'Shown as a "We ship to" list on the homepage.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'country',
              title: 'Country',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'flag',
              title: 'Flag emoji',
              type: 'string',
              description: 'Optional, e.g. 🇧🇼',
            }),
          ],
          preview: {
            select: { title: 'country', subtitle: 'flag' },
          },
        },
      ],
    }),
    defineField({
      name: 'sellHeading',
      title: 'Sell page headline',
      type: 'string',
      group: 'sell',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sellProposition',
      title: 'Sell proposition',
      type: 'array',
      group: 'sell',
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
      ],
      description: 'What we buy and why sell to us. Shown above the form.',
    }),
    defineField({
      name: 'sellAcceptedTypes',
      title: 'Accepted vehicle types',
      type: 'array',
      group: 'sell',
      of: [{ type: 'string' }],
      description: 'e.g. Cars, Trucks, Trailers, Pickups, Plant.',
    }),
    defineField({
      name: 'sellConfirmationMessage',
      title: 'Seller confirmation message',
      type: 'text',
      rows: 4,
      group: 'sell',
      description: 'Shown and emailed to the seller after submission.',
    }),
    defineField({
      name: 'requestHeading',
      title: 'Request page headline',
      type: 'string',
      group: 'requestVehicle',
    }),
    defineField({
      name: 'requestIntro',
      title: 'Request intro',
      type: 'array',
      group: 'requestVehicle',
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
      ],
      description:
        'Shown above the form, e.g. "Tell us the make, model, year, and your budget."',
    }),
    defineField({
      name: 'requestConfirmationMessage',
      title: 'Requester confirmation message',
      type: 'text',
      rows: 4,
      group: 'requestVehicle',
      description: 'Shown and emailed to the customer after submission.',
    }),
    defineField({
      name: 'defaultSeoTitle',
      title: 'Default search result title',
      type: 'string',
      group: 'seo',
      description:
        'Used when a page has no title of its own, e.g. "Vehicles for Sale & Export | Calculative Automotive".',
      validation: (rule) =>
        rule
          .max(60)
          .warning('Titles over 60 characters get cut off in Google.'),
    }),
    defineField({
      name: 'defaultSeoDescription',
      title: 'Default search result description',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (rule) =>
        rule
          .max(160)
          .warning('Descriptions over 160 characters get cut off in Google.'),
    }),
    defineField({
      name: 'enquiryAutoReply',
      title: 'Customer confirmation message',
      type: 'text',
      rows: 4,
      group: 'operations',
      description:
        'The message customers receive after sending an enquiry. Pending client confirmation before launch.',
    }),
    defineField({
      name: 'soldRetentionDays',
      title: 'Sold retention (days)',
      type: 'number',
      group: 'operations',
      description:
        'How long sold vehicles stay behind the "recently sold" toggle. Recommend 60-90 days, pending client confirmation.',
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Site settings' }
    },
  },
})

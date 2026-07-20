import { defineField, defineType } from 'sanity'

const currentYear = new Date().getFullYear()

export const vehicle = defineType({
  name: 'vehicle',
  title: 'Vehicle',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Basics', default: true },
    { name: 'specification', title: 'Specification' },
    { name: 'pricing', title: 'Price & availability' },
    { name: 'media', title: 'Photos & video' },
    { name: 'editorial', title: 'Description' },
    { name: 'seo', title: 'Search (SEO)' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'identity',
      description: 'Editorial display title, e.g. "Scania P410 8x4 Tipper".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'identity',
      description:
        'Immutable after publish — never change it once the vehicle is live. Convention: make-model-bodytype-stocknumber.',
      options: {
        source: (document) =>
          [document.title, document.stockNumber].filter(Boolean).join(' '),
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'stockNumber',
      title: 'Stock number',
      type: 'string',
      group: 'identity',
      description: 'Unique and stable; guarantees slug uniqueness.',
      validation: (rule) =>
        rule.required().custom(async (value, context) => {
          if (!value) {
            return true
          }

          const client = context.getClient({ apiVersion: '2026-07-01' })
          const id = context.document?._id?.replace(/^drafts\./, '')
          const duplicates = await client.fetch<number>(
            'count(*[_type == "vehicle" && stockNumber == $value && !(_id in [$id, "drafts." + $id])])',
            { value, id },
          )

          return duplicates === 0 ? true : 'Stock number is already in use.'
        }),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      group: 'identity',
      description:
        'Controls where the truck appears on the website. Archived trucks keep their page live with a "no longer available" notice.',
      options: {
        list: [
          { title: 'Coming soon', value: 'comingSoon' },
          { title: 'Available', value: 'available' },
          { title: 'Reserved', value: 'reserved' },
          { title: 'Sold', value: 'sold' },
          { title: 'Archived', value: 'archived' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'soldAt',
      title: 'Sold date',
      type: 'date',
      group: 'identity',
      description:
        'Set when the vehicle is marked sold; drives the recently-sold retention window.',
      hidden: ({ document }) =>
        document?.status !== 'sold' && document?.status !== 'archived',
      validation: (rule) =>
        rule.custom((value, context) => {
          if (context.document?.status === 'sold' && !value) {
            return 'Set the sold date so the retention window can be applied.'
          }

          return true
        }),
    }),
    defineField({
      name: 'make',
      title: 'Make',
      type: 'reference',
      to: [{ type: 'make' }],
      group: 'specification',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'model',
      title: 'Model',
      type: 'string',
      group: 'specification',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bodyType',
      title: 'Body type',
      type: 'reference',
      to: [{ type: 'bodyType' }],
      group: 'specification',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      group: 'specification',
      validation: (rule) =>
        rule
          .required()
          .integer()
          .min(1980)
          .max(currentYear + 1),
    }),
    defineField({
      name: 'plateCode',
      title: 'Plate code',
      type: 'string',
      group: 'specification',
      description: 'Display plate, e.g. "66 Reg".',
    }),
    defineField({
      name: 'axleConfig',
      title: 'Axle configuration',
      type: 'string',
      group: 'specification',
      description:
        'Commercial trucks only, e.g. 4x2, 6x2, 8x4 — leave blank for cars.',
    }),
    defineField({
      name: 'transmission',
      title: 'Transmission',
      type: 'string',
      group: 'specification',
      options: {
        list: [
          { title: 'Manual', value: 'manual' },
          { title: 'Automatic', value: 'automatic' },
          { title: 'Semi-automatic', value: 'semiAutomatic' },
        ],
      },
    }),
    defineField({
      name: 'mileageKm',
      title: 'Mileage (km)',
      type: 'number',
      group: 'specification',
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'colour',
      title: 'Colour',
      type: 'string',
      group: 'specification',
    }),
    defineField({
      name: 'registration',
      title: 'Registration',
      type: 'string',
      group: 'specification',
      description:
        'Public display or masking is a pending client decision — see docs/04-content-confirmation-list.md.',
    }),
    defineField({
      name: 'fuelType',
      title: 'Fuel type',
      type: 'string',
      group: 'specification',
      options: {
        list: [
          { title: 'Diesel', value: 'diesel' },
          { title: 'Petrol', value: 'petrol' },
          { title: 'Electric', value: 'electric' },
          { title: 'Hybrid', value: 'hybrid' },
        ],
      },
    }),
    defineField({
      name: 'engineSize',
      title: 'Engine size',
      type: 'string',
      group: 'specification',
      description: 'e.g. "12.7 litre".',
    }),
    defineField({
      name: 'powerHp',
      title: 'Power (hp)',
      type: 'number',
      group: 'specification',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'condition',
      title: 'Condition',
      type: 'string',
      group: 'specification',
      options: {
        list: [
          { title: 'New', value: 'new' },
          { title: 'Used', value: 'used' },
        ],
      },
    }),
    defineField({
      name: 'emissionsClass',
      title: 'Emissions class',
      type: 'string',
      group: 'specification',
      description: 'e.g. "Euro 6".',
    }),
    defineField({
      name: 'cabType',
      title: 'Cab type',
      type: 'string',
      group: 'specification',
      description:
        'Commercial trucks only, e.g. "Day cab", "Sleeper cab". Leave blank for cars.',
    }),
    defineField({
      name: 'wheelbaseMm',
      title: 'Wheelbase (mm)',
      type: 'number',
      group: 'specification',
      description: 'Commercial trucks only — leave blank for cars.',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'grossVehicleWeightTonnes',
      title: 'Gross vehicle weight (tonnes)',
      type: 'number',
      group: 'specification',
      description: 'Commercial trucks only — leave blank for cars.',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'price',
      title: 'Price (GBP)',
      type: 'number',
      group: 'pricing',
      description:
        'Leave empty only when "Price on application" is switched on.',
      validation: (rule) =>
        rule.min(0).custom((value, context) => {
          if (context.document?.priceOnApplication) {
            return true
          }

          return value === undefined || value === null
            ? 'Enter a price, or switch on "Price on application".'
            : true
        }),
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      group: 'pricing',
      options: { list: [{ title: 'GBP (£)', value: 'GBP' }] },
      initialValue: 'GBP',
      description:
        'GBP only for now — showing indicative EUR/USD prices is a pending client decision.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'priceOnApplication',
      title: 'Price on application',
      type: 'boolean',
      group: 'pricing',
      initialValue: false,
      description: 'When on, the site shows POA instead of the numeric price.',
    }),
    defineField({
      name: 'priceQualifier',
      title: 'Price qualifier',
      type: 'string',
      group: 'pricing',
      options: {
        list: [
          { title: 'Export VAT-free', value: 'exportVatFree' },
          { title: 'Plus VAT', value: 'plusVat' },
          { title: 'None', value: 'none' },
        ],
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'exportAvailable',
      title: 'Available for export',
      type: 'boolean',
      group: 'pricing',
      initialValue: true,
    }),
    defineField({
      name: 'ukDeliveryAvailable',
      title: 'UK delivery available',
      type: 'boolean',
      group: 'pricing',
      initialValue: true,
    }),
    defineField({
      name: 'shippingQuoteAvailable',
      title: 'Shipping quote available',
      type: 'boolean',
      group: 'pricing',
      initialValue: true,
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      group: 'media',
      description:
        'Add up to 7 photos. The first image is the primary catalogue photo. Drag to reorder.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Photo description',
              type: 'string',
              description:
                'Describe the photo in a few words, e.g. "Front three-quarter view". Required — it helps screen-reader users and search engines.',
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .max(7)
          .error('Add between 1 and 7 vehicle photos.'),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video link',
      type: 'url',
      group: 'media',
      description: 'Optional YouTube or Vimeo link for a walk-around video.',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 2,
      group: 'editorial',
      description:
        'One or two sentences shown on listing cards and link previews.',
      validation: (rule) =>
        rule.max(200).warning('Keep it under 200 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      group: 'editorial',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h3' },
          ],
          lists: [{ title: 'Bullet', value: 'bullet' }],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
          },
        },
      ],
    }),
    defineField({
      name: 'features',
      title: 'Features',
      type: 'array',
      group: 'editorial',
      of: [{ type: 'string' }],
      description: 'Short bullet facts, e.g. "Steel body", "Easy sheet".',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      group: 'editorial',
      initialValue: false,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      group: 'editorial',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seoTitle',
      title: 'Search result title',
      type: 'string',
      group: 'seo',
      description:
        'Optional override for the title shown in Google. Leave empty to use the vehicle title.',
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
      description:
        'Optional summary shown under the title in Google. Leave empty to use the short description.',
      validation: (rule) =>
        rule
          .max(160)
          .warning('Descriptions over 160 characters get cut off in Google.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      stockNumber: 'stockNumber',
      status: 'status',
      media: 'images.0',
    },
    prepare({ title, stockNumber, status, media }) {
      return {
        title: title ?? 'Untitled vehicle',
        subtitle: [stockNumber && `#${stockNumber}`, status]
          .filter(Boolean)
          .join(' · '),
        media,
      }
    },
  },
})

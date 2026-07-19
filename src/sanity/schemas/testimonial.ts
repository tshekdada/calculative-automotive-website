import { defineField, defineType } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  description:
    'Only add testimonials from real customers who have given permission to be quoted.',
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 3,
      description:
        'The customer’s own words. Never invent or embellish a testimonial.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Customer name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
    }),
    defineField({
      name: 'country',
      title: 'Country',
      type: 'string',
      description: 'e.g. "Nigeria", "Republic of Ireland".',
    }),
    defineField({
      name: 'permissionConfirmed',
      title: 'Permission confirmed',
      type: 'boolean',
      initialValue: false,
      description:
        'Tick only when the customer has agreed this can appear on the website.',
      validation: (rule) =>
        rule.custom((value) =>
          value === true
            ? true
            : 'Testimonials cannot be published without customer permission.',
        ),
    }),
    defineField({
      name: 'order',
      title: 'Sort order',
      type: 'number',
    }),
  ],
  preview: {
    select: { title: 'author', subtitle: 'company' },
  },
})

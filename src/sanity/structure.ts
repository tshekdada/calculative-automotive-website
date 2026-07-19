import type { StructureBuilder, StructureResolver } from 'sanity/structure'

const vehicleStatusList = (
  S: StructureBuilder,
  title: string,
  status: string,
) =>
  S.listItem()
    .title(title)
    .child(
      S.documentList()
        .title(title)
        .filter('_type == "vehicle" && status == $status')
        .params({ status })
        .apiVersion('2026-07-01'),
    )

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Vehicles')
        .child(
          S.list()
            .title('Vehicles')
            .items([
              S.documentTypeListItem('vehicle').title('All vehicles'),
              S.divider(),
              vehicleStatusList(S, 'Coming soon', 'comingSoon'),
              vehicleStatusList(S, 'Available', 'available'),
              vehicleStatusList(S, 'Reserved', 'reserved'),
              vehicleStatusList(S, 'Sold', 'sold'),
              vehicleStatusList(S, 'Archived', 'archived'),
              S.divider(),
              S.listItem()
                .title('Featured')
                .child(
                  S.documentList()
                    .title('Featured')
                    .filter('_type == "vehicle" && featured == true')
                    .apiVersion('2026-07-01'),
                ),
              S.divider(),
              S.documentTypeListItem('make').title('Makes'),
              S.documentTypeListItem('bodyType').title('Body types'),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Website')
        .child(
          S.list()
            .title('Website')
            .items([
              S.documentTypeListItem('page').title('Pages'),
              S.documentTypeListItem('faqCategory').title('FAQ categories'),
              S.documentTypeListItem('faq').title('FAQs'),
              S.documentTypeListItem('testimonial').title('Testimonials'),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Settings')
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings'),
        ),
    ])

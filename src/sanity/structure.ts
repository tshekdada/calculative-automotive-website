import type { StructureResolver } from 'sanity/structure'

const vehicleListByStatus = (
  title: string,
  status: 'available' | 'reserved' | 'sold',
) => ({
  title,
  filter: '_type == "vehicle" && status == $status',
  params: { status },
})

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
              S.listItem()
                .title('Available')
                .child(
                  S.documentList()
                    .title('Available')
                    .filter(
                      vehicleListByStatus('Available', 'available').filter,
                    )
                    .params({ status: 'available' }),
                ),
              S.listItem()
                .title('Reserved')
                .child(
                  S.documentList()
                    .title('Reserved')
                    .filter(vehicleListByStatus('Reserved', 'reserved').filter)
                    .params({ status: 'reserved' }),
                ),
              S.listItem()
                .title('Sold')
                .child(
                  S.documentList()
                    .title('Sold')
                    .filter(vehicleListByStatus('Sold', 'sold').filter)
                    .params({ status: 'sold' }),
                ),
              S.divider(),
              S.documentTypeListItem('vehicle').title('All vehicles'),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('make').title('Makes'),
      S.documentTypeListItem('bodyType').title('Body types'),
      S.divider(),
      S.documentTypeListItem('faqCategory').title('FAQ categories'),
      S.documentTypeListItem('faq').title('FAQs'),
      S.documentTypeListItem('page').title('Pages'),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings'),
        ),
    ])

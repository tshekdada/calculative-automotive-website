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

const pageDocument = (
  S: StructureBuilder,
  title: string,
  documentId: string,
  templateId: string,
) =>
  S.listItem()
    .title(title)
    .child(
      S.document()
        .title(title)
        .schemaType('page')
        .documentId(documentId)
        .initialValueTemplate(templateId),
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
              S.documentTypeListItem('vehicleCategory').title(
                'Vehicle categories',
              ),
              S.documentTypeListItem('bodyType').title('Body styles'),
              S.documentTypeListItem('commercialVehicleType').title(
                'Commercial types',
              ),
              S.divider(),
              S.listItem()
                .title('Vehicles missing images')
                .child(
                  S.documentList()
                    .title('Vehicles missing images')
                    .filter('_type == "vehicle" && count(images) == 0')
                    .apiVersion('2026-07-01'),
                ),
              S.listItem()
                .title('Vehicles missing price')
                .child(
                  S.documentList()
                    .title('Vehicles missing price')
                    .filter(
                      '_type == "vehicle" && !defined(price) && priceOnApplication != true',
                    )
                    .apiVersion('2026-07-01'),
                ),
              S.listItem()
                .title('Vehicles missing SEO')
                .child(
                  S.documentList()
                    .title('Vehicles missing SEO')
                    .filter(
                      '_type == "vehicle" && (!defined(seoTitle) || !defined(seoDescription))',
                    )
                    .apiVersion('2026-07-01'),
                ),
              S.listItem()
                .title('Draft vehicles')
                .child(
                  S.documentList()
                    .title('Draft vehicles')
                    .filter('_type == "vehicle" && _id in path("drafts.**")')
                    .apiVersion('2026-07-01'),
                ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Website')
        .child(
          S.list()
            .title('Website')
            .items([
              pageDocument(S, 'About Us', 'page.about-us', 'page-about-us'),
              pageDocument(
                S,
                'Privacy Policy',
                'page.privacy-policy',
                'page-privacy-policy',
              ),
              pageDocument(
                S,
                'Cookie Policy',
                'page.cookie-policy',
                'page-cookie-policy',
              ),
              pageDocument(
                S,
                'Terms & Conditions',
                'page.terms-and-conditions',
                'page-terms-and-conditions',
              ),
              S.divider(),
              S.documentTypeListItem('page').title('All controlled pages'),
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

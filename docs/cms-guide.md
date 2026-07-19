# CMS guide: vehicle catalogue

## Creating a vehicle

Open `/studio`, choose **Vehicles**, and create a record. Title, slug, stock
number, status, make, model, body type, year, currency, published date, and
between one and seven images are required by the current schema. The first
image is the card and social-sharing image. Give every image a short
description.

Use different structured values rather than embedding facts in the title:
transmission, axle configuration, year, body type, price, and status power the
catalogue filters. Set **Price on application** when no public numeric price is
available.

Stage 3 development fixtures use stock numbers 3001–3005 and cover Available,
Coming soon, Reserved, and Sold. They intentionally include sparse fields and
use project-owned representative catalogue images when no Sanity asset has
been uploaded. Upload the vehicle's real photos in Studio before final visual
acceptance; CMS images always replace the fixture fallback.

## Status behaviour

- **Available:** public catalogue and detail page; standard enquiry actions.
- **Coming soon:** public catalogue and detail page; register-interest wording.
- **Reserved:** public catalogue and detail page; similar-vehicle wording.
- **Sold:** excluded from the default catalogue, available through the sold
  toggle, and retains a sold detail page.
- **Archived:** excluded from all catalogues and returns the vehicle 404.
- Drafts never appear in public queries.

## Revalidation

Publishing in Sanity calls the signed webhook route. The webhook validates
`SANITY_REVALIDATE_SECRET` and invalidates the inventory cache tag. If content
looks stale, confirm the webhook URL and secret, inspect the webhook response,
then republish the affected record.

## Troubleshooting

### Missing vehicle

Check that it is published, has a slug, is not Archived, and its referenced make
and body type are published. Confirm required structured fields pass Studio
validation.

### Image problems

Confirm the image asset is uploaded to Sanity, the image entry has alt text,
and the intended primary image is first. A neutral fallback is shown for legacy
or fixture records without a usable image. Do not paste arbitrary third-party
image URLs into content.

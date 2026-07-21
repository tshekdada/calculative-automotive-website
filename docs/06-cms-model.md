# CMS model

> The approved content model is defined in
> [01-product-requirements.md §11](01-product-requirements.md); where this
> document differs, that document governs. Field names, the status vocabulary,
> and price representation below have been reconciled to it. This document
> retains the adapter, validation, and workflow governance rules.

## Purpose

Sanity is the editorial source for vehicle inventory and supporting website
content. CMS documents are mapped into domain read models before use; application
code does not spread raw Sanity shapes throughout the repository.

## Core document types

### Vehicle

| Field                | Type          | Rules                                                                                              |
| -------------------- | ------------- | -------------------------------------------------------------------------------------------------- |
| `title`              | string        | Required; editorial display title                                                                  |
| `slug`               | slug          | Required, unique, immutable after publish (301 if renamed)                                         |
| `stockNumber`        | string        | Required, unique, stable                                                                           |
| `status`             | enum          | `comingSoon` \| `available` \| `reserved` \| `sold` \| `archived`; drafts use Sanity's draft state |
| `soldAt`             | date          | Required when sold; drives the retention window                                                    |
| `make`               | reference     | Required; make taxonomy                                                                            |
| `model`              | string        | Required                                                                                           |
| `bodyType`           | reference     | Required; body type taxonomy                                                                       |
| `year`               | integer       | Valid year range                                                                                   |
| `plateCode`          | string        | Display plate, e.g. "66 Reg"                                                                       |
| `axleConfig`         | string        | Needed for filters wherever known                                                                  |
| `transmission`       | enum          | Manual/automatic vocabulary                                                                        |
| `mileageKm`          | integer       | Non-negative                                                                                       |
| `colour`             | string        |                                                                                                    |
| `registration`       | string        | Public display or masking CLIENT TO CONFIRM                                                        |
| `price`              | number        | GBP; hidden when POA                                                                               |
| `priceOnApplication` | boolean       | Mutually exclusive with a displayed numeric price                                                  |
| `priceQualifier`     | enum          | `exportVatFree` \| `plusVat` \| `none`                                                             |
| `description`        | portable text | Editorial content with restricted blocks                                                           |
| `features`           | string array  | Short bullet facts                                                                                 |
| `images`             | image array   | ≥1 required, alt text, ordering; first image is primary                                            |
| `featured`           | boolean       | Editorial promotion flag                                                                           |
| `publishedAt`        | datetime      | UTC                                                                                                |
| `seo`                | object        | Optional title, description, image, indexing override                                              |

### Make

- Name
- Unique slug
- Optional logo with alternative text
- Sort order

### Body type

- Singular and plural labels
- Unique slug
- Optional description
- Sort order

### FAQ category

- Title
- Sort order

### FAQ item

- Question
- Answer (portable text)
- Category reference
- Sort order
- Anchor slug
- Publication state

### Structured marketing content

Use a hybrid CMS approach:

- Page structure, layout, forms, routes, CTA destinations, responsive behaviour,
  query logic, and security-sensitive settings stay in code.
- Business content, headings, supporting text, images, FAQs, testimonials,
  export-market copy, and CTA wording live in Sanity.

Do not use a fully open page builder for this project. The owner should edit
content inside known sections, not arbitrarily create sections, routes, forms,
or layouts.

### Site settings

A singleton containing organization name and legal name, contact channels
(landline, mobile/WhatsApp number, email), address lines, opening hours, the
appointment-only notice, VAT and company registration numbers, social links,
default SEO, homepage hero and services content, request-a-vehicle copy,
sell-your-vehicle copy, the shared export-information block and export steps,
enquiry auto-reply copy, and the sold-retention window. Secrets and deployment
configuration do not belong in Sanity.

### Controlled editorial page

Use the controlled `page` type only where rich editorial copy is needed:

- About Us
- Privacy Policy
- Cookie Policy
- Terms & Conditions

The slug must match one of the approved routes. Legal pages should record named
ownership and review dates. Do not use this document type for arbitrary campaign
pages unless a matching coded route and template have been approved.

## Validation rules

- Stock numbers and published slugs are unique.
- Published vehicles require a title, slug, stock number, status, and at least
  one image.
- Available vehicles require sufficient media, core specifications, and a valid
  price presentation.
- POA and a displayed numeric price are mutually exclusive.
- Prices are GBP numbers; indicative multi-currency display remains a client
  decision (see [04-content-confirmation-list.md](04-content-confirmation-list.md)).
- Images require useful alternative text unless explicitly decorative.
- Structured fields are preferred over free text when filtering or comparison
  depends on the value.
- References cannot point to unpublished required taxonomy documents.

## Publication workflow

1. Editor creates or imports a draft.
2. Schema validation and editorial review run before publication.
3. Preview shows the exact website representation.
4. Publication triggers a signed webhook.
5. The application verifies the signature and invalidates affected cache tags.
6. Withdrawal or sale triggers the approved lifecycle and SEO behaviour.

Roles should separate routine editing from schema administration and destructive
operations.

## Query and adapter conventions

- GROQ projections request only required fields.
- Queries are colocated with the Sanity adapter, not UI components.
- Adapter functions map documents to domain models and reject invalid data.
- Image URLs use the supported image pipeline and explicit dimensions.
- Preview queries are authenticated and never share public cache entries.

## Content migration and backup

Schema changes require migration scripts, preview verification, and a rollback
plan. Export frequency, retention, restore procedure, dataset ownership, and
recovery objectives must be agreed before launch.

### Vehicle taxonomy migration

Legacy single-category values should be migrated into the split taxonomy below.
Commercial stock uses `commercialVehicleType` instead of `bodyType`; passenger
and light vehicles keep a `bodyType` where the vehicle shape is filterable.

| Existing value   | New category       | New body style     | Commercial type |
| ---------------- | ------------------ | ------------------ | --------------- |
| Commercial Truck | Commercial Vehicle |                    | Other           |
| Luxury Vehicle   | Luxury Vehicle     | Depends on vehicle |                 |
| Pickup Truck     | Pickup             | Pickup             |                 |
| Sedan            | Passenger Car      | Sedan              |                 |
| SUV              | SUV / 4x4          | SUV                |                 |
| Rigid truck      | Commercial Vehicle |                    | Rigid Truck     |
| Tipper           | Commercial Vehicle |                    | Tipper          |
| Tractor unit     | Commercial Vehicle |                    | Tractor Unit    |

## Resolved modelling decisions

- Status vocabulary is `comingSoon | available | reserved | sold | archived`
  (five-value set approved 2026-07-19 —
  [decisions/0004-content-model-completion.md](decisions/0004-content-model-completion.md));
  the lifecycle and public behaviour per state are defined in
  [01-product-requirements.md §9](01-product-requirements.md).
- Sold stock remains public behind a "recently sold" toggle for a retention
  window (length CLIENT TO CONFIRM — recommend 60–90 days), after which the
  owner moves it to `archived`: the detail URL stays live with a "no longer
  available" state.

## Open modelling decisions

- Registration plate display or masking (CLIENT TO CONFIRM)
- Sold-retention window length (CLIENT TO CONFIRM)
- Indicative multi-currency display alongside GBP (CLIENT TO CONFIRM)
- Media count ceiling, video support, and document attachments
- Localization requirements
- Import source and duplicate-resolution workflow

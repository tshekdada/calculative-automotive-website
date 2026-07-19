# Sitemap

> **Superseded for route naming and journeys:** the approved information
> architecture now lives in [02-sitemap-and-user-journeys.md](02-sitemap-and-user-journeys.md).
> The routes below have been reconciled to the approved set; the URL rules and
> lifecycle guidance in this document remain valid.

```text
/
├── used-trucks-for-sale/
│   └── [slug]/
├── sell-your-truck/
├── faqs/
├── about-us/
├── contact-us/
├── privacy-policy/
├── cookie-policy/
└── terms-and-conditions/
```

## Route catalogue

| Route                          | Purpose                              | Source            | Indexing            |
| ------------------------------ | ------------------------------------ | ----------------- | ------------------- |
| `/`                            | Brand proposition and latest stock   | CMS + inventory   | Index               |
| `/used-trucks-for-sale`        | Browse and filter available vehicles | Inventory         | Index               |
| `/used-trucks-for-sale/[slug]` | Vehicle details and enquiry entry    | Inventory         | Index when eligible |
| `/sell-your-truck`             | Seller proposition and submission    | CMS + application | Index               |
| `/about-us`                    | Company credibility and operations   | CMS               | Index               |
| `/faqs`                        | Common buyer and seller questions    | CMS               | Index               |
| `/contact-us`                  | General contact options and enquiry  | CMS + application | Index               |
| `/privacy-policy`              | Privacy information                  | CMS               | Index               |
| `/cookie-policy`               | Cookie information and controls      | CMS               | Index               |
| `/terms-and-conditions`        | Website and marketplace terms        | CMS               | Index               |
| `/studio`                      | Embedded Sanity Studio               | Application       | Noindex             |

## URL rules

- Use lowercase, hyphen-separated slugs.
- Vehicle slugs follow `make-model-bodytype-stocknumber` and are immutable after
  publish; a rename requires a permanent redirect.
- One canonical URL represents each indexable resource.
- Filters use allow-listed search parameters in a stable order.
- Internal campaign parameters are never canonicalized.
- Redirects are permanent only when the destination is genuinely durable.
- Reserved words and duplicate slugs are rejected at publication time.

## Inventory indexing

Useful, curated inventory states may be indexable; arbitrary filter combinations
should normally canonicalize to `/used-trucks-for-sale` or be marked
non-indexable to avoid thin and duplicate pages. Sitemap entries include only canonical, public,
indexable URLs.

## Vehicle lifecycle

| State       | Public behaviour                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Draft       | Preview only; excluded from search and sitemap                                                                                             |
| Coming soon | Visible with "Coming soon" badge; register-interest enquiry                                                                                |
| Available   | Listed, indexable, and enquiry-enabled                                                                                                     |
| Reserved    | Visible with explicit badge; enquiry reworded to register interest                                                                         |
| Sold        | Out of the default catalogue view, behind a "recently sold" toggle for the retention window; detail URL stays live with a clear sold state |
| Archived    | Excluded from all listings; detail URL stays live with a "no longer available" state                                                       |

The approved lifecycle and per-surface behaviour matrix live in
[02-sitemap-and-user-journeys.md §3](02-sitemap-and-user-journeys.md) and
[01-product-requirements.md §9](01-product-requirements.md). Sold vehicle pages
are never redirected to the listing; after the retention window they keep a
live "no longer available" page. Only the retention window length remains a
client decision.

## System routes

Future non-content routes include `robots.txt`, `sitemap.xml`, webhooks, health
signals, and preview endpoints. They are implementation interfaces rather than
navigation destinations.

# Foundation roadmap

## Foundation (this repository state)

- [x] Architecture and domain boundaries
- [x] Strict TypeScript, linting, formatting, and tests
- [x] Environment validation conventions
- [x] CI, security scanning, and dependency maintenance
- [x] Deployment and operational documentation
- [x] Page-free App Router shell and design tokens

## Before feature development

- [x] Confirm information architecture and URL strategy
      ([02-sitemap-and-user-journeys.md](02-sitemap-and-user-journeys.md))
- [x] Define Sanity content model
      ([01-product-requirements.md §11](01-product-requirements.md),
      [06-cms-model.md](06-cms-model.md)); content ownership per document type
      still to be named
- [x] Approve visual identity and accessibility target
      ([03-design-specification.md](03-design-specification.md), WCAG 2.2 AA)
- [ ] Define enquiry data retention and privacy notices (client input pending —
      [04-content-confirmation-list.md](04-content-confirmation-list.md))
- [ ] Select rate limiting and telemetry providers (bot protection resolved:
      Cloudflare Turnstile)
- [ ] Configure Vercel projects and protected environments
- [ ] Client confirms the items in
      [04-content-confirmation-list.md](04-content-confirmation-list.md)

## First vertical slices

1. ~~Read-only inventory repository and vehicle domain model~~ — done,
   including Sanity schemas and the embedded Studio at `/studio`
2. Inventory listing with SEO, filters, and pagination
3. Vehicle detail with media and structured data
4. Enquiry workflow with abuse controls and delivery audit
5. Seller submission workflow

Each slice includes accessibility, tests, analytics, observability, and
operational acceptance criteria.

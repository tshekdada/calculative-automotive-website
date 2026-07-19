# Requirements

> The approved product specification is
> [01-product-requirements.md](01-product-requirements.md); where this document
> is more generic, that document governs. The open decisions below have been
> reconciled against it.

## Functional requirements

### Inventory

- Visitors can browse currently available commercial vehicles.
- Visitors can filter inventory by agreed attributes such as make, body type,
  year, price, mileage, and availability.
- Visitors can sort and paginate results.
- Filter state is represented in the URL and can be shared.
- Reserved and sold vehicles follow the approved lifecycle in
  [01-product-requirements.md §9](01-product-requirements.md).
- Content staff can create, preview, publish, update, and withdraw vehicles.

### Vehicle detail

- Each vehicle has a stable, human-readable URL.
- Details include title, status, specifications, description, media, price
  presentation, and an enquiry action.
- Images have meaningful alternative text and stable dimensions.
- Pages expose appropriate canonical metadata and vehicle/product structured
  data where valid.
- Related or alternative vehicles may be shown without obscuring availability.

### Enquiries

- A visitor can submit a general or vehicle-specific enquiry.
- The form validates required details and records explicit consent where needed.
- Duplicate submissions are safely handled.
- Abuse controls limit spam and automated traffic.
- The sales team receives a clear notification without exposing unnecessary
  personal data to logs or analytics.
- The visitor receives an accessible success or recoverable error state.

### Sell your vehicle

- A seller can submit contact details and structured vehicle information.
- File uploads, if approved, enforce file type, size, scanning, and retention
  rules.
- Submission handling follows the same validation, consent, abuse, and delivery
  requirements as enquiries.

### Supporting content

- Content staff can manage FAQs and agreed editorial pages.
- Contact details are centrally managed and consistent.
- Legal and privacy content can be updated without a code deployment.

## Non-functional requirements

### Accessibility

- Target WCAG 2.2 AA.
- All functionality is keyboard operable.
- Forms provide programmatic labels, clear instructions, and error summaries.
- Focus is visible and predictable.
- Motion respects reduced-motion preferences.

### Performance

On representative mobile hardware at the 75th percentile:

- Largest Contentful Paint: at most 2.5 seconds
- Interaction to Next Paint: at most 200 milliseconds
- Cumulative Layout Shift: at most 0.1

Route-level JavaScript and image budgets must be agreed before UI implementation.

### Reliability

- Production deployments are reproducible and reversible.
- Enquiry delivery failures are observable and retryable.
- External service failures degrade gracefully.
- Recovery objectives and backup ownership are documented and tested.

### Security and privacy

- All untrusted input is schema-validated at a server boundary.
- Secrets never enter source control or public environment variables.
- Authorization is enforced at data and mutation boundaries.
- Personal data is minimized, encrypted in transit, access-controlled, redacted
  from logs, and deleted according to an approved schedule.
- High-risk public mutations use rate limiting and bot protection.
- Dependencies and source changes are continuously scanned.

### SEO

- Public content is server rendered and crawlable.
- Canonical URLs, robots policy, sitemap, metadata, and redirects are explicit.
- Structured data matches visible content.
- Removed inventory follows a documented redirect or archival policy.

## Acceptance and traceability

Each implementation ticket must reference one or more requirements from this
document and include measurable acceptance criteria. Open policy decisions must
not be silently encoded as implementation assumptions.

## Open decisions

Resolved (see [01-product-requirements.md](01-product-requirements.md)):

- Pagination model: numbered pagination, 12 per page; filter taxonomy driven by
  Sanity `make` and `bodyType` documents plus transmission, year, price, status,
  and axle configuration.
- VAT display: per-vehicle `priceQualifier` (export VAT-free / +VAT in UK /
  none); exact wording CLIENT TO CONFIRM.
- Sold-vehicle policy: excluded from default listing behind a "recently sold"
  toggle for a retention window (recommend 60–90 days, CLIENT TO CONFIRM), then
  detail URL stays live with a clear sold state; no blanket redirects.
- Seller uploads: required in version one (up to 8 images, 10MB each).
- Bot protection: Cloudflare Turnstile with server-side verification.
- Language: English only (`en-GB`); prices in GBP.

Still open:

- Whether to show indicative EUR/USD alongside GBP (CLIENT TO CONFIRM)
- Enquiry retention period and lawful basis
- Analytics, consent, and error-monitoring providers

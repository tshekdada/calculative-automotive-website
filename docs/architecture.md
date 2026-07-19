# Architecture

## Context

JFXM Exports needs a public, SEO-friendly commercial vehicle catalogue with
buyer enquiries and seller submissions. The system will be deployed on Vercel,
use Sanity as the editorial inventory source, and use Resend for transactional
email.

## Shape

The application is a modular monolith using the Next.js App Router.

```text
Browser / crawler
       |
Next.js routes (composition, metadata, HTTP concerns)
       |
Feature use cases (inventory, enquiries, sellers)
       |
Ports (repository, mailer, telemetry, rate limiter)
       |
Adapters (Sanity, Resend, Vercel services)
```

This keeps the early system operationally simple while preventing framework and
vendor details from becoming the domain model.

## Module boundaries

### App

`src/app` defines URLs, layouts, metadata, route handlers, and Server Actions.
Route files validate transport input, invoke a use case, and map the result to a
response. They do not contain business rules or directly query vendors.

### Features

`src/features/<feature>` owns one business capability. A mature feature may use:

```text
components/   feature-owned UI
domain/       entities, value objects, policies
application/  use cases and ports
infrastructure/ adapter implementations
schemas/      boundary validation
index.ts      public module surface
```

Only create folders when they contain real code. Imports into a feature use its
public surface; deep imports across features are prohibited.

### Shared library

`src/lib` contains stable, framework-independent primitives and shared ports.
Avoid generic `utils.ts` files. Name modules after the behaviour they provide.

### Server

`src/server` contains server-only composition shared across entry points.
External SDKs must be initialized lazily so static analysis and builds work
without production credentials.

## Planned domain model

- Vehicle: identity, slug, lifecycle status, specifications, price presentation,
  media, and provenance
- Enquiry: vehicle reference, buyer contact details, consent, status, and audit
  timestamps
- Seller submission: contact details, vehicle summary, attachments, consent,
  and status

Prices are represented as minor units plus ISO 4217 currency codes. Dates use
UTC ISO 8601 at boundaries. Vehicle identifiers are stable and never derived
from mutable titles.

## Rendering and data

- Inventory landing and vehicle detail routes: ISR with on-demand
  revalidation from signed Sanity webhooks
- Editorial information: static generation or ISR
- Search/filter state: URL search parameters for shareable, crawl-aware state
- Enquiries and submissions: Server Actions for first-party forms; Route
  Handlers for webhooks and external clients
- Client components: only interactive islands; data fetching remains server-side

### Catalogue implementation

`/used-trucks-for-sale` validates URL parameters in the inventory domain,
retrieves published Sanity vehicles through the server-only repository, and
applies filtering, status policy, sorting, and 12-item pagination on the
server. No inventory dataset is sent to a browser-side filtering library.

`/used-trucks-for-sale/[slug]` uses a parameterised GROQ query. Drafts are
excluded in GROQ; archived records are rejected by the route. Sold records keep
their detail page but use sold-specific actions. Related vehicles are loaded in
a Suspense boundary and are restricted to available records.

Both queries carry the `vehicles` cache tag. The signed Sanity webhook calls
`revalidateTag`, allowing published content changes to invalidate cached reads
without a full redeployment.

Caching keys and tags are feature-owned. Content updates invalidate the narrowest
possible tags.

## Security and privacy

Treat enquiry and seller data as personal data. Minimize collection, document
retention, restrict access, and never put it in analytics or application logs.
Every mutation requires schema validation, abuse protection, idempotency where
appropriate, and a server-side authorization decision.

Proxy or middleware may improve routing but is never the only authorization
control. Content Security Policy should be finalized after required third-party
origins are known, rather than shipping an inaccurate policy.

## Observability

Use structured logs with request/correlation IDs and redaction. Capture:

- route latency and error rate
- CMS and email adapter latency/failures
- enquiry conversion events without personal data
- Web Vitals and deployment health

Define alert thresholds and telemetry provider before public launch.

## Deployment

Preview deployments are created for pull requests and production deploys from a
protected default branch. Configuration is environment-specific and validated
at runtime. See [OPERATIONS.md](OPERATIONS.md).

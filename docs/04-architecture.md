# Solution architecture

## Overview

The marketplace is a modular monolith deployed as one Next.js application on
Vercel. It uses the App Router and Server Components by default, Sanity for
editorial inventory, Resend for transactional email, and Cloudflare Turnstile
for bot verification on the enquiry, sell-your-truck, and contact forms
(defined in [01-product-requirements.md §6–§8](01-product-requirements.md)).

```text
Visitor / crawler
        |
Vercel CDN and Next.js routes
        |
Feature application services
        |
Domain ports
   ┌────┴──────────┐
Sanity          Resend
CMS             email
```

Detailed architectural principles and boundaries are maintained in
[architecture.md](architecture.md). Decision records live in `docs/decisions/`
and are indexed in [decision-log.md](decision-log.md).

## Repository boundaries

| Area             | Responsibility                                        |
| ---------------- | ----------------------------------------------------- |
| `src/app`        | Routes, layouts, metadata, handlers, and composition  |
| `src/features`   | Domain capabilities and feature-owned UI              |
| `src/components` | Business-agnostic UI and shared layout                |
| `src/lib`        | Stable shared primitives, schemas, and service ports  |
| `src/server`     | Server-only composition and cross-entry orchestration |
| `src/sanity`     | Sanity Studio schemas, desk structure, and config     |
| `src/styles`     | Global tokens and styles                              |

Route modules remain thin. Domain logic does not directly depend on Next.js,
Sanity, Resend, or browser APIs.

## Runtime flows

### Inventory read

1. A Server Component receives validated route and search parameters.
2. The inventory use case requests data through an inventory repository port.
3. The Sanity adapter maps CMS documents into domain-safe read models.
4. The route renders the result with an explicit caching policy.
5. A signed CMS webhook invalidates narrow cache tags after publication.

### Enquiry submission

1. A Server Action receives form data.
2. The boundary validates fields, consent, honeypot, rate limit, and bot result.
3. The enquiry use case creates an idempotent submission.
4. A mailer adapter sends the sales notification and optional acknowledgement.
5. Telemetry records outcome and latency without personal data.
6. The caller receives a typed success or recoverable error result.

## Rendering strategy

| Content                       | Strategy                                    |
| ----------------------------- | ------------------------------------------- |
| Inventory and vehicle details | ISR with on-demand invalidation             |
| Stable editorial pages        | Static generation or ISR                    |
| Personalized/private data     | Dynamic server rendering                    |
| Form interaction              | Server Actions with progressive enhancement |
| Webhooks and external APIs    | Route Handlers                              |

## Security boundaries

- CMS preview, webhooks, and mutations authenticate independently.
- Proxy logic is never the sole authorization layer.
- Vendor clients are created lazily at runtime.
- Server-only modules use the `server-only` guard.
- Public form endpoints require schema validation and abuse protection.
- Logs and analytics exclude form bodies, contact details, and credentials.

## Failure handling

Expected domain failures use typed results. Unexpected failures are captured at
the entry boundary with a correlation ID. External adapters define timeouts and
map vendor errors into stable internal categories. Email delivery must not rely
on an unobservable fire-and-forget call.

## Deployment

- Pull requests receive isolated preview deployments.
- The protected default branch deploys production.
- Environment configuration is separated by deployment environment.
- Schema changes remain backward compatible during rollout.
- The previous healthy deployment is the first rollback mechanism.

## Evolution

Remain a modular monolith until measured scaling, reliability, or ownership
needs justify extraction. Likely future seams are search, enquiry processing,
and media transformation, but none should be separated speculatively.

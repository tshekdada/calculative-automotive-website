# ADR 0002: App Router and server-first rendering

- Status: Accepted
- Date: 2026-07-18

## Decision

Use the Next.js App Router with Server Components by default. Use static
generation/ISR for catalogue content and Server Actions for first-party form
mutations.

## Rationale

The marketplace is content-heavy and search-dependent. Server-first rendering
reduces browser JavaScript, supports metadata and structured data, and keeps
credentials off the client.

## Consequences

- Interactive code is isolated in small client components
- CMS webhooks trigger narrow cache invalidation
- Route handlers remain available for external integrations and webhooks

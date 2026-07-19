# ADR 0001: Modular monolith

- Status: Accepted
- Date: 2026-07-18

## Decision

Build one Next.js deployable organized into domain feature modules with explicit
ports for Sanity, email, telemetry, and other infrastructure.

## Rationale

The product is early and its public experiences share content, deployment, and
transactions. A monolith minimizes operational overhead. Domain modules and
ports preserve boundaries and allow an adapter or capability to be extracted if
measured scale or team ownership later justifies it.

## Consequences

- One repository and deployment pipeline
- Fast cross-feature delivery
- Boundary discipline enforced through review and lint conventions
- No distributed transactions or service infrastructure at this stage

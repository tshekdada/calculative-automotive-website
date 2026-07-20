# Calculative Automotive Marketplace

Production foundation for Calculative Automotive's vehicle marketplace.

The repository contains the architecture, development tooling, quality gates,
the Sanity content model with an embedded Studio at `/studio`, and public
server-rendered vehicle catalogue and detail routes.

## Prerequisites

- Node.js 22 LTS (22.13 or newer)
- npm 10+

## Get started

```bash
cp .env.example .env.local
npm ci
npm run dev
```

The development server serves the catalogue at `/used-trucks-for-sale`,
individual vehicles at `/used-trucks-for-sale/[slug]`, and the content Studio
at `/studio` (sign in with the project's Sanity account).

```bash
npm run check
npm run test
npm run build
```

## Stack

- Next.js 16 and React 19 with the App Router
- TypeScript in strict mode
- Tailwind CSS 4
- Zod for runtime configuration validation
- Vitest and Testing Library
- ESLint and Prettier
- Sanity CMS, Resend, and Vercel as planned infrastructure adapters

SDKs for planned integrations are deliberately not installed until their first
adapter is implemented.

## Repository map

```text
src/
  app/          Route composition, catalogue, vehicle details, and /studio
  components/   Reusable presentation components
  features/     Domain modules (inventory, enquiries, sellers)
  lib/          Framework-independent shared utilities and service ports
  sanity/       Sanity Studio schemas, desk structure, and config
  server/       Server-only application orchestration
  styles/       Global design tokens and styles
  types/        Cross-cutting TypeScript declarations
tests/          Test setup and higher-level tests
docs/           Architecture, operations, standards, and decisions
```

Start with [docs/architecture.md](docs/architecture.md), then read
[CONTRIBUTING.md](CONTRIBUTING.md) before making changes.

Catalogue operations are documented in [docs/cms-guide.md](docs/cms-guide.md)
and automated coverage in [docs/testing.md](docs/testing.md).

## Delivery

Pull requests run formatting, linting, type checking, tests, and a production
build. Dependabot keeps npm and GitHub Actions dependencies current and raises
vulnerability alerts.

## Ownership and support

This is proprietary software owned by Calculative Automotive. Report security concerns
using the private process in [SECURITY.md](SECURITY.md).

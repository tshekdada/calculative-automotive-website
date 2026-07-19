# JFXM Exports Marketplace

Production foundation for JFXM Exports' commercial vehicle marketplace.

The repository currently contains architecture, development tooling, quality
gates, and deployment conventions. It intentionally contains **no pages** yet.

## Prerequisites

- Node.js 22 LTS (22.13 or newer)
- npm 10+

## Get started

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Until the first route is implemented, the development server has no public page
to render. Use the quality commands below to verify the foundation.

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
  app/          Route composition only; currently page-free
  components/   Reusable presentation components
  features/     Domain modules (inventory, enquiries, sellers)
  lib/          Framework-independent shared utilities and service ports
  server/       Server-only application orchestration
  styles/       Global design tokens and styles
  types/        Cross-cutting TypeScript declarations
tests/          Test setup and higher-level tests
docs/           Architecture, operations, standards, and decisions
```

Start with [docs/architecture.md](docs/architecture.md), then read
[CONTRIBUTING.md](CONTRIBUTING.md) before making changes.

## Delivery

Pull requests run formatting, linting, type checking, tests, a production build,
dependency review, and CodeQL analysis. Dependabot keeps npm and GitHub Actions
dependencies current.

## Ownership and support

This is proprietary software owned by JFXM Exports. Report security concerns
using the private process in [SECURITY.md](SECURITY.md).

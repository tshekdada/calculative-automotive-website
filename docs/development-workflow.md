# Development workflow

The engineering rules themselves live in
[CONTRIBUTING.md](../CONTRIBUTING.md) and
[CODING_STANDARDS.md](CODING_STANDARDS.md). This document describes the
day-to-day loop.

## First-time setup

```bash
cp .env.example .env.local   # fill in values per docs/environment-variables.md
npm ci
npm run dev
```

Node.js 22 LTS and npm 10+ are required (enforced via `engines`, `.nvmrc`, and
`.node-version`).

## Daily loop

1. Branch from `master` (short-lived, focused).
2. Write or update a failing test first where behaviour changes.
3. Implement, keeping route files thin and domain logic framework-free.
4. Run the quality gate locally before pushing:

```bash
npm run check        # format:check + lint + typecheck + unit tests
npm run build        # production build
npm run test:e2e     # Playwright, once routes exist for the change
```

`npm run format` and `npm run lint:fix` fix most issues automatically.

## Pull requests

- Open a PR against `master` using the repository template.
- CI must pass: formatting, lint, typecheck, unit tests with the 80% coverage
  floor, production build, dependency review, and CodeQL.
- Squash merge with a Conventional Commit subject.
- Consequential technical choices need an ADR in `docs/decisions/` (indexed in
  [decision-log.md](decision-log.md)) in the same PR.

## Where work goes

| Change                    | Location                                    |
| ------------------------- | ------------------------------------------- |
| New route or metadata     | `src/app`                                   |
| Domain behaviour          | `src/features/<feature>`                    |
| Reusable presentation     | `src/components`                            |
| Shared utilities or ports | `src/lib`                                   |
| Server-only orchestration | `src/server`                                |
| Unit tests                | Beside the code under test (`*.test.ts(x)`) |
| End-to-end tests          | `tests/e2e`                                 |

## Definition of done

A change is done when its acceptance criteria, tests, accessibility behaviour,
and documentation are complete and CI is green — not merely when it renders.
See the fuller definition in [01-project-charter.md](01-project-charter.md).

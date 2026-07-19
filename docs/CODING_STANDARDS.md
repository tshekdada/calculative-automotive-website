# Coding standards

## TypeScript

- Strict mode is mandatory; avoid `any` and non-null assertions.
- Parse unknown data at boundaries and infer types from schemas.
- Prefer discriminated unions for state and `Result` for expected failures.
- Use `import type` for type-only dependencies.
- Model money as integer minor units with an explicit currency.

## React and Next.js

- Server Components are the default.
- Keep `use client` boundaries small and leaf-oriented.
- Route files compose features; they do not own domain logic.
- Use `next/image`, framework metadata, and semantic HTML.
- Await asynchronous request APIs and validate all route parameters.
- Initialize vendor SDKs lazily, never at module evaluation time.

## Naming

- Files and route segments: `kebab-case`
- Components and exported types: `PascalCase`
- Functions and variables: `camelCase`
- Constants only when truly immutable: `UPPER_SNAKE_CASE`
- Tests: colocated `*.test.ts(x)` for units; `tests/` for cross-module tests

## Imports

Use `@/` for imports across directories and relative imports within a small
module. Features may depend on `lib`; features must not deep-import one another.
Avoid barrel exports except for a feature's intentional public API.

## Errors and logging

Expected business outcomes are typed. Unexpected errors are captured once at the
boundary with correlation context. Logs are structured and redact personal data,
tokens, headers, message bodies, and form contents.

## Accessibility and performance

Target WCAG 2.2 AA. Keyboard access, focus visibility, labels, headings, reduced
motion, and sufficient contrast are acceptance criteria. Set explicit image
dimensions and performance budgets before the first public page.

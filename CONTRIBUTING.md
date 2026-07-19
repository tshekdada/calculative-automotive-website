# Contributing

## Workflow

1. Create a short-lived branch from `master`.
2. Keep changes focused and include tests for behaviour.
3. Run `npm run check` and `npm run build`.
4. Open a pull request using the repository template.
5. Obtain review and pass all required checks before squash merging.

Use Conventional Commit-style subjects (`feat:`, `fix:`, `docs:`, `chore:`,
`refactor:`, `test:`). Keep the first line imperative and under 72 characters.

## Engineering rules

- Keep route files thin; business rules belong in feature use cases.
- Validate all untrusted input at the boundary with Zod.
- Prefer Server Components. Use client components only for interactivity.
- Never expose secrets through `NEXT_PUBLIC_` variables.
- Initialize CMS, email, database, and telemetry clients lazily.
- Return typed domain results for expected failures; reserve exceptions for
  unexpected failures.
- Do not log personal data, enquiry text, credentials, or access tokens.
- Add accessible labels, keyboard behaviour, and visible focus states to UI.
- Use semantic tokens from `globals.css`; do not introduce arbitrary colours.
- Add an ADR in `docs/decisions/` for consequential or hard-to-reverse choices.

## Testing

Tests should follow the testing pyramid:

- Unit tests for domain rules and pure transformations
- Integration tests for adapters and application use cases
- End-to-end tests for critical buyer and seller journeys once pages exist

Test observable behaviour, not implementation details. New or changed production
code should maintain the configured 80% coverage floor.

## Pull request size

Prefer changes under roughly 400 lines of production code. Separate mechanical
refactors, dependency upgrades, and product behaviour where practical.

# Testing the vehicle catalogue

## Commands

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

Vitest covers URL parsing and serialisation, status visibility, search, facets,
ranges, price and year sorting, specification filtering, pagination, and
similar-vehicle selection.

Playwright covers the public catalogue journey, search, filtering, clearing,
vehicle navigation, missing-image fallback, status-specific actions, 404
handling, keyboard access, and desktop/mobile projects.

## Test data

The development Sanity dataset contains five Stage 3 fixtures:

| Stock | Vehicle                   | Status      |
| ----- | ------------------------- | ----------- |
| 3001  | Volvo FH tractor unit     | Available   |
| 3002  | DAF CF rigid truck        | Available   |
| 3003  | Scania P410 tipper        | Coming soon |
| 3004  | Mercedes-Benz Arocs rigid | Reserved    |
| 3005  | MAN TGX tractor unit      | Sold        |

The E2E suite targets these stable slugs and stock numbers. Do not rename or
delete them without updating the documented fixture strategy. Unit tests use
local factories and do not depend on Sanity availability.

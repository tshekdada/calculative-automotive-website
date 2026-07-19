# Decision log

Architectural decision records live in `docs/decisions/`, one file per
decision, numbered sequentially. This log is the index.

| ADR                                                | Decision                                                      | Status   |
| -------------------------------------------------- | ------------------------------------------------------------- | -------- |
| [0001](decisions/0001-modular-monolith.md)         | Build as a modular monolith with feature modules              | Accepted |
| [0002](decisions/0002-app-router-and-rendering.md) | App Router, Server Components by default, ISR for inventory   | Accepted |
| [0003](decisions/0003-embedded-sanity-studio.md)   | Sanity Studio embedded at /studio behind a client boundary    | Accepted |
| [0004](decisions/0004-content-model-completion.md) | Five-status lifecycle, no CMS nav, private production dataset | Accepted |

## Foundation decisions without a dedicated ADR

Recorded here for traceability; promote any of these to a full ADR if it is
ever revisited.

- **Stack**: Next.js App Router, TypeScript strict, Tailwind CSS 4, Sanity,
  Resend, Cloudflare Turnstile, Vercel, Vitest, Playwright (per the approved
  product requirements).
- **Folder structure**: domain logic lives in `src/features/<feature>` modules
  rather than technology-grouped folders (`components/vehicles`, `lib/sanity`),
  so that a feature's UI, use cases, and adapters stay together (see
  [architecture.md](architecture.md)).
- **Integration SDKs deferred**: `next-sanity`, Resend, and Turnstile SDKs are
  not installed until their first adapter is implemented, keeping the
  dependency tree honest.
- **Env validation**: Zod schemas behind accessors in `src/lib/env/`;
  server-only module guarded with `server-only`.
- **Quality gate**: zero-warning ESLint, Prettier, strict `tsc`, and Vitest
  with an 80% coverage floor — all enforced in CI. Dependabot covers dependency
  updates and vulnerability alerts.
- **No CodeQL or dependency-review workflows**: the repository is private and
  those features require a GitHub Advanced Security license; the business chose
  to stay private without it (2026-07-19). Revisit if the repo goes public or
  GHAS is purchased.
- **Generated files**: `next-env.d.ts` is excluded from formatting because
  Next.js regenerates it.

## Adding a decision

1. Copy the format of an existing ADR: context, decision, consequences.
2. Number it sequentially in `docs/decisions/`.
3. Add a row to the table above in the same pull request.

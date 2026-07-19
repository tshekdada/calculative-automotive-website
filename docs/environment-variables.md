# Environment variables

All runtime configuration is read through the validated accessors in
`src/lib/env/`. Application code must never read `process.env` directly outside
those modules. Validation uses Zod and fails fast with a clear error when a
required value is missing or malformed.

- `src/lib/env/client.ts` — browser-safe variables (`NEXT_PUBLIC_` prefix only)
- `src/lib/env/server.ts` — server-only variables, guarded by `server-only`

`.env.example` lists every variable with empty values. Copy it to `.env.local`
for local development; `.env.local` is git-ignored and must never be committed.

## Variables

| Variable                         | Scope  | Required   | Used by                                          |
| -------------------------------- | ------ | ---------- | ------------------------------------------------ |
| `NEXT_PUBLIC_APP_URL`            | Client | Yes        | Metadata base URL, canonical URLs                |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Client | Yes        | Sanity client and embedded Studio                |
| `NEXT_PUBLIC_SANITY_DATASET`     | Client | Yes        | Sanity client and embedded Studio                |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Client | Defaulted  | Sanity API date version (default `2026-07-01`)   |
| `SANITY_API_READ_TOKEN`          | Server | Production | Private-dataset reads and draft preview          |
| `SANITY_REVALIDATE_SECRET`       | Server | Production | Revalidation webhook signature verification      |
| `RESEND_API_KEY`                 | Server | Later      | Resend email adapter (unused until implemented)  |
| `ENQUIRY_FROM_EMAIL`             | Server | Later      | Sender identity for transactional email          |
| `ENQUIRY_TO_EMAIL`               | Server | Later      | Destination mailbox for enquiries                |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Client | Later      | Cloudflare Turnstile widget (unused until forms) |
| `TURNSTILE_SECRET_KEY`           | Server | Later      | Turnstile server-side token verification         |

"Later" variables (Resend, Turnstile) are declared ahead of their adapters so
environments can be prepared, but they are not yet included in the validation
schemas. Add each one to the appropriate schema in `src/lib/env/` in the same
change that first uses it, together with a test. The Sanity variables are
validated in `src/lib/env/` today; "Production" secrets are optional locally
(the public `development` dataset needs no token) but required in Vercel. See
[cms-setup.md](cms-setup.md) for how to create them.

## Rules

- Secrets never receive the `NEXT_PUBLIC_` prefix; anything with that prefix is
  compiled into the browser bundle.
- Values live in `.env.local` locally and in Vercel project environment
  variables for preview and production. Use `vercel env pull` to sync.
- CI provides only the variables the production build genuinely needs (see
  `.github/workflows/ci.yml`).
- Rotate any value that is ever exposed, and record the rotation owner and date
  in the environment register (see [10-handover.md](10-handover.md)).

## Adding a variable

1. Add the empty entry to `.env.example` with a comment.
2. Document it in the table above.
3. Add it to the client or server schema in `src/lib/env/` with validation and
   a test.
4. Configure the value in Vercel for every environment that needs it before the
   dependent code deploys.

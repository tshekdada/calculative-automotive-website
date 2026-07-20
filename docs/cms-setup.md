# CMS setup

Sanity project: `uuc9kdml` (jfxm-exports-website) · Datasets: `production`
(private documents) and `development` (public, for local work).

## Local setup

1. `cp .env.example .env.local` and fill in:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID=uuc9kdml`
   - `NEXT_PUBLIC_SANITY_DATASET=development`
   - `NEXT_PUBLIC_SANITY_API_VERSION=2026-07-01`
2. `npm ci && npm run dev`
3. Open http://localhost:3000/studio and sign in with the Sanity account
   (GitHub provider for the current owner account).
4. If the Studio shows a CORS notice, register the origin:
   `npx sanity cors add http://localhost:3000 --credentials`
   (already done for this machine).

The production and preview URLs must also be added as CORS origins at deploy
time.

## Tokens and secrets

- **`SANITY_API_READ_TOKEN`** — create at
  https://www.sanity.io/manage/project/uuc9kdml/api under Tokens with
  **Viewer** permissions. Required in production (the production dataset is
  private) and for draft preview. Never expose it to the browser; never use a
  write token in the application.
- **`SANITY_REVALIDATE_SECRET`** — any long random string. Configure the same
  value in the Sanity webhook (below) and in Vercel.

## Publish-to-site revalidation webhook

At https://www.sanity.io/manage/project/uuc9kdml/api → Webhooks, create:

- URL: `https://<production-domain>/api/webhooks/sanity`
- Dataset: `production`
- Trigger on: create, update, delete
- Filter: `_type in ["vehicle", "make", "bodyType", "faq", "faqCategory", "page", "siteSettings", "testimonial"]`
- Projection: `{ _type }`
- Secret: the `SANITY_REVALIDATE_SECRET` value

The handler verifies the signature, maps the document type to cache tags, and
revalidates only affected content.

## Inviting the owner

1. https://www.sanity.io/manage/project/uuc9kdml → Members → Invite.
2. Invite the owner's email with the **Editor** role — full content control,
   no schema or token administration.
3. The owner signs in at `https://<production-domain>/studio` with the invited
   account. Send them the studio-basics walkthrough during handover
   (see [10-handover.md](10-handover.md)).

## Sample data guidance

For development only, in the `development` dataset:

- Create a couple of makes (e.g. Scania, DAF) and body types (Tipper, Curtain
  Side) — real vocabulary, no invented business claims.
- Create vehicles with clearly fake stock numbers (e.g. `DEV-001`) and
  placeholder photography you have rights to use.
- Never copy real customer data, invent testimonials, statistics, or claims —
  anything client-facing must come through
  [04-content-confirmation-list.md](04-content-confirmation-list.md).
- Never enter sample data into the `production` dataset.

### Seeding the e2e/demo fixture vehicles

`tests/e2e/catalogue.spec.ts` depends on four specific sample vehicles
existing in the `development` dataset (matched by title, slug, and status).
To (re-)create them:

```bash
npx sanity exec scripts/seed-development-vehicles.mjs --with-user-token
npx sanity exec scripts/upload-vehicle-fixture-images.mjs --with-user-token
```

Both scripts read the target dataset from `.env.local`'s
`NEXT_PUBLIC_SANITY_DATASET` and are idempotent — safe to re-run; each skips
any vehicle/image that already exists rather than duplicating it. The first
script creates the vehicle documents; the second attaches photos from
`public/images/vehicles/` by stock number.

## Type generation

`npm run typegen` extracts the schema and regenerates `sanity.types.ts`
(committed, linted/formatted as generated code). Run it after any schema or
GROQ query change. Runtime safety still comes from the zod validation in the
Sanity adapter — the generated types are compile-time only.

# Calculative Automotive Rebrand — Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace every JFXM Exports-specific identity, route, and copy reference in the running application and repository configuration with Calculative Automotive's, add schema support for the new "We ship to" homepage section, and clean the Sanity `development` dataset of JFXM sample data — without redesigning the visual system or building any new pages.

**Architecture:** No architectural changes. This is a rename/rescope pass across existing files: route folder rename (`used-trucks-for-sale` → `vehicles-for-sale`), brand-string replacement, one new optional field on the `siteSettings` schema (TDD'd through the existing domain/adapter/GROQ layers), and Sanity CLI content operations. Every task ends with the existing quality gate (`npm run check`) passing.

**Tech Stack:** Next.js App Router, TypeScript, Zod, Sanity (`next-sanity`, Sanity CLI), Vitest, GitHub CLI (`gh`).

## Global Constraints

- No new schema fields on `vehicle` (per design spec §2 — cars reuse existing shared fields).
- Pricing stays GBP-only; no currency-schema changes (per design spec, decision 2).
- New route `/request-a-vehicle` is **not** built or added to navigation in this plan — routing placement only happens when that page actually exists (design spec §5, §7 "explicitly out of scope").
- Visual identity (palette, fonts, spacing tokens) is **not** changed in this plan (design spec, decision 7).
- Every task must leave `npm run check` (format:check, lint, typecheck, test) and `npm run build` passing before its commit.
- Zero remaining case-insensitive matches for `jfxm` in `src/`, `tests/`, `README.md`, `package.json` after Task 6's verification sweep (excluding this plan document and the design spec, which are historical records, and excluding `.claude/settings.local.json`, which is operator-local tooling config, not product content).

## Deferred to future plans (intentionally not built here)

This plan builds the rebrand _foundation_ — names, routes, schema plumbing. It deliberately does not build:

- The full homepage UI (hero, latest-vehicles section, "Why Choose Us" bullets, testimonials block, "We ship to" strip). Task 4 keeps the homepage as a plain placeholder — same shape as today, just correctly branded — and Task 2 adds only the `shippingDestinations` schema field the future "We ship to" component will read from. Building the real homepage is comparable in size to the earlier catalogue/detail-page slice and belongs in its own plan.
- `/request-a-vehicle` and `/sell-your-vehicle` as working pages/forms — routing and naming only (Task 3), per the design spec §5.
- Any content requiring client confirmation (design spec §6) — real phone number, legal name, testimonials, business-hours policy, VAT/export wording, shipping claims. `siteSettings` content stays whatever it currently holds; no task in this plan publishes new client-facing claims.
- The four approved spec documents (`01-product-requirements.md` etc.) — a separate documentation-authoring pass, not a code plan.

---

### Task 1: Rename the repository and package identity

**Files:**

- Modify: `package.json:2` (name), `package.json:5` (description)
- Modify: `README.md:1` (title), `README.md:3` (intro line), `README.md:75` (ownership line)
- Remote: rename the GitHub repository via `gh`

**Interfaces:** None — this task has no code interfaces consumed or produced by other tasks.

- [ ] **Step 1: Update `package.json`**

Change:

```json
  "name": "jfxm-exports-website",
```

to:

```json
  "name": "calculative-automotive-website",
```

Change:

```json
  "description": "Commercial vehicle marketplace for JFXM Exports",
```

to:

```json
  "description": "Vehicle marketplace for Calculative Automotive",
```

- [ ] **Step 2: Update `README.md`**

Change line 1 from:

```markdown
# JFXM Exports Marketplace
```

to:

```markdown
# Calculative Automotive Marketplace
```

Change line 3 from:

```markdown
Production foundation for JFXM Exports' commercial vehicle marketplace.
```

to:

```markdown
Production foundation for Calculative Automotive's vehicle marketplace.
```

Change line 75 from:

```markdown
This is proprietary software owned by JFXM Exports. Report security concerns
```

to:

```markdown
This is proprietary software owned by Calculative Automotive. Report security concerns
```

- [ ] **Step 3: Rename the GitHub repository**

Run:

```bash
gh repo rename calculative-automotive-website --repo collinsobasuyi/jfxm-exports-website
```

Expected: prompt confirms the rename; `gh` updates the local `origin` remote automatically.

Verify:

```bash
git remote -v
```

Expected: both `fetch` and `push` URLs contain `calculative-automotive-website`. If they still show the old name, run:

```bash
git remote set-url origin https://github.com/collinsobasuyi/calculative-automotive-website.git
```

- [ ] **Step 4: Verify the build still passes**

Run: `npm run check && npm run build`
Expected: all pass (this task touches no application code, only metadata files).

- [ ] **Step 5: Commit**

```bash
git add package.json README.md
git commit -m "chore: rename repository and package to Calculative Automotive"
```

---

### Task 2: Add `shippingDestinations` to site settings (TDD)

**Files:**

- Modify: `src/features/settings/domain/site-settings.ts`
- Modify: `src/features/settings/adapters/sanity/map-settings.ts`
- Modify: `src/features/settings/adapters/sanity/map-settings.test.ts`
- Modify: `src/features/settings/adapters/sanity/repository.ts`
- Modify: `src/sanity/schemas/site-settings.ts:192` (insert after the `exportSteps` field, before `defaultSeoTitle`)

**Interfaces:**

- Produces: `ShippingDestination` type (`{ country: string, flag?: string }`) and `SiteSettings.shippingDestinations: readonly ShippingDestination[]`, consumed by any future homepage "We ship to" component (not built in this plan).

- [ ] **Step 1: Write the failing tests**

In `src/features/settings/adapters/sanity/map-settings.test.ts`, add two new `it` blocks inside the existing `describe('parseSiteSettingsDocument', ...)`:

```ts
it('maps shipping destinations when present', () => {
  const settings = parseSiteSettingsDocument({
    shippingDestinations: [
      { country: 'Botswana', flag: '🇧🇼' },
      { country: 'South Africa', flag: '🇿🇦' },
    ],
  })

  expect(settings?.shippingDestinations).toEqual([
    { country: 'Botswana', flag: '🇧🇼' },
    { country: 'South Africa', flag: '🇿🇦' },
  ])
})

it('defaults shipping destinations to an empty array when absent', () => {
  const settings = parseSiteSettingsDocument({
    businessName: 'Calculative Automotive',
  })

  expect(settings?.shippingDestinations).toEqual([])
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/features/settings/adapters/sanity/map-settings.test.ts`
Expected: FAIL — `settings?.shippingDestinations` is `undefined`, not matching the expected arrays/empty array (the field does not exist on the parsed type yet, so TypeScript would also fail at typecheck; the immediate test failure is the assertion mismatch).

- [ ] **Step 3: Add the domain type**

In `src/features/settings/domain/site-settings.ts`, add after the `SocialLinks` type:

```ts
export type ShippingDestination = Readonly<{
  country: string
  flag?: string
}>
```

Add `shippingDestinations: readonly ShippingDestination[]` as a new field in the `SiteSettings` type, immediately after `socialLinks: SocialLinks`:

```ts
  socialLinks: SocialLinks
  shippingDestinations: readonly ShippingDestination[]
```

- [ ] **Step 4: Extend the Zod mapping schema**

In `src/features/settings/adapters/sanity/map-settings.ts`, add to `settingsDocumentSchema` (after the `socialLinks` field):

```ts
  shippingDestinations: z
    .array(z.object({ country: z.string(), flag: optionalString }))
    .nullish()
    .transform((value) => value ?? []),
```

In the `parseSiteSettingsDocument` return object, add (after `socialLinks: { ... }`):

```ts
    shippingDestinations: document.shippingDestinations,
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npx vitest run src/features/settings/adapters/sanity/map-settings.test.ts`
Expected: PASS, all tests in the file green.

- [ ] **Step 6: Extend the GROQ projection**

In `src/features/settings/adapters/sanity/repository.ts`, add `shippingDestinations,` to the `siteSettingsQuery` projection, after `socialLinks,`:

```ts
export const siteSettingsQuery = defineQuery(
  `*[_type == "siteSettings"][0]{
    businessName,
    phone,
    whatsappNumber,
    email,
    addressLines,
    openingHours,
    appointmentNotice,
    socialLinks,
    shippingDestinations,
    organisationLegalName,
    vatNumber,
    companyRegNumber,
    footerText
  }`,
)
```

- [ ] **Step 7: Add the Sanity Studio schema field**

In `src/sanity/schemas/site-settings.ts`, insert immediately after the `exportSteps` field (after its closing `}),` at line 192) and before `defaultSeoTitle`:

```ts
    defineField({
      name: 'shippingDestinations',
      title: 'Countries we ship to',
      type: 'array',
      group: 'export',
      description: 'Shown as a "We ship to" list on the homepage.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'country',
              title: 'Country',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'flag',
              title: 'Flag emoji',
              type: 'string',
              description: 'Optional, e.g. 🇧🇼',
            }),
          ],
          preview: {
            select: { title: 'country', subtitle: 'flag' },
          },
        },
      ],
    }),
```

- [ ] **Step 8: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all tests pass. If `format:check` fails, run `npm run format` and re-check.

- [ ] **Step 9: Commit**

```bash
git add src/features/settings src/sanity/schemas/site-settings.ts
git commit -m "feat: add shipping destinations to site settings"
```

---

### Task 3: Rename `/used-trucks-for-sale` to `/vehicles-for-sale` throughout the app

**Files:**

- Rename: `src/app/(site)/used-trucks-for-sale/` → `src/app/(site)/vehicles-for-sale/` (folder, via `git mv`)
- Modify: `src/app/(site)/vehicles-for-sale/page.tsx` (after rename)
- Modify: `src/app/(site)/vehicles-for-sale/[slug]/page.tsx` (after rename)
- Modify: `src/app/(site)/vehicles-for-sale/[slug]/not-found.tsx` (after rename)
- Modify: `src/components/catalogue/catalogue-filters.tsx`
- Modify: `src/components/catalogue/catalogue-sort.tsx`
- Modify: `src/components/vehicle/vehicle-card.tsx`
- Modify: `src/components/vehicle/vehicle-card.test.tsx`
- Modify: `src/components/layout/navigation.ts`
- Modify: `src/components/layout/site-header.tsx:50`
- Modify: `next.config.ts` (add redirects)

**Interfaces:**

- Consumes: `Vehicle.slug` (existing, from `src/features/inventory/domain/vehicle.ts`) — unchanged.
- Produces: no new interfaces; this is a URL-string rename only.

- [ ] **Step 1: Write the failing test for the card link**

In `src/components/vehicle/vehicle-card.test.tsx`, change the expected href from:

```ts
    ).toHaveAttribute('href', '/used-trucks-for-sale/scania-p410-tipper-2458')
```

to:

```ts
    ).toHaveAttribute('href', '/vehicles-for-sale/scania-p410-tipper-2458')
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run src/components/vehicle/vehicle-card.test.tsx`
Expected: FAIL — actual href is still `/used-trucks-for-sale/scania-p410-tipper-2458`.

- [ ] **Step 3: Rename the route folder**

```bash
git mv "src/app/(site)/used-trucks-for-sale" "src/app/(site)/vehicles-for-sale"
```

- [ ] **Step 4: Update `vehicle-card.tsx`**

Change:

```tsx
        href={`/used-trucks-for-sale/${vehicle.slug}` as Route}
```

to:

```tsx
        href={`/vehicles-for-sale/${vehicle.slug}` as Route}
```

- [ ] **Step 5: Run the card test to verify it passes**

Run: `npx vitest run src/components/vehicle/vehicle-card.test.tsx`
Expected: PASS.

- [ ] **Step 6: Update the catalogue page (`src/app/(site)/vehicles-for-sale/page.tsx`)**

Change the metadata block from:

```tsx
export const metadata: Metadata = {
  title: 'Used Trucks For Sale',
  description:
    'Browse used commercial vehicles available for UK sale and worldwide export from JFXM Exports.',
  alternates: { canonical: '/used-trucks-for-sale' },
}
```

to:

```tsx
export const metadata: Metadata = {
  title: 'Vehicles For Sale',
  description:
    'Browse quality cars and trucks sourced from the UK for export to Botswana, Zimbabwe, Namibia, and South Africa.',
  alternates: { canonical: '/vehicles-for-sale' },
}
```

Change the page header from:

```tsx
          <h1 className="text-3xl font-bold md:text-4xl">
            Used Trucks For Sale
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-600">
            Browse commercial vehicles for UK use and worldwide export. Search
            by make, model, body type, registration, or stock number.
          </p>
```

to:

```tsx
          <h1 className="text-3xl font-bold md:text-4xl">
            Vehicles For Sale
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-600">
            Browse quality cars and trucks for export to Southern Africa.
            Search by make, model, body type, registration, or stock number.
          </p>
```

Change the pagination href builder from:

```tsx
return `/used-trucks-for-sale${pageQuery ? `?${pageQuery}` : ''}`
```

to:

```tsx
return `/vehicles-for-sale${pageQuery ? `?${pageQuery}` : ''}`
```

Change the empty-state block from:

```tsx
                  <h2 className="text-2xl font-semibold">
                    No trucks match your filters
                  </h2>
                  <p className="mt-2 text-slate-600">
                    Clear the filters or contact us about the vehicle you need.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <Link
                      className="rounded-button bg-navy-700 px-5 py-3 font-semibold text-white"
                      href={'/used-trucks-for-sale' as Route}
                    >
                      Clear filters
                    </Link>
```

to:

```tsx
                  <h2 className="text-2xl font-semibold">
                    No vehicles match your filters
                  </h2>
                  <p className="mt-2 text-slate-600">
                    Clear the filters or contact us about the vehicle you need.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <Link
                      className="rounded-button bg-navy-700 px-5 py-3 font-semibold text-white"
                      href={'/vehicles-for-sale' as Route}
                    >
                      Clear filters
                    </Link>
```

- [ ] **Step 7: Update `catalogue-filters.tsx`**

Change:

```tsx
    <form action="/used-trucks-for-sale" className="space-y-5">
```

to:

```tsx
    <form action="/vehicles-for-sale" className="space-y-5">
```

Change:

```tsx
<Link
  href={'/used-trucks-for-sale' as Route}
  className="rounded-button border-navy-700 text-navy-700 inline-flex min-h-11 items-center justify-center border font-semibold"
>
  Clear filters
</Link>
```

to:

```tsx
<Link
  href={'/vehicles-for-sale' as Route}
  className="rounded-button border-navy-700 text-navy-700 inline-flex min-h-11 items-center justify-center border font-semibold"
>
  Clear filters
</Link>
```

- [ ] **Step 8: Update `catalogue-sort.tsx`**

Change:

```tsx
    <form action="/used-trucks-for-sale" className="flex items-center gap-2">
```

to:

```tsx
    <form action="/vehicles-for-sale" className="flex items-center gap-2">
```

- [ ] **Step 9: Update the vehicle detail page (`src/app/(site)/vehicles-for-sale/[slug]/page.tsx`)**

Change:

```tsx
;`${vehicle.title}, stock #${vehicle.stockNumber}, ${price}. Contact JFXM Exports for details.`
```

to:

```tsx
;`${vehicle.title}, stock #${vehicle.stockNumber}, ${price}. Contact Calculative Automotive for details.`
```

Change:

```tsx
    alternates: { canonical: `/used-trucks-for-sale/${vehicle.slug}` },
```

to:

```tsx
    alternates: { canonical: `/vehicles-for-sale/${vehicle.slug}` },
```

Change the breadcrumbs:

```tsx
            { label: 'Used Trucks For Sale', href: '/used-trucks-for-sale' },
```

to:

```tsx
            { label: 'Vehicles For Sale', href: '/vehicles-for-sale' },
```

Change the back-to-inventory link:

```tsx
<Link
  href={'/used-trucks-for-sale' as Route}
  className="text-navy-600 font-semibold hover:underline"
>
  ← Back to inventory
</Link>
```

to:

```tsx
<Link
  href={'/vehicles-for-sale' as Route}
  className="text-navy-600 font-semibold hover:underline"
>
  ← Back to inventory
</Link>
```

- [ ] **Step 10: Update the vehicle not-found page (`src/app/(site)/vehicles-for-sale/[slug]/not-found.tsx`)**

Change the whole file body from:

```tsx
export default function VehicleNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">This truck is no longer listed</h1>
      <p className="mt-3 text-slate-600">
        It may have been removed or the address may be incorrect.
      </p>
      <Link
        href={'/used-trucks-for-sale' as Route}
        className="rounded-button bg-navy-700 mt-6 inline-flex min-h-12 items-center px-6 font-semibold text-white"
      >
        Browse current trucks
      </Link>
    </div>
  )
}
```

to:

```tsx
export default function VehicleNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">This vehicle is no longer listed</h1>
      <p className="mt-3 text-slate-600">
        It may have been removed or the address may be incorrect.
      </p>
      <Link
        href={'/vehicles-for-sale' as Route}
        className="rounded-button bg-navy-700 mt-6 inline-flex min-h-12 items-center px-6 font-semibold text-white"
      >
        Browse current vehicles
      </Link>
    </div>
  )
}
```

- [ ] **Step 11: Update navigation (`src/components/layout/navigation.ts`)**

Change:

```ts
export const primaryNavigation = [
  { href: '/', label: 'Home' },
  { href: '/used-trucks-for-sale', label: 'Used Trucks For Sale' },
  { href: '/sell-your-truck', label: 'Sell Your Truck' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact Us' },
] as const
```

to:

```ts
export const primaryNavigation = [
  { href: '/', label: 'Home' },
  { href: '/vehicles-for-sale', label: 'Vehicles For Sale' },
  { href: '/sell-your-vehicle', label: 'Sell Your Vehicle' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact Us' },
] as const
```

Note: `/sell-your-vehicle` has no page yet (same pre-existing state as `/sell-your-truck` before this change — it 404s until a future slice builds it). This task only renames the label/href to match the new IA; it does not build the page.

- [ ] **Step 12: Update the header CTA (`src/components/layout/site-header.tsx:50`)**

Change:

```tsx
<ButtonLink href="/used-trucks-for-sale">View Trucks</ButtonLink>
```

to:

```tsx
<ButtonLink href="/vehicles-for-sale">View Vehicles</ButtonLink>
```

- [ ] **Step 13: Add redirects for the old routes**

In `next.config.ts`, add a `redirects` function to `nextConfig`, after the `images` block:

```ts
  async redirects() {
    return [
      {
        source: '/used-trucks-for-sale/:path*',
        destination: '/vehicles-for-sale/:path*',
        permanent: true,
      },
      {
        source: '/sell-your-truck/:path*',
        destination: '/sell-your-vehicle/:path*',
        permanent: true,
      },
    ]
  },
```

- [ ] **Step 14: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass. The build step also confirms the renamed route folder produces the expected `/vehicles-for-sale` and `/vehicles-for-sale/[slug]` routes (check the build output route list).

- [ ] **Step 15: Verify no old route references remain in source**

Run:

```bash
grep -rn "used-trucks-for-sale\|sell-your-truck" src/
```

Expected: no output (empty). If any lines print, they were missed in Steps 6–13 — fix them and re-run this check.

- [ ] **Step 16: Commit**

```bash
git add -A
git commit -m "feat: rename /used-trucks-for-sale to /vehicles-for-sale

Renames the catalogue and vehicle-detail routes to reflect the
cars-and-trucks scope, updates every internal link/nav/metadata
reference, and adds permanent redirects from the old paths."
```

---

### Task 4: Rebrand remaining identity strings (header, footer, Studio, schema hints, homepage placeholder)

**Files:**

- Modify: `src/app/layout.tsx:26-27` (root metadata title/template — used site-wide via Next.js metadata inheritance)
- Modify: `src/components/layout/site-header.tsx:22,24`
- Modify: `src/components/layout/site-footer.tsx:15`
- Modify: `src/sanity/config.ts:13-14`
- Modify: `src/sanity/schemas/site-settings.ts` (two description strings)
- Modify: `src/sanity/schemas/vehicle.ts` (four truck-only field description hints)
- Modify: `src/app/(site)/page.tsx`
- Modify: `src/app/(site)/page.test.tsx`
- Modify: `tests/e2e/home.spec.ts`
- Modify: `src/features/settings/adapters/sanity/map-settings.test.ts` (fixture strings only)

**Interfaces:** None — text-only changes, no signatures affected.

- [ ] **Step 1: Update both homepage tests first**

In `src/app/(site)/page.test.tsx`, change:

```ts
expect(
  screen.getByRole('heading', { level: 1, name: 'JFXM Exports' }),
).toBeInTheDocument()
```

to:

```ts
expect(
  screen.getByRole('heading', { level: 1, name: 'Calculative Automotive' }),
).toBeInTheDocument()
```

In `tests/e2e/home.spec.ts`, change:

```ts
await expect(
  page.getByRole('heading', { level: 1, name: 'JFXM Exports' }),
).toBeVisible()
```

to:

```ts
await expect(
  page.getByRole('heading', { level: 1, name: 'Calculative Automotive' }),
).toBeVisible()
```

- [ ] **Step 2: Run both tests to verify they fail**

Run: `npx vitest run "src/app/(site)/page.test.tsx"`
Expected: FAIL — the rendered heading is still "JFXM Exports".

Run: `npx playwright test tests/e2e/home.spec.ts`
Expected: FAIL on the "serves the placeholder homepage" test, same reason. (Playwright's `webServer` config auto-starts `npm run dev` if nothing is already listening on `localhost:3000`, so no manual server setup is needed.)

- [ ] **Step 3: Update the homepage placeholder**

Replace the full contents of `src/app/(site)/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Calculative Automotive</h1>
      <p className="mt-4 text-lg">
        Quality cars and trucks, sourced from the UK for export to Botswana,
        Zimbabwe, Namibia, and South Africa.
      </p>
      <p className="text-muted mt-2">
        Our new website is being built. This page is a temporary placeholder.
      </p>
    </section>
  )
}
```

- [ ] **Step 4: Run both tests to verify they pass**

Run: `npx vitest run "src/app/(site)/page.test.tsx"`
Expected: PASS.

Run: `npx playwright test tests/e2e/home.spec.ts`
Expected: PASS, all three tests in the file green.

- [ ] **Step 5: Update the site-wide metadata title (`src/app/layout.tsx`)**

This is the root layout's `metadata` export — Next.js uses `title.template` to build every page's browser-tab title (e.g. a page setting `title: 'Vehicles For Sale'` currently renders as "Vehicles For Sale | JFXM Exports"). Change:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'JFXM Exports',
    template: '%s | JFXM Exports',
  },
  description: 'Commercial vehicles sourced for businesses worldwide.',
}
```

to:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'Calculative Automotive',
    template: '%s | Calculative Automotive',
  },
  description:
    'Quality cars and trucks sourced from the UK for export to Southern Africa.',
}
```

- [ ] **Step 6: Update the header brand mark**

In `src/components/layout/site-header.tsx`, change:

```tsx
          aria-label="JFXM Exports home"
        >
          JFXM <span className="text-navy-600">Exports</span>
```

to:

```tsx
          aria-label="Calculative Automotive home"
        >
          Calculative <span className="text-navy-600">Automotive</span>
```

- [ ] **Step 7: Update the footer fallback business name**

In `src/components/layout/site-footer.tsx`, change:

```tsx
const businessName = settings?.businessName ?? 'JFXM Exports'
```

to:

```tsx
const businessName = settings?.businessName ?? 'Calculative Automotive'
```

- [ ] **Step 8: Update the Sanity Studio config**

In `src/sanity/config.ts`, change:

```ts
  name: 'jfxm-exports',
  title: 'JFXM Exports',
```

to:

```ts
  name: 'calculative-automotive',
  title: 'Calculative Automotive',
```

- [ ] **Step 9: Update Sanity schema description hints**

In `src/sanity/schemas/site-settings.ts`, change:

```ts
      description: 'The public trading name, e.g. "JFXM Exports".',
```

to:

```ts
      description: 'The public trading name, e.g. "Calculative Automotive".',
```

Change:

```ts
      description:
        'Used when a page has no title of its own, e.g. "Used Trucks for Sale & Export | JFXM Exports".',
```

to:

```ts
      description:
        'Used when a page has no title of its own, e.g. "Vehicles for Sale & Export | Calculative Automotive".',
```

- [ ] **Step 10: Mark truck-only vehicle fields as such**

Cars now share the `vehicle` schema with trucks (design spec §2 — no new fields). In `src/sanity/schemas/vehicle.ts`, update four field descriptions so editors don't feel obliged to fill truck-only specs for a car:

Change:

```ts
      description: 'e.g. 4x2, 6x2, 8x4 — needed for filters wherever known.',
```

(the `axleConfig` field) to:

```ts
      description:
        'Commercial trucks only, e.g. 4x2, 6x2, 8x4 — leave blank for cars.',
```

Change:

```ts
      description: 'e.g. "Day cab", "Sleeper cab", "Crew cab".',
```

(the `cabType` field) to:

```ts
      description:
        'Commercial trucks only, e.g. "Day cab", "Sleeper cab". Leave blank for cars.',
```

Add a `description` to the `wheelbaseMm` field (it currently has none) — change:

```ts
    defineField({
      name: 'wheelbaseMm',
      title: 'Wheelbase (mm)',
      type: 'number',
      group: 'specification',
      validation: (rule) => rule.min(0),
    }),
```

to:

```ts
    defineField({
      name: 'wheelbaseMm',
      title: 'Wheelbase (mm)',
      type: 'number',
      group: 'specification',
      description: 'Commercial trucks only — leave blank for cars.',
      validation: (rule) => rule.min(0),
    }),
```

Add a `description` to the `grossVehicleWeightTonnes` field (it currently has none) — change:

```ts
    defineField({
      name: 'grossVehicleWeightTonnes',
      title: 'Gross vehicle weight (tonnes)',
      type: 'number',
      group: 'specification',
      validation: (rule) => rule.min(0),
    }),
```

to:

```ts
    defineField({
      name: 'grossVehicleWeightTonnes',
      title: 'Gross vehicle weight (tonnes)',
      type: 'number',
      group: 'specification',
      description: 'Commercial trucks only — leave blank for cars.',
      validation: (rule) => rule.min(0),
    }),
```

- [ ] **Step 11: Update test fixture strings for consistency**

In `src/features/settings/adapters/sanity/map-settings.test.ts`, replace every occurrence of `'JFXM Exports'` with `'Calculative Automotive'` and `'JFXM Exports Ltd'` with `'Calculative Automotive Ltd'` (four occurrences total: the `businessName` field in the first test's input, the same test's assertion, the sparse-document test's input, and `organisationLegalName`). These are arbitrary fixture values with no behavioral significance — the change is for repository hygiene only.

- [ ] **Step 12: Run the full quality gate**

Run: `npm run check && npm run build`
Expected: all pass.

- [ ] **Step 13: Commit**

```bash
git add -A
git commit -m "chore: rebrand remaining JFXM references to Calculative Automotive"
```

---

### Task 5: Sanity content operations — body-type taxonomy and sample-data cleanup

**Files:** None (Sanity `development` dataset content only, via CLI — no repository files change in this task).

**Interfaces:**

- Produces: five `bodyType` documents (`bodyType-suv`, `bodyType-sedan`, `bodyType-pickup-truck`, `bodyType-commercial-truck`, `bodyType-luxury-vehicle`) available to any vehicle document created afterward.

- [ ] **Step 1: Create the body-type taxonomy documents**

Write `/tmp/calculative-body-types.json`:

```json
[
  {
    "_id": "bodyType-suv",
    "_type": "bodyType",
    "name": "SUV",
    "slug": { "_type": "slug", "current": "suv" },
    "order": 1
  },
  {
    "_id": "bodyType-sedan",
    "_type": "bodyType",
    "name": "Sedan",
    "slug": { "_type": "slug", "current": "sedan" },
    "order": 2
  },
  {
    "_id": "bodyType-pickup-truck",
    "_type": "bodyType",
    "name": "Pickup Truck",
    "slug": { "_type": "slug", "current": "pickup-truck" },
    "order": 3
  },
  {
    "_id": "bodyType-commercial-truck",
    "_type": "bodyType",
    "name": "Commercial Truck",
    "slug": { "_type": "slug", "current": "commercial-truck" },
    "order": 4
  },
  {
    "_id": "bodyType-luxury-vehicle",
    "_type": "bodyType",
    "name": "Luxury Vehicle",
    "slug": { "_type": "slug", "current": "luxury-vehicle" },
    "order": 5
  }
]
```

Run:

```bash
npx sanity documents create /tmp/calculative-body-types.json --dataset development
```

Expected output: `Created:` followed by the five document IDs listed above.

- [ ] **Step 2: Verify the documents exist**

Run:

```bash
npx sanity documents query '*[_type=="bodyType"]{name,"slug":slug.current}' --dataset development
```

Expected: an array of 5 objects (plus any pre-existing truck body types from earlier development, e.g. Tipper/Flatbed if present) including all five new names.

- [ ] **Step 3: Delete the JFXM-branded sample vehicles**

Run:

```bash
npx sanity documents delete vehicle-stage3-cms-review vehicle-stage3-daf vehicle-stage3-man vehicle-stage3-mercedes vehicle-stage3-scania vehicle-stage3-volvo --dataset development
```

Expected output: `Deleted 6 documents`.

- [ ] **Step 4: Verify the vehicle collection is empty**

Run:

```bash
npx sanity documents query 'count(*[_type=="vehicle"])' --dataset development
```

Expected: `0`.

- [ ] **Step 5: Clean up the temporary file**

```bash
rm -f /tmp/calculative-body-types.json
```

No commit for this task — it changes Sanity content, not repository files. Note in the PR description (or final task summary) that the `development` dataset now has zero vehicles and five car/truck body types ready for new sample data in a future slice.

---

### Task 6: Full verification sweep

**Files:** None — verification only.

- [ ] **Step 1: Confirm zero remaining brand/route references**

Run:

```bash
grep -rniE "jfxm" src/ tests/ README.md package.json
```

Expected: no output. If anything prints, identify which earlier task's step was missed and fix it there (re-run that task's Step numbered for the quality gate afterward).

```bash
grep -rn "used-trucks-for-sale\|sell-your-truck" src/
```

Expected: no output (already checked once in Task 3 Step 15; this re-confirms nothing regressed).

- [ ] **Step 2: Run the full quality gate**

Run: `npm run check`
Expected: format:check, lint, typecheck, and all tests pass with zero warnings.

- [ ] **Step 3: Run the production build**

Run: `npm run build`
Expected: succeeds; route list in the build output shows `/vehicles-for-sale` and `/vehicles-for-sale/[slug]`, with no `/used-trucks-for-sale` route present.

- [ ] **Step 4: Manual smoke check**

Run: `npm run dev`, then in a browser visit:

- `/` — heading reads "Calculative Automotive"
- `/vehicles-for-sale` — H1 reads "Vehicles For Sale"; page renders with zero vehicles (confirms Task 5's cleanup) showing the empty-state copy ("No vehicles match your filters" only appears when a filter narrows to zero; with no vehicles at all and no filters, confirm the page doesn't error — if it shows a different "no stock at all" state or blank grid, note this as a known gap for the next slice, not a defect in this plan's scope)
- `/used-trucks-for-sale` — redirects (HTTP 308) to `/vehicles-for-sale`
- `/studio` — sign in, confirm the five new body types appear under Vehicles → Body types, and the `siteSettings` singleton's Export information group now shows the "Countries we ship to" field

Stop the dev server afterward (`pkill -f "next dev"` or Ctrl-C).

- [ ] **Step 5: Final commit (if manual smoke check step required any fixes)**

If Step 4 found and fixed any issue:

```bash
git add -A
git commit -m "fix: address issue found in rebrand smoke check"
```

If no fixes were needed, this task requires no commit — Tasks 1–5 already committed everything.

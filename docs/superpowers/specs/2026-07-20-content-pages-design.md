# Content pages design spec

**Date:** 2026-07-20 · **Status:** Approved (design phase) · **Builds on:** [`2026-07-20-calculative-automotive-rebrand-design.md`](2026-07-20-calculative-automotive-rebrand-design.md) and its executed foundation plan

## Background

The rebrand foundation plan renamed routes, brand strings, and Sanity identity to Calculative Automotive, but deliberately left every non-catalogue page unbuilt: "This plan builds the rebrand _foundation_ — names, routes, schema plumbing. It deliberately does not build... `/request-a-vehicle` and `/sell-your-vehicle` as working pages/forms." Today's earlier work (ADR 0005) also added `siteSettings.sell*` fields to the Sanity schema, confirmed live in Studio, but no page reads them yet.

Right now, `src/app/(site)` contains only the homepage and vehicle catalogue. Content entered into Studio for any other page has nowhere to render. This spec covers building those pages: fetching and displaying whatever content exists in Sanity, with no invented copy.

The rebrand design spec explicitly carries forward the page **shapes** from the original design specification (`03-design-specification.md` §1.4–1.8) for FAQs, About, Contact, and Legal — "unchanged in shape; content rewritten for the new business." Those shapes are reused here; only the actual copy is deferred to Sanity content the client hasn't supplied yet.

## Scope: 8 pages, two treatments

**Content-only** (fetch from Sanity, render, no form): About Us, FAQs, Privacy Policy, Cookie Policy, Terms & Conditions.

**Content + stubbed form** (layout and copy live now; the `<form>` renders with real fields using the existing `TextField`/`SelectField`/`CheckboxField`/`TextareaField` components, but the submit button is disabled with a "Coming soon" note — no Turnstile, no Resend, no API route): Sell Your Vehicle, Contact Us, Request a Vehicle.

The working forms (Turnstile bot protection, Resend email delivery, Sell's up-to-8 photo upload, Request-a-Vehicle's field-level validation design) are explicitly **not** built in this pass — they match the roadmap's later "Enquiry workflow" and "Seller submission workflow" slices and get their own design pass when picked up.

## Architecture

**Two new features:**

- `features/content` — domain + Sanity adapter + repository for the `page` document type, fetched by slug. Powers About Us and the three legal pages.
- `features/faqs` — domain + adapter + repository for `faqCategory`/`faq`, returning categories with their questions grouped and sorted (matches design spec §14: grouped accordion, CMS-controlled order).

**`features/settings` domain gains two new field groups**, mirroring the existing `sell*` pattern added in ADR 0005:

- Sell Your Vehicle: `sellHeading`, `sellProposition` (portable text), `sellAcceptedTypes`, `sellConfirmationMessage` — schema and Studio tab already exist (ADR 0005); only the domain type, Zod mapper, and GROQ projection are missing.
- Request a Vehicle: new `siteSettings` group `requestVehicle` with `requestHeading` (string), `requestIntro` (portable text), `requestConfirmationMessage` (text) — same shape as `sell`, added the same way (schema + domain + adapter + GROQ + typegen).

Contact Us and About Us need **no new settings fields** — phone, WhatsApp, email, address lines, opening hours, appointment notice, VAT number, and company registration number are already exposed on `SiteSettings`.

**Shared portable-text renderer** (`components/content/portable-text.tsx`): the existing renderer (used only for vehicle descriptions) handles plain paragraphs and `h3` — no bold, links, or lists. FAQ answers need links/bold per design spec §14, and `page.body` allows inline images. This new renderer (still hand-rolled, no new dependency) covers paragraphs, `h2`/`h3`, bold/italic marks, links, bullet/numbered lists, and inline images. Used by About, Legal, FAQs, Sell's proposition, and Request-a-Vehicle's intro.

## Routes

| Route                                                        | Content source                                      | Notes                                                                                                                                       |
| ------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `/about-us`                                                  | `page` doc (slug `about-us`) + settings facts block | CTA panel to catalogue/Contact is static, code-owned                                                                                        |
| `/faqs`                                                      | `faqCategory` + `faq`                               | Grouped accordion, disclosure pattern (`aria-expanded`/`aria-controls`), `#anchor` links, `FAQPage` structured data, closing CTA            |
| `/privacy-policy`, `/cookie-policy`, `/terms-and-conditions` | `page` docs, one shared dynamic route               | Single `(legal)/[slug]/page.tsx`, slug allow-listed to exactly these three (404 otherwise) — route names stay code-controlled, not CMS-open |
| `/sell-your-vehicle`                                         | `siteSettings.sell*`                                | Stubbed form; alternative-contact block (call/WhatsApp)                                                                                     |
| `/contact-us`                                                | existing `SiteSettings` fields                      | Contact-details card + stubbed general enquiry form (Name/Email/Phone/Subject/Message/consent)                                              |
| `/request-a-vehicle`                                         | `siteSettings.requestVehicle*` (new)                | Stubbed form (make/model/year/budget/contact); added to `primaryNavigation`                                                                 |

## Content & empty states

Studio currently has zero `page`/`faq` documents, and most relevant `siteSettings` fields are unset. Per the standing rule against inventing client content (carried forward from both the original content-confirmation-list process and the rebrand spec's §6), every page needs a graceful "not yet published" fallback — a short neutral message plus a link to Contact — instead of placeholder copy or a hard 404. The route is real and permanent; only the content is pending.

## Testing

Following existing conventions: Vitest + Testing Library unit tests for the new mapper/adapter functions (matching `map-settings.test.ts`) and new components (accordion, portable-text renderer, legal-slug routing), plus one Playwright spec per page under `tests/e2e/` (matching `home.spec.ts`, `catalogue.spec.ts`).

## Explicitly out of scope

- Working form submission: Turnstile, Resend, file upload, API routes, and each form's field-level validation design (Sell, Contact, Request-a-Vehicle).
- Visual/palette redesign (already deferred by the rebrand spec).
- Rewriting `docs/01-product-requirements.md` through `04-content-confirmation-list.md` for Calculative Automotive — the rebrand spec calls this out as "a separate documentation-authoring pass, not a code plan"; this spec doesn't take it on either.
- Wiring the homepage hero/services/testimonials/shipping-destinations to `siteSettings` — out of scope, no page in this batch touches `/`.
